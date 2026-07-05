# Lumière — Aesthetics & Skin Clinic

A full-stack portfolio project: a modern, professional website for a fictional
boutique beauty clinic, built with **React (Vite)** on the frontend and
**Node.js / Express** on the backend.

![stack](https://img.shields.io/badge/frontend-React%20%2B%20Vite-61DAFB) ![stack](https://img.shields.io/badge/backend-Node.js%20%2B%20Express-339933)

## Features

- Responsive, single-page marketing site: hero, about, services, gallery,
  team, testimonials, and a working booking/contact form
- Scroll-triggered reveal animations (IntersectionObserver, no libraries)
- Functional booking form wired to a real Express API, with server-side
  validation and JSON-file persistence
- Curated, license-free photography (Unsplash) across every section
- Mobile-first responsive layout with an animated mobile nav menu

> **Note:** Lumière is a fictional clinic created for portfolio purposes.
> Photography is sourced from [Unsplash](https://unsplash.com) under the
> [Unsplash License](https://unsplash.com/license) (free to use).

## Tech Stack

| Layer    | Tech |
|----------|------|
| Frontend | React 18, Vite 5, plain CSS (custom design system, no UI framework) |
| Backend  | Node.js, Express 4 |
| Storage  | JSON file (`server/data/bookings.json`) — swap for a real DB in production |

## Project Structure

```
clinic/
├── client/               # React + Vite frontend
│   ├── src/
│   │   ├── components/   # Navbar, Hero, About, Services, Gallery, Team, ...
│   │   ├── data/         # services, team, testimonials, image manifest
│   │   └── hooks/        # useReveal (scroll animations)
│   └── vite.config.js    # dev server + /api proxy to backend
├── server/                # Express backend
│   ├── routes/bookings.js
│   ├── utils/store.js    # JSON file persistence
│   └── index.js          # serves the API, and client/dist in production
└── package.json          # root scripts (concurrently runs both)
```

## Getting Started

Requires Node.js 18+.

```bash
# 1. install everything (root, client, server)
npm run install:all

# 2. run both dev servers together (client on :5173, API on :5000)
npm run dev
```

Open http://localhost:5173 — the Vite dev server proxies `/api/*` requests
to the Express server automatically.

### Production build

```bash
npm run build   # builds the React app into client/dist
npm start       # builds, then serves client/dist + the API from one process on :5000
```

## API

| Method | Route             | Description                          |
|--------|-------------------|---------------------------------------|
| GET    | `/api/health`      | Health check                          |
| GET    | `/api/bookings`    | List all booking requests             |
| POST   | `/api/bookings`    | Submit a new consultation request     |

`POST /api/bookings` body:

```json
{
  "name": "Jane Doe",
  "email": "jane@email.com",
  "phone": "(415) 555-0100",
  "service": "signature-facials",
  "date": "2026-08-01",
  "message": "Optional notes"
}
```

## Known dev-only advisory

`npm audit` flags a moderate advisory in `esbuild` (via Vite 5), which only
affects the local Vite **dev server** (not the production build) and only
allows a malicious webpage to read dev-server responses if you're browsing
untrusted sites while `npm run dev` is running. Not applicable to production
deployments, which serve the static build from Express.

## License

Portfolio project — free to use as a reference or starting point.
