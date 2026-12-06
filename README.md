# Portfolio

Personal portfolio website of **Vikaliendry Nathayana**, a Frontend Developer based in Jakarta.

🔗 **Live site:** [vikaliendry-portfolio.vercel.app](https://vikaliendry-portfolio.vercel.app)

## About

A single-page portfolio that presents my background, skills, selected work, and contact details. I built it with Next.js and TypeScript, both to showcase my work and to practice TypeScript in a real project.

## Features

- Responsive layout for desktop and mobile, with a hamburger menu on small screens
- Light and dark mode: follows the device setting, with a manual toggle that is remembered
- Scroll animations, an active navigation indicator, and a scroll progress bar
- Phone-frame screenshot gallery with a full-screen viewer
- Copy-to-clipboard email button
- Auto-generated social preview image (Open Graph)
- Respects `prefers-reduced-motion`
- Visitor analytics with Vercel Analytics

## Tech stack

- [Next.js](https://nextjs.org) (App Router)
- [TypeScript](https://www.typescriptlang.org)
- Plain CSS, with CSS variables for theming
- [Vercel](https://vercel.com) for hosting and analytics

## Project structure

```
app/
├── data.ts               # All content (skills, jobs, links) and its types
├── page.tsx              # Page layout
├── layout.tsx            # Fonts, metadata, theme script
├── globals.css           # Styles
├── Nav.tsx               # Navigation, active section, progress bar
├── ThemeToggle.tsx       # Light/dark toggle
├── Reveal.tsx            # Scroll-in animation
├── Screenshots.tsx       # Screenshot gallery and viewer
├── CopyEmail.tsx         # Copy email button
└── opengraph-image.tsx   # Social preview image
```

## Run locally

```bash
git clone https://github.com/Vikaliendry/vikaliendry-portfolio.git
cd vikaliendry-portfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Editing content

Most text lives in `app/data.ts`, so it can be updated without touching the layout.

## Deployment

The site is deployed on Vercel. Every push to `main` triggers a new deployment automatically.

## Contact

- LinkedIn: [vikaliendry-nathayana](https://www.linkedin.com/in/vikaliendry-nathayana/)
- GitHub: [@Vikaliendry](https://github.com/Vikaliendry)
