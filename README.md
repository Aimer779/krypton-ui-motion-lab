# KRYPTON UI Motion Lab

An experimental motion-design portfolio built with React, TypeScript, Vite, GSAP, Framer Motion, and Tailwind CSS.

The site combines a brutalist editorial system with interactive typography, cursor-driven experiments, project case studies, studio pages, and a responsive SPA experience.

## Highlights

- Nine full-screen motion experiments
- Editorial About, Work, Services, Blog, and Contact pages
- GSAP and Framer Motion transitions
- Custom cursor and pixel-cat interactions
- Responsive layouts with reduced-motion support
- Vercel-ready SPA routing

## Development

```bash
pnpm install
pnpm dev
```

The local development server runs at `http://localhost:3000`.

## Production build

```bash
pnpm build
pnpm preview
```

## Deployment

Import the repository into Vercel and select the Vite framework preset. Vercel will use `pnpm build` and publish the generated `dist` directory.

Client-side routes are rewritten to `index.html` through `vercel.json`.
