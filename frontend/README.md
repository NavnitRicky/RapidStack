# RapidStack Frontend

React 19 + Vite 7 marketing site for RapidStack (freelancing & software
development team). Tailwind CSS v4 (CSS-first config — no `tailwind.config.js`),
react-router-dom 7, lucide-react icons.

## Routes

- `/` — home (hero, pricing, projects, process, contact form)
- `/team` — team members
- `/schedule-call` — schedule-call / contact form

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # preview the production build
npm run lint       # eslint
```

## Environment

Copy `.env.example` to `.env` (never commit the real file):

```bash
cp .env.example .env
```

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | Backend base URL. Local dev: `http://localhost:5000`. Production: the deployed backend URL. Empty = same origin (`/api/...`). |

The backend lives in `../backend` (Express + Nodemailer). Both contact forms
submit to it via `src/services/api.js` — see the root `README.md` for the
full architecture, security notes, and the list of business details awaiting
confirmation.
