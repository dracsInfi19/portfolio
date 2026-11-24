# Portfolio — Adarsh S Vajrawad

[![Live portfolio](https://img.shields.io/badge/%E2%96%B6_LIVE_PORTFOLIO-vichaar--adarsh.vercel.app-00D9FF?style=for-the-badge&labelColor=020617)](https://vichaar-adarsh.vercel.app/)

**Live site: <https://vichaar-adarsh.vercel.app/>**

VLSI-themed, static 3-page portfolio (no build step), ready for Vercel.

| Page | File |
|---|---|
| About me, work areas, projects | `index.html` |
| GitHub repos | `repos.html` (live from the GitHub API, static fallback) |
| Contact | `contact.html` |

**Interactive:** 3D silicon chip (three.js, drag + click), 2D circuit-trace canvas that reacts to the cursor, tilt cards, an interactive full-adder lab, 3D CSS cube, repo filter.

## Fill in your details
Edit `config.js` — `about` and `contact` fields. Empty fields show a placeholder.

## Deploy on Vercel
1. Import this repo in Vercel → Framework preset: **Other**, no build command, output directory: root.
2. Deploy. `vercel.json` sets clean URLs, security headers (CSP, HSTS, etc.) and caching.

## Notes
- three.js r128 loads from cdnjs; the CSP in `vercel.json` allows only that host.
- Contact form opens the visitor's mail app (`mailto:`); swap in Formspree/Resend later if you want server-side delivery.
- Respects `prefers-reduced-motion`; falls back gracefully without WebGL.
