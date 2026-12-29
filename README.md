# Cinetta Wiki

The multilingual home and quick-start guide for **Cinetta — your own little cinema.**

**Live wiki:** https://zoramedia.github.io/Cinetta-wiki/

This is a tiny, dependency-free static site. Six complete locales, two pages each:

| Page | URL |
| --- | --- |
| Landing page | `/{lang}/` |
| Quick-start guide | `/{lang}/guide/` |

Locales: `en`, `zh-CN`, `ja`, `es`, `fr`, `de`.

## Build locally

Requirements: Node.js 20+ (no `npm install` needed).

```bash
npm run build      # → dist/
npx serve dist     # or: python -m http.server 8080 --directory dist
```

The root (`/`) detects the browser language and redirects to the right locale. Every page links to all six languages and carries `hreflang` alternates.

## How it works

```
scripts/build.mjs      HTML template + builder (zero dependencies)
content/en.mjs         all copy and structured data for English
content/zh-CN.mjs      …and the other five locales
assets/style.css       the shared visual system
assets/fonts/          self-hosted Fraunces + Geist (latin subsets)
assets/screens/        real screenshots of the Cinetta app
favicon.svg            brand mark
.github/workflows/pages.yml   build main and publish the result to the gh-pages branch
```

The builder emits fully static HTML with relative links, so the same output works on GitHub Pages under `/Cinetta-wiki/`, at a domain root, or inside the local wiki container.

GitHub Pages publishes from the `gh-pages` branch (the built `dist/` contents). The workflow needs a repository secret named `PAGES_PUSH_TOKEN` with push access, so its push to `gh-pages` triggers the standard Pages build.

### Links

- App / live demo: set `APP_URL` at build time (default `http://192.168.3.88:3100/`). The GitHub Actions workflow sets this for the Pages build.
- GitHub, Docker Hub and wiki repositories are constants at the top of `scripts/build.mjs`.

```bash
APP_URL=https://cinema.example.com/ npm run build
```

## Translating

1. Copy `content/en.mjs` to `content/<code>.mjs` and translate every string. Keep the same object shape.
2. Add the locale to `locales` and the imports in `scripts/build.mjs`.
3. Add it to the list in `package.json` docs here if needed, run `npm run build`, and check `/{code}/` in a browser.

The layout handles longer German compounds and CJK text; screenshots are shared across locales.

## Design

The site follows Cinetta's own palette and type: ink `#0e0c0a`, cream `#f4ede1`, projector amber `#f2a93b`, Fraunces for display type and Geist for interface copy. All imagery is real product UI from the latest build.

Cinetta is an independent, self-hosted product. It does not provide, host or acquire films.

MIT licensed — see [LICENSE](LICENSE).
