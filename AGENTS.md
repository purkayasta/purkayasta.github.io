# Repository guidance

A single-page personal portfolio in plain HTML, CSS and JavaScript. There is no framework, no package manager and no build step.

## Files

- `index.html` — all page content: hero, about, career, projects, certificates, footer. Edit content here directly.
- `style.css` — all styling, including the responsive layouts at the bottom.
- `script.js` — the only interactivity: the hero stack map (its nodes and edges are defined at the top), the post reader dialog, and the `dotnet add package` copy buttons.
- `posts.js` — a saved snapshot of a few blog posts (full HTML) from the Hashnode and Medium RSS feeds. Neither feed sends CORS headers, so posts can't be fetched in the browser.
- `favicon.svg`, `profile-picture.webp` — site assets.

## Running locally

Open `index.html` in a browser, or serve the folder with `python3 -m http.server`.

## Deploying

`.github/workflows/deploy.yml` copies the site files into `_site/` and publishes them to GitHub Pages on every push to `main`. If you add a new file the page needs, add it to the `cp` line there too.

No test suite or linter is configured.
