// server.js — RapidStack contact-form backend.
// Run: `npm run dev` (development) or `npm start` (production).
// Env (see .env.example): EMAIL_USER, EMAIL_PASS, PORT, CORS_ORIGINS.
// The same file also runs on Vercel as a serverless function: api/index.js
// imports the Express app below, and Vercel routes /api/* to it
// (see vercel.json). Local development is unchanged.
require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
const PORT = Number.parseInt(process.env.PORT, 10) || 5000;

// Don't advertise the framework in response headers.
app.disable('x-powered-by');

// ---------------------------------------------------------------------------
// CORS — only explicitly allowed origins may call the API.
// Set CORS_ORIGINS to a comma-separated list in production, e.g.
//   CORS_ORIGINS=https://rapidstack.example.com
// When unset, only the local Vite dev/preview origins are allowed.
// ---------------------------------------------------------------------------
const DEFAULT_ORIGINS = [
  'http://localhost:5173',
  'http://localhost:4173',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:4173',
];
// On Vercel the deployment URL is available as VERCEL_URL (domain only, no
// protocol). Allow it automatically so the same-origin API works on the
// deployed site without extra config. A custom domain is covered by setting
// CORS_ORIGINS in the Vercel dashboard instead.
const VERCEL_ORIGIN = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : null;
const ALLOWED_ORIGINS = process.env.CORS_ORIGINS
  ? process.env.CORS_ORIGINS.split(',').map((o) => o.trim()).filter(Boolean)
  : [...DEFAULT_ORIGINS, ...(VERCEL_ORIGIN ? [VERCEL_ORIGIN] : [])];

app.use(cors({
  origin: (origin, callback) => {
    // No Origin header (curl, Postman, server-to-server) is allowed through;
    // browsers always send one, so this does not weaken browser CORS.
    if (!origin || ALLOWED_ORIGINS.includes(origin)) return callback(null, true);
    return callback(new Error('Not allowed by CORS'));
  },
}));
app.use(express.json({ limit: '100kb' }));

// Turn middleware errors (e.g. CORS rejections) into clean JSON instead
// of Express's default HTML error page.
app.use((err, req, res, next) => {
  if (err && err.message === 'Not allowed by CORS') {
    return res.status(403).json({ success: false, message: 'Not allowed by CORS.' });
  }
  return next(err);
});

// ---------------------------------------------------------------------------
// Tiny in-memory rate limiter for the contact endpoint:
// max 10 submissions per IP per 15 minutes. Prevents spam floods.
// (For multi-instance production use, replace with a shared store. On
// Vercel the function is stateless, so the counter resets whenever a new
// function instance starts — validation and spam checks still apply.)
// ---------------------------------------------------------------------------
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX = 10;
const rateHits = new Map(); // ip -> { count, windowStart }
function contactRateLimit(req, res, next) {
  const now = Date.now();
  const entry = rateHits.get(req.ip) || { count: 0, windowStart: now };
  if (now - entry.windowStart > RATE_WINDOW_MS) {
    entry.count = 0;
    entry.windowStart = now;
  }
  entry.count += 1;
  rateHits.set(req.ip, entry);
  if (entry.count > RATE_MAX) {
    return res.status(429).json({
      success: false,
      message: 'Too many messages sent. Please try again later.',
    });
  }
  return next();
}

// ---------------------------------------------------------------------------
// Validation + sanitisation. User input is never trusted: it is validated,
// length-capped, and HTML-escaped before it goes into the email body.
// ---------------------------------------------------------------------------
function isNonEmptyString(value, max) {
  return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= max;
}
function isOptionalString(value, max) {
  return value === undefined || value === null || value === '' ||
    (typeof value === 'string' && value.length <= max);
}
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateContact(body) {
  const errors = {};
  if (!body || typeof body !== 'object') return { _form: 'Invalid request body.' };
  if (!isNonEmptyString(body.name, 100)) errors.name = 'Name is required (max 100 characters).';
  if (!isNonEmptyString(body.email, 254) || !EMAIL_RE.test(body.email.trim())) {
    errors.email = 'A valid email address is required.';
  }
  if (!isNonEmptyString(body.description, 5000)) {
    errors.description = 'Project description is required (max 5000 characters).';
  }
  if (!isOptionalString(body.company, 100)) errors.company = 'Company must be at most 100 characters.';
  if (!isOptionalString(body.projectType, 100)) errors.projectType = 'Project type must be at most 100 characters.';
  if (!isOptionalString(body.budget, 100)) errors.budget = 'Budget must be at most 100 characters.';
  if (!isOptionalString(body.timeline, 100)) errors.timeline = 'Timeline must be at most 100 characters.';
  if (!isOptionalString(body.phone, 30)) errors.phone = 'Phone must be at most 30 characters.';
  return errors;
}

