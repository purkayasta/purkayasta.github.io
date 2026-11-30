# Pritom Purkayasta — Portfolio

Personal portfolio featuring selected projects, engineering experience, technical writing, and contact links.

**Live site:** [purkayasta.github.io](https://purkayasta.github.io/)

## Stack

React 19, TypeScript, Vite, and plain CSS. Icons use Simple Icons and local SVG assets. A hand-written service worker caches the page, built assets, and fonts for offline visits after an initial load.

## Local development

Use Node.js 22.12+ (CI uses Node.js 22) and npm.

```bash
npm ci
npm run dev
```

Available commands:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Typecheck and build the site into `dist/` |
| `npm run lint` | Run oxlint |
| `npm run preview` | Preview the production build locally |

No automated test suite is configured. Run build and lint before submitting changes. The service worker is registered only in production builds.

## Updating the portfolio

- `src/data/portfolio.ts` — experience, projects, skills, writing, education, and contact links.
- `src/App.tsx` — page layout, introduction, location, and social links.
- `src/index.css` — styling and responsive layouts.
- `src/components/StackIcon.tsx` — technology icons.
- `public/icons/` — local SVG assets.
- `public/sw.js` — offline caching; change the cache version when updating its cached resources.
- `index.html` — page title, description, and favicon reference.

The site is a single page with anchor navigation and no routing.

## Deployment

Pushing to `main` runs [the deployment workflow](.github/workflows/deploy.yml), builds the site, and publishes `dist/` to GitHub Pages. The workflow also supports manual runs.

## License and credits

Source code is licensed under the [MIT License](LICENSE). Portfolio text and personal information describe Pritom Purkayasta; replace them with your own when reusing the site.

Third-party assets retain their respective licenses and brand usage terms:

- Technology and social icons: [Simple Icons](https://simpleicons.org/).
- C# and Entity Framework Core icons: [Devicon](https://github.com/devicons/devicon), MIT licensed.
- Ubuntu font: loaded through Google Fonts.
