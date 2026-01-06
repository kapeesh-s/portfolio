# Minimalist Portfolio (React + Vite)

High-performance, editorially inspired personal portfolio built with React 18, Vite, Tailwind CSS, Framer Motion, and React Router.

## Tech Stack

- React 18 with React Router DOM
- Vite build tooling
- Tailwind CSS with custom tokens
- Framer Motion for scroll/hover micro-interactions

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`.

### Production Build

```bash
npm run build
npm run preview
```

## Deployment

Both Netlify and Vercel work without extra configuration:

1. Push the repo to GitHub.
2. On Netlify/Vercel, create a new project from that repo.
3. Use `npm run build` as the build command and `dist` as the publish directory.
4. Set `NODE_VERSION` to 18+ if necessary.

## Structure

```
src/
├── components/   # Layout + UI primitives
├── pages/        # Routed views
├── data/         # Project metadata
├── hooks/        # Scroll reveal helper
└── assets/
```

## Accessibility / UX

- Semantic hierarchy + keyboard-focusable cards.
- High-contrast palette with accent CTA.
- Motion restricted to fade/hover for performance.

## License

MIT
