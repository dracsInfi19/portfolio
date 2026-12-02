# Portfolio — Adarsh S Vajrawad

[![Live portfolio](https://img.shields.io/badge/%E2%96%B6_LIVE_PORTFOLIO-vichaar--adarsh.vercel.app-00D9FF?style=for-the-badge&labelColor=020617)](https://vichaar-adarsh.vercel.app/)
[![GitHub profile](https://img.shields.io/badge/GITHUB-dracsInfi19-7C3AED?style=for-the-badge&logo=github&labelColor=020617)](https://github.com/dracsInfi19)
[![LinkedIn](https://img.shields.io/badge/LINKEDIN-Adarsh_S_Vajrawad-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&labelColor=020617)](https://www.linkedin.com/in/adarsh-s-vajrawad-4ba66b386)

**Live site: <https://vichaar-adarsh.vercel.app/>**

VLSI-themed, static 3-page portfolio (no build step), deployed on Vercel.

| Page | File |
|---|---|
| About me, work areas, projects | `index.html` |
| GitHub repos | `repos.html` (live from the GitHub API, static fallback) |
| Contact | `contact.html` |

**Interactive:** 3D silicon chip (three.js, drag + click), 2D circuit-trace canvas that reacts to the cursor, tilt cards, an interactive full-adder lab, 3D CSS cube, repo filter.

## Projects shown

| Project | Repository |
|---|---|
| RISC-V core (5-stage pipeline, custom instruction) | [riscv-core](https://github.com/dracsInfi19/riscv-core) |
| BitForge arithsim (arithmetic architecture explorer) | [bitforge](https://github.com/dracsInfi19/bitforge), [bitforge-gateway](https://github.com/dracsInfi19/bitforge-gateway) |
| Stereo depth FPGA accelerator | [stereo-depth-fpga-accelerator](https://github.com/dracsInfi19/stereo-depth-fpga-accelerator) |
| Gods Hand (LoRa mesh SOS system) | [Gods-Hand](https://github.com/dracsInfi19/Gods-Hand) |
| Silicon design curriculum and 12-project roadmap | [silicon-design-curriculum](https://github.com/dracsInfi19/silicon-design-curriculum) |
| Quantum communication experiment | n/a |

Keep this list, the profile README ([dracsInfi19/dracsInfi19](https://github.com/dracsInfi19/dracsInfi19)) and `index.html` in sync when a project is added or its status changes.

## Fill in your details
Edit `config.js` — `about` and `contact` fields. Empty fields show a placeholder.

## Deploy on Vercel
1. Import this repo in Vercel → Framework preset: **Other**, no build command, output directory: root.
2. Deploy. `vercel.json` sets clean URLs, security headers (CSP, HSTS, etc.) and caching.

## Notes
- three.js r128 loads from cdnjs; the CSP in `vercel.json` allows only that host.
- Contact form opens the visitor's mail app (`mailto:`); swap in Formspree/Resend later if you want server-side delivery.
- Respects `prefers-reduced-motion`; falls back gracefully without WebGL.
