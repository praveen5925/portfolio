# Praveen Sahu — Portfolio

[![Live Demo](https://img.shields.io/badge/Live%20Demo-praveen5925.github.io%2Fportfolio-F4BE1F?style=for-the-badge&logo=githubpages&logoColor=121214)](https://praveen5925.github.io/portfolio/)

**Live Portfolio:** https://praveen5925.github.io/portfolio/

A dark obsidian and warm amber single-page scrolling portfolio inspired by the *Apex* editorial resume layout, powered by **React**, **Vite**, **Vanilla CSS**, and **GSAP + ScrollTrigger**.

Full design and content documentation lives in [docs/PORTFOLIO_SPEC.md](./docs/PORTFOLIO_SPEC.md).

## Features

- **Single-page scroll flow:** `Home` → `Summary` → `Projects` → `Skills & Education` → `Links & Contact`
- **GSAP + ScrollTrigger choreography:**
  - Staggered hero entrance & subtle scrubbed portrait/spotlight parallax
  - Top amber scroll-progress hairline synced to page scroll
  - Scroll-triggered section & staggered card/icon reveals
  - Progress bars that animate smoothly when `#skills` enters view
  - Active-section **scroll-spy** floating bottom pill dock with sliding active pill
- **Case study modal:** Clicking any project card opens a *Flowstate*-style GSAP-animated overlay (`Escape` / backdrop close + `Next: <project>` traversal)
- **Filterable project grid:** Smooth GSAP re-entry animations when switching categories
- **Direct resume download:** Serves Praveen Sahu's MERN Stack & Java resume PDF (`public/assets/Praveen_Sahu_CV.pdf`)
- **Accessible & responsive:** Full-bleed mobile layout, keyboard focus rings, and `prefers-reduced-motion` support

## Quick Start

```bash
npm install
npm run dev
```

## Build & Deploy

```bash
npm run build
npm run preview
```

Every push to `main` automatically builds and deploys the site to **GitHub Pages** via [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml).

## Customizing Your Details

Everything is centralized in **`src/data/portfolio.js`**:
- Profile details, email, phone, GitHub & LinkedIn URLs
- Summary bio, stats, and key strengths
- Skills icon grid, tags, core focus bars, education, and certifications
- Project descriptions, highlights, and repository/live URLs
- Replace `public/assets/Praveen_Sahu_CV.pdf` to update the downloadable resume
- Optionally replace `src/assets/hero-portrait.jpg` with your own studio photo
