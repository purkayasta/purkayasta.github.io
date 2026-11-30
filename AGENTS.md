# Repository guidance

## Commands

- `npm run dev` — start the Vite development server
- `npm run build` — typecheck (`tsc -b`) and create a production build
- `npm run lint` — run oxlint
- `npm run preview` — preview the production build

No test suite is currently configured.

## Architecture

This is a single-page personal portfolio built with React, TypeScript, and Vite. `src/App.tsx` renders the current page, and `src/index.css` contains its styling and responsive layouts. There is no routing.

Most portfolio content, including experience, projects, skills, writing, and contact links, lives in `src/data/portfolio.ts`. Update that data when changing the corresponding content. Some introductory copy and layout labels live in `src/App.tsx`.

`public/sw.js` is a hand-written service worker; there is no build-time PWA plugin.
