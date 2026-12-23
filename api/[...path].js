// Vercel catch-all serverless function for /api/* (e.g. /api/health,
// /api/contact). Vercel file-based routing sends those paths here with
// the original URL intact, so the Express routes in backend/server.js
// (/api/health, /api/contact) match as written.
//
// This replaces the old vercel.json rewrite
//   { "source": "/api/:path*", "destination": "/api" }
// which rewrote /api/health to plain /api before Express saw it, so the
// /api/health route never matched and the request 404'd. /api itself is
// still handled by api/index.js.
const app = require('../backend/server');

module.exports = app;
