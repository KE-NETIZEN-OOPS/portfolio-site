# portfolio-site

The source for my personal portfolio — a single-page site showcasing my open-source work.

**Live:** https://ke-netizen-oops.github.io/portfolio-site/

## Stack

- **React 18 + TypeScript** (strict)
- **Vite 6** build
- **Tailwind CSS** for styling
- **Framer Motion** for scroll-reveal and layout animations
- An animated **canvas constellation** background (cursor-reactive, `prefers-reduced-motion`-aware)

## Features

- Filterable project grid with animated layout transitions and detail modals
- Scroll-reveal sections, active-section nav highlighting, smooth scroll
- Fully responsive, keyboard-accessible (modal focus handling, semantic landmarks)
- Lean bundle (~94 kB gzipped), no analytics, no trackers

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # typecheck + production build to dist/
npm run preview  # preview the production build
```

## Deployment

Pushed to `main` → built and published to GitHub Pages by `.github/workflows/deploy.yml`.
Project content lives in [`src/data/projects.ts`](src/data/projects.ts).

## License

MIT — see [LICENSE](LICENSE).