// Escape text for safe inclusion in an HTML email (prevents HTML injection).
function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ---------------------------------------------------------------------------
// Email transport — created once at startup when credentials exist.
// If EMAIL_USER / EMAIL_PASS are missing, the contact endpoint answers
// 503 instead of trying to log in with placeholder credentials.
// ---------------------------------------------------------------------------
const emailConfigured = Boolean(process.env.EMAIL_USER && process.env.EMAIL_PASS);
const transporter = emailConfigured
  ? nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  })
  : null;
if (!emailConfigured) {
  console.warn('[rapidstack] EMAIL_USER / EMAIL_PASS not set — /api/contact will return 503 until configured (see .env.example).');
}

// Sample route
app.get('/', (req, res) => {
  res.send('Backend is running!');
});

// Contact form endpoint
app.post('/api/contact', contactRateLimit, async (req, res) => {
  const errors = validateContact(req.body);
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ success: false, message: 'Please check the form and try again.', errors });
  }
  if (!emailConfigured) {
    return res.status(503).json({
      success: false,
      message: 'Email service is not configured yet. Please contact us directly.',
    });
  }

  const { name, email, company, projectType, budget, timeline, description, phone } = req.body;
  const clean = {
    name: name.trim(),
    email: email.trim(),
    company: (company || '').trim() || 'Not specified',
    projectType: (projectType || '').trim() || 'Not specified',
    budget: (budget || '').trim() || 'Not specified',
    timeline: (timeline || '').trim() || 'Not specified',
    phone: (phone || '').trim() || 'Not specified',
    description: description.trim(),
  };

  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      replyTo: clean.email,
      subject: `New Project Inquiry from ${clean.name}`,
      html: `
        <h2>New Project Inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(clean.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(clean.email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(clean.phone)}</p>
        <p><strong>Company:</strong> ${escapeHtml(clean.company)}</p>
        <p><strong>Project Type:</strong> ${escapeHtml(clean.projectType)}</p>
        <p><strong>Budget Range:</strong> ${escapeHtml(clean.budget)}</p>
        <p><strong>Timeline:</strong> ${escapeHtml(clean.timeline)}</p>
        <p><strong>Project Description:</strong></p>
        <p>${escapeHtml(clean.description).replace(/\n/g, '<br>')}</p>
      `,
      text: [
        'New Project Inquiry',
        '',
        `Name: ${clean.name}`,
        `Email: ${clean.email}`,
        `Phone: ${clean.phone}`,
        `Company: ${clean.company}`,
        `Project Type: ${clean.projectType}`,
        `Budget Range: ${clean.budget}`,
        `Timeline: ${clean.timeline}`,
        '',
        'Project Description:',
        clean.description,
      ].join('\n'),
    };

    await transporter.sendMail(mailOptions);

    return res.status(200).json({
      success: true,
      message: "Thank you! We'll get back to you within 6 hours.",
    });
  } catch (error) {
    // Log the failure server-side without leaking details to the client.
    console.error('Email sending error:', error && error.message ? error.message : error);
    return res.status(500).json({
      success: false,
      message: 'Something went wrong. Please try again.',
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Backend server is running',
    emailConfigured,
    timestamp: new Date().toISOString(),
  });
});

// JSON 404 for unknown API routes (keeps API responses consistent).
app.use('/api', (req, res) => {
  res.status(404).json({ success: false, message: 'API route not found.' });
});

// Start the server only when run directly (node server.js).
// On Vercel the app is imported by api/index.js and run as a serverless
// function, so it must not listen on a port there.
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
    console.log(`Contact endpoint: http://localhost:${PORT}/api/contact`);
  });
}

module.exports = app;
