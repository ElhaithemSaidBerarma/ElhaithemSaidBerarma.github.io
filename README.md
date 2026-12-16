# El haithem Said Berarma — Developer & Designer

My portfolio: full-stack developer and graphic designer based in Algeria. Brand identity, UI/UX, motion and front-end projects, each designed and built end to end.

**Live site:** https://elhaithemsaidberarma.github.io/

![Portfolio home](docs/screenshot.png)

## Features

- **Hero, About and a *Design + Code* section** with a keyboard-accessible tab switch between the two sides of my work.
- **Projects grid with Dev / Design / All filters**. Counts are shown on each filter, and your choice is remembered.
- **A case-study page for every project** (`#/work/<project>`): problem, approach, highlights, outcome, stack, gallery, live and code links, and previous/next navigation.
- **Skills** grouped into design, code and craft.
- **Contact** by email, with a copy-address button, plus GitHub.
- Dark and light mode (follows your system until you choose), responsive from 360 px, reduced-motion support, skip link, WCAG AA contrast, real 404 pages.
- Project screenshots served as WebP with fixed dimensions, so nothing shifts while images load.

![A case-study page](docs/case-study.png)

## The projects

| # | Project | Type | Live |
| --- | --- | --- | --- |
| 1 | Qahwa & Co. — Brand identity | Design + Dev | [Open](https://elhaithemsaidberarma.github.io/qahwa-brand-identity/) |
| 2 | Tableau — Live P2P whiteboard | Dev | [Open](https://elhaithemsaidberarma.github.io/live-whiteboard/) |
| 3 | QR Menu Studio | Dev + Design | [Open](https://elhaithemsaidberarma.github.io/qr-menu/) |
| 4 | Beaux-Arts d'Alger — Unofficial concept redesign | Design + Dev | [Open](https://elhaithemsaidberarma.github.io/landing-redesign/) |
| 5 | Nasij — UI/UX case study | Design | [Open](https://elhaithemsaidberarma.github.io/link-in-bio-case-study/) |
| 6 | Nasij — Link-in-bio builder | Dev + Design | [Open](https://elhaithemsaidberarma.github.io/link-in-bio/) |
| 7 | Fatoura — Invoice generator | Dev | [Open](https://elhaithemsaidberarma.github.io/invoice-generator/) |
| 8 | Slow Winter — Instagram campaign | Design + Dev | [Open](https://elhaithemsaidberarma.github.io/qahwa-social-campaign/) |
| 9 | Qahwa Motion — Logo reveal and promo film | Design + Dev | [Open](https://elhaithemsaidberarma.github.io/qahwa-motion/) |

Qahwa & Co. is a fictional brand created for portfolio case studies.

## Tech stack

Vite · React · TypeScript · Tailwind CSS v4 · Framer Motion · React Router (HashRouter) · GitHub Pages

## Run locally

```bash
git clone https://github.com/ElhaithemSaidBerarma/ElhaithemSaidBerarma.github.io.git
cd ElhaithemSaidBerarma.github.io
npm install
npm run dev
```

Project content lives in `src/projects.ts`; screenshots are in `public/work/` (`src/imageSizes.json` holds their dimensions).

## Data

Data is stored locally in your browser (`localStorage`): only your theme and project-filter choice. Nothing is uploaded anywhere.

---

Design and code by **El haithem Said Berarma**. MIT licensed.
