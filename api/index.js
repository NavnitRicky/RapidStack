// Vercel serverless entry point for the RapidStack backend.
//
// Vercel routes /api/* here (see vercel.json); this file hands the request
// to the Express app in backend/server.js. Local development is unchanged:
// run the backend with `npm start` / `npm run dev` in backend/.
//
// Env vars on Vercel (project Settings -> Environment Variables):
//   EMAIL_USER, EMAIL_PASS — Gmail account + app password for enquiries.
//   CORS_ORIGINS — optional; the Vercel deployment URL is allowed
//   automatically (see backend/server.js).
const app = require('../backend/server');

module.exports = app;
