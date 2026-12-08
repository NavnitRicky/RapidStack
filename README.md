# RapidStack — Freelancing & Software Development Website

Public marketing site for **RapidStack**, a freelance software-development team.
React 19 + Vite 7 frontend, Express 5 backend (contact-form email API).

> **Do not confuse this with any other project** (e.g. solar). This repo is
> the RapidStack freelancing website only.

## Structure

- `frontend/` — React + Vite site (Tailwind CSS v4, react-router-dom).
  Routes: `/` (home), `/team`, `/schedule-call`.
- `backend/` — Express API. `POST /api/contact` sends the enquiry email
  via Nodemailer (Gmail). `GET /api/health` for checks.

## Run locally

```bash
# Backend (terminal 1) — needs backend/.env, see backend/.env.example
cd backend
npm install
npm run dev        # nodemon, port 5000 (or $PORT)

# Frontend (terminal 2) — needs frontend/.env, see frontend/.env.example
cd frontend
npm install
npm run dev        # Vite, http://localhost:5173
```

Production build: `cd frontend && npm run build` (output in `frontend/dist`),
then serve the static files. Start the backend with `npm start`.

## Environment variables

Backend (`backend/.env`, copy from `backend/.env.example`):

| Variable | Purpose |
| --- | --- |
| `EMAIL_USER` | Gmail account that receives enquiries |
| `EMAIL_PASS` | Gmail **App Password** (Google Account → Security → 2-Step Verification → App passwords). Never your normal Gmail password. |
| `PORT` | Backend port (default `5000`) |
| `CORS_ORIGINS` | Comma-separated allowed origins, e.g. `https://rapidstack.example.com`. When unset, only `http://localhost:5173` and `http://localhost:4173` are allowed. |

Frontend (`frontend/.env`, copy from `frontend/.env.example`):

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | Backend base URL. Local dev: `http://localhost:5000`. Production: the deployed backend URL. When empty, the site calls the same origin (`/api/...`). |

**Never commit `.env` files.** They are gitignored. If a real credential is
ever committed, rotate it immediately — deleting the file from the latest
commit does not remove it from Git history.

## Contact forms (one architecture)

Both forms submit to the backend — there is no EmailJS any more:

- Homepage contact form (`frontend/src/component/QuoteRequest.jsx`)
- Schedule-call form (`frontend/src/component/SchduleCall.jsx`)

Both use `frontend/src/services/api.js` (`submitContact`), which posts to
`${VITE_API_URL}/api/contact`. The backend validates input, escapes HTML in
the email, rate-limits (10 submissions / IP / 15 min), and returns 503 when
email is not configured instead of failing silently.

## Security notes (2026-12-06 fix)

- `backend/.env` was previously tracked in the public repo and has been
  removed from tracking (`git rm --cached`). **The values are still visible
  in earlier Git history.** If the Gmail app password in it was real, generate
  a new app password in Google and update `backend/.env` (and the deployed
  backend's env vars). History cleanup (e.g. `git filter-repo`) rewrites
  history for everyone who cloned the repo — do it only with the owner's
  explicit approval.
- No secrets exist in frontend code. The old hardcoded EmailJS service /
  template / public key were removed with the EmailJS integration.
- CORS is an allowlist (see `CORS_ORIGINS`). User input is validated and
  HTML-escaped before it goes into emails.

## Business details — confirmed vs still awaiting confirmation

Confirmed by the owner (2026-12-07/08) and now unified across the site:

- Official business number: **+91 7667761697** (also the WhatsApp number).
- Official business email: **RapidStack@gmail.com**.
- Response time: **within 6 hours**.
- Availability: **24/7**.

Still awaiting confirmation (nothing was guessed — the existing values were
left in place where they exist):

- Project / client / team counts and hours-per-week figures on the site.
- Real Calendly booking link — the Schedule Meeting card is hidden behind a
  `CALENDLY_ENABLED` flag in `QuoteRequest.jsx` until the link is provided.
- Whether the four "Demo Project" portfolio cards (FinTech Dashboard, Social
  Learning Platform, Healthcare Management System, AI Content Generator) are
  real projects, and any evidence for the removed claims (HIPAA compliance,
  5000+ users, 4.8-star rating, hackathon win, uptime/loading figures).
- Real screenshots for the portfolio, real social profile URLs (LinkedIn /
  Twitter — only GitHub is linked), and where the backend should be hosted
  for the deployed site.

## Deployment (Vercel)

The whole site — frontend + contact-form API — runs on one Vercel project:

- `vercel.json` builds the frontend (`frontend/`, Vite) and serves it from
  `frontend/dist`. The `/api/*` routes are handled by the Express app in
  `backend/server.js`, run as a serverless function via `api/index.js`.
  All other routes fall back to `index.html` (SPA routing for `/team`,
  `/schedule-call`, ...).
- The root `package.json` lists the backend dependencies (express, cors,
  nodemailer, dotenv) so Vercel installs them for the API function.
- The frontend calls the API on the same origin (`/api/...`), so no
  `VITE_API_URL` is needed in production.

Vercel project settings (dashboard):

- **Root Directory:** the repo root (not `frontend/`). Change it under
  Settings → General → Root Directory, then redeploy.
- **Environment Variables:** `EMAIL_USER` (RapidStack@gmail.com) and
  `EMAIL_PASS` (a Gmail **App Password** — Google Account → Security →
  2-Step Verification → App passwords; never the normal Gmail password).
  Without them the contact endpoint returns 503 by design.
- `CORS_ORIGINS` is optional: the Vercel deployment URL is allowed
  automatically (see `backend/server.js`). Set it only for a custom domain.

Local development is unchanged: `npm run dev` in `frontend/` (port 5173)
and `npm start` / `npm run dev` in `backend/` (port 5000), with
`frontend/.env` holding `VITE_API_URL=http://localhost:5000`.
