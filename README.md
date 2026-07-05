# Lumière — Aesthetics & Skin Clinic

A static, mobile-first portfolio site for a fictional boutique beauty clinic,
built with **React (Vite)**. No backend, no database — the contact form
builds a pre-filled WhatsApp message and opens a chat, which is how most
small clinics actually want to handle bookings.

![stack](https://img.shields.io/badge/frontend-React%20%2B%20Vite-61DAFB) ![stack](https://img.shields.io/badge/hosting-static-brightgreen)

## Features

- Fully responsive, single-page marketing site: hero, about, services,
  gallery, team, testimonials, and a contact section
- Contact form and a floating action button both hand off to **WhatsApp**
  with the visitor's details pre-filled in the message — no server required
- Scroll-triggered reveal animations (IntersectionObserver, no libraries)
- Curated, license-free photography (Unsplash) across every section
- Pure static output — deploys for free to Netlify, Vercel, GitHub Pages, etc.

> **Note:** Lumière is a fictional clinic created for portfolio purposes.
> Photography is sourced from [Unsplash](https://unsplash.com) under the
> [Unsplash License](https://unsplash.com/license) (free to use).

## Tech Stack

React 18, Vite 5, plain CSS (custom design system, no UI framework). No
backend, no database, no API.

## Project Structure

```
clinic/
├── client/
│   ├── src/
│   │   ├── components/   # Navbar, Hero, About, Services, Gallery, Team, ...
│   │   ├── data/         # services, team, testimonials, image manifest, config
│   │   └── hooks/        # useReveal (scroll animations)
│   └── vite.config.js
└── package.json          # root scripts delegate to client/
```

## Getting Started

Requires Node.js 18+.

```bash
npm run install:all   # installs client dependencies
npm run dev           # starts the Vite dev server at http://localhost:5173
```

### Production build

```bash
npm run build     # outputs static files to client/dist
npm run preview   # preview the production build locally
```

Deploy `client/dist` to any static host (Netlify, Vercel, GitHub Pages,
Cloudflare Pages, S3, etc.) — no server process needed.

## Reselling / customizing per client

This is designed to be reused as a template — swap the following before
selling it to a new clinic:

1. **`client/src/data/config.js`** — WhatsApp number and clinic name
2. **`client/src/data/images.js`** — replace with the client's real photos
3. **`client/src/data/services.js` / `team.js` / `testimonials.js`** — real
   services, staff, and reviews
4. Colors/fonts in **`client/src/index.css`** (`:root` variables) and the
   logo text in **`Navbar.jsx`** / **`Footer.jsx`**
5. Contact details (address, hours, email) in **`Contact.jsx`**

## Known dev-only advisory

`npm audit` flags a moderate advisory in `esbuild` (via Vite 5), which only
affects the local Vite **dev server** (not the production build) and only
allows a malicious webpage to read dev-server responses if you're browsing
untrusted sites while `npm run dev` is running. Not applicable to the
deployed static build.

## License

Portfolio project — free to use as a reference or starting point.
