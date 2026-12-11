<div align="center">

# Pritom Purkayasta.

**Software engineer. Builder of useful things.**

Cloud-native systems · Developer tools · Practical AI

[Visit the portfolio](https://purkayasta.github.io/) · [GitHub](https://github.com/purkayasta) · [Writing](https://pritom.hashnode.dev)

</div>

---

A little corner of the web for the things I build, the teams I’ve worked with, and the ideas I write down along the way. Currently based in the United States.

The design: a dark gunmetal canvas, a deep green accent, a chrome-metal name, and a clickable map of the stack I've shipped with.

## What's on the page

- **Stack map**: a clickable map in the hero of the stack I've shipped with, grouped into client, API, messaging and jobs, data, and AI zones.
- **About and career**: from my first APIs to distributed systems and leading a team.
- **Projects**: .NET libraries (Roaster, The UtilityVerse, Complementer, KrakenRestClient), with `dotnet add package` copy buttons for the published packages, plus ImgToPdf, MouseKit and SysMon.
- **Writing**: posts from Hashnode and Medium that open in a reader on the page.
- **Certificates and contact**: GitHub, LinkedIn, NuGet, Hashnode and Medium.

## Damn simple

Plain HTML, CSS and a little JavaScript. No framework, no package manager, no build step.

To run it, open `index.html` in a browser, or:

```bash
python3 -m http.server
```

## Where things live

| Want to change… | Start here |
| --- | --- |
| Any page content: intro, about, career, projects, certificates, contact | [`index.html`](index.html) |
| Colors, typography, spacing, or mobile layouts | [`style.css`](style.css) |
| The stack map, post reader, or copy buttons | [`script.js`](script.js) |
| Blog posts shown on the site | [`posts.js`](posts.js) |

The posts are a saved snapshot. Hashnode and Medium don't send CORS headers, so the browser can't fetch their feeds. To show a new post, copy its HTML into `posts.js`.

## From commit to live site

```text
Push to main → copy site files → GitHub Pages
```

[The deployment workflow](.github/workflows/deploy.yml) copies the site files into `_site/` and publishes them. Add any new file the page needs to its `cp` line.

## Borrow the code. Bring your own story.

The source code is available under the [MIT License](LICENSE). If you use it for your own portfolio, replace the name, biography, work history, and contact links with your own.

Third-party assets retain their licenses and brand usage terms:

- [Simple Icons](https://simpleicons.org/) — social icons.
- Bricolage Grotesque, Schibsted Grotesk, JetBrains Mono and Ubuntu — fonts loaded through Google Fonts.
