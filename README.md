<div align="center">

# Pritom Purkayasta.

**Software engineer. Builder of useful things.**

Cloud-native systems · Developer tools · Practical AI

[Visit the portfolio](https://purkayasta.github.io/) · [GitHub](https://github.com/purkayasta) · [Writing](https://pritom.hashnode.dev)

</div>

---

A little corner of the web for the things I build, the teams I’ve worked with, and the ideas I write down along the way. Currently based in the United States.

The design gives the work room to speak: a dark canvas, a coral accent, clear typography, and selected projects up front.

## Small site. Short dependency list.

React handles the page. TypeScript keeps the data honest. Vite builds it. Plain CSS does the styling.

There’s no router, animation library, CSS framework, or backend. Technology and social icons come from Simple Icons and local SVGs. A small service worker supports repeat visits offline; externally hosted fonts and badges still depend on the network.

## Make yourself at home

Use **Node.js 22.12+** and npm. CI runs Node.js 22.

```bash
npm ci
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Typecheck and build into `dist/` |
| `npm run lint` | Check the code with oxlint |
| `npm run preview` | Preview the production build |

Before submitting changes, run build and lint. No automated test suite is currently configured. The service worker registers only in production builds.

## Where things live

| Want to change… | Start here |
| --- | --- |
| Projects, experience, skills, articles, or contact details | [`src/data/portfolio.ts`](src/data/portfolio.ts) |
| Introduction, location, social links, or page structure | [`src/App.tsx`](src/App.tsx) |
| Colors, typography, spacing, or mobile layouts | [`src/index.css`](src/index.css) |
| Technology icon mappings | [`src/components/StackIcon.tsx`](src/components/StackIcon.tsx) |
| Local SVG assets | [`public/icons/`](public/icons/) |
| Offline caching | [`public/sw.js`](public/sw.js) |
| Page title, description, or favicon reference | [`index.html`](index.html) |

Navigation uses anchors within one page. When changing service worker caching, bump its cache version so existing visitors receive the update.

## From commit to live site

```text
Push to main → Install → Lint → Typecheck & build → GitHub Pages
```

[The deployment workflow](.github/workflows/deploy.yml) publishes `dist/` to GitHub Pages. It also supports manual runs. The Vite base path is `/` because this repository hosts the account’s root site.

## Borrow the code. Bring your own story.

The source code is available under the [MIT License](LICENSE). If you use it for your own portfolio, replace the name, biography, work history, and contact links with your own.

Third-party assets retain their licenses and brand usage terms:

- [Simple Icons](https://simpleicons.org/) — technology and social icons.
- [Devicon](https://github.com/devicons/devicon) — C# and Entity Framework Core icons, MIT licensed.
- Ubuntu — font loaded through Google Fonts.
