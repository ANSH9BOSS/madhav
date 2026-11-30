# Madhav Creatix — The Digital Growth Studio

Modular agency web application built with React, TypeScript, Vite, Tailwind CSS, React Router, GSAP, and Lenis.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Architecture

- `src/pages/` — Route views (`Home`, `About`, `Services`, `ServiceDetail`, `Work`, `Contact`, `NotFound`)
- `src/layouts/` — Shared application layout integrating `FolioFoldMenu`, `CinematicIntro`, and Lenis smooth scrolling
- `src/components/` — `HeroSection`, `CinematicIntro`, `FolioFoldMenu`, layout primitives, and brand components
- `src/animations/` — Reusable GSAP, ScrollTrigger, and Lenis utilities with reduced-motion guards
- `src/hooks/` — `useIntroState`, `useReducedMotion`, `useLenis`, `useDocumentTitle`
- `src/assets/` — Typed manifest of preserved local brand, studio, service, client, and channel media
- `src/styles/` — Centralized design tokens (`tokens.css`) and Tailwind CSS v4 global stylesheet (`global.css`)
- `src/config/` — Route definitions and site metadata
- `src/content/` — Preserved original business, service, client, channel, and pricing data
