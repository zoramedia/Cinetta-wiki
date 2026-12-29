#!/usr/bin/env node
// Cinetta Wiki — a dependency-free static site builder.
// Output: dist/{lang}/index.html, dist/{lang}/guide/index.html, assets, root redirect.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import en from "../content/en.mjs";
import zhCN from "../content/zh-CN.mjs";
import ja from "../content/ja.mjs";
import es from "../content/es.mjs";
import fr from "../content/fr.mjs";
import de from "../content/de.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "dist");
const locales = [en, zhCN, ja, es, fr, de];
const APP_URL = (process.env.APP_URL || "http://192.168.3.88:3100/").replace(/\/?$/, "/");
const GITHUB_URL = "https://github.com/zoramedia/Cinetta";
const DOCKER_URL = "https://hub.docker.com/r/pengnanke/cinetta";
const WIKI_GITHUB_URL = "https://github.com/zoramedia/Cinetta-wiki";

const esc = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const inline = (text = "") => esc(text).replace(/`([^`]+)`/g, "<code>$1</code>");
const paras = (text = "") =>
  String(text)
    .split(/\n\s*\n/)
    .map((p) => `<p>${inline(p).replace(/\n/g, " ")}</p>`)
    .join("");

const fv = (c) => c.code;
const homePath = (code, depth) => (depth === 1 ? `../${code}/` : `../../${code}/`);
const guidePath = (code, depth) => (depth === 1 ? `../${code}/guide/` : `../../${code}/guide/`);

function layout({ c, depth, active, title, description, body, assetPrefix, homeHref, guideHref }) {
  const langLinks = locales
    .map((l) => {
      const href = active === "guide" ? guidePath(l.code, depth) : homePath(l.code, depth);
      const current = l.code === c.code;
      return `<a href="${href}"${current ? ' class="current" aria-current="page"' : ""} lang="${l.code}">${esc(l.label)}</a>`;
    })
    .join("");
  return `<!doctype html>
<html lang="${esc(c.code)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#0e0c0a">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="assets/screens/home.png">
  <link rel="icon" href="${assetPrefix}favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${assetPrefix}style.css">
  <link rel="alternate" hreflang="x-default" href="${homePath("en", depth)}">
  ${locales.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${(active === "guide" ? guidePath : homePath)(l.code, depth)}">`).join("\n  ")}
</head>
<body>
  <header class="site-header">
    <div class="wrap site-header__inner">
      <a class="brand" href="${homeHref}" aria-label="Cinetta home">
        <svg class="brand__mark" width="28" height="28" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="19" fill="none" stroke="currentColor" stroke-width="4.5"/><path d="M24 32.5c0-4.4 3.6-8 8-8s8 3.6 8 8-3.6 8-8 8" fill="none" stroke="#f4ede1" stroke-width="4" stroke-linecap="round"/><circle cx="43" cy="38" r="3.2" fill="#f4ede1"/></svg>
        <span class="brand__word">cinetta</span>
      </a>
      <nav class="nav" aria-label="Primary">
        <a href="${homeHref}"${active === "home" ? ' class="active" aria-current="page"' : ""}>${esc(c.nav.home)}</a>
        <a href="${guideHref}"${active === "guide" ? ' class="active" aria-current="page"' : ""}>${esc(c.nav.guide)}</a>
        <a href="${GITHUB_URL}" rel="noopener">${esc(c.nav.github)}</a>
        <a class="btn btn--small btn--amber nav__app" href="${APP_URL}">${esc(c.nav.app)}</a>
      </nav>
    </div>
  </header>
  <main>
${body}
  </main>
  <footer class="footer">
    <div class="wrap footer__inner">
      <div>
        <div class="footer__brand">cinetta</div>
        <p class="footer__tagline">${esc(c.footer.tagline)}</p>
        <p class="footer__note">${esc(c.footer.note)}</p>
      </div>
      <nav class="footer__links" aria-label="Footer">
        <a href="${guideHref}">${esc(c.nav.guide)}</a>
        <a href="${GITHUB_URL}" rel="noopener">${esc(c.nav.github)}</a>
        <a href="${DOCKER_URL}" rel="noopener">Docker Hub</a>
        <a href="${WIKI_GITHUB_URL}" rel="noopener">${esc(c.nav.wiki)}</a>
      </nav>
      <div class="langs" aria-label="Language">${langLinks}</div>
    </div>
    <div class="wrap footer__legal">MIT License · Cinetta ${new Date().getFullYear()}</div>
  </footer>
</body>
</html>`;
}

function renderHome(c) {
  const h = c.home;
  const depth = 1;
  const assetPrefix = "../assets/";
  const guideHref = "guide/";
  const homeHref = "./";
  const features = h.features
    .map(
      (f, i) => `<article class="feature">
          <div class="feature__num">${String(i + 1).padStart(2, "0")}</div>
          <h3>${esc(f.title)}</h3>
          <p>${esc(f.body)}</p>
        </article>`,
    )
    .join("\n        ");
  const flowSteps = h.flowSteps
    .map(
      (s, i) => `<li class="flow-step">
          <span class="flow-step__num">${String(i + 1).padStart(2, "0")}</span>
          <div><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p></div>
        </li>`,
    )
    .join("\n        ");
  const howSteps = h.howSteps
    .map(
      (s, i) => `<article class="how-card">
          <div class="how-card__num">${String(i + 1).padStart(2, "0")}</div>
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.body)}</p>
        </article>`,
    )
    .join("\n        ");
  const faqs = h.faqs
    .map(
      (f) => `<details class="faq">
          <summary>${esc(f.q)}<span class="faq__plus" aria-hidden="true">+</span></summary>
          <p>${esc(f.a)}</p>
        </details>`,
    )
    .join("\n        ");

  const body = `    <section class="hero">
      <div class="wrap hero__grid">
        <div class="hero__copy">
          <div class="eyebrow">${esc(h.eyebrow)}</div>
          <h1>${esc(h.heroTitle)}</h1>
          <p class="lead">${esc(h.heroSub)}</p>
          <div class="hero__actions">
            <a class="btn btn--amber" href="${guideHref}">${esc(h.primaryCta)}</a>
            <a class="btn btn--ghost" href="${APP_URL}">${esc(h.secondaryCta)} <span aria-hidden="true">→</span></a>
          </div>
          <ul class="trust">
            ${c.badges.map((b) => `<li>${esc(b)}</li>`).join("\n            ")}
          </ul>
        </div>
        <div class="hero__shot">
          <div class="shot-glow" aria-hidden="true"></div>
          <div class="shot-frame shot-frame--hero">
            <img src="${assetPrefix}screens/home.png" alt="${esc(h.screenshotAlt)}" width="1440" height="900" fetchpriority="high">
          </div>
        </div>
      </div>
    </section>

    <section class="problem">
      <div class="wrap problem__inner">
        <h2>${esc(h.problemTitle)}</h2>
        <p>${esc(h.problemBody)}</p>
      </div>
    </section>

    <section class="section wrap" id="features">
      <div class="section__head">
        <div class="eyebrow">${esc(h.featuresKicker)}</div>
        <h2>${esc(h.featuresTitle)}</h2>
      </div>
      <div class="features-grid">
        ${features}
      </div>
    </section>

    <section class="section section--flow" id="concierge">
      <div class="wrap flow__grid">
        <div class="flow__copy">
          <div class="eyebrow">${esc(h.flowKicker)}</div>
          <h2>${esc(h.flowTitle)}</h2>
          <p class="section-lead">${esc(h.flowSub)}</p>
          <ol class="flow-steps">
        ${flowSteps}
          </ol>
        </div>
        <div class="flow__shot">
          <div class="shot-glow shot-glow--soft" aria-hidden="true"></div>
          <div class="shot-frame shot-frame--flow">
            <img src="${assetPrefix}screens/ask.png" alt="${esc(h.flowScreenshotAlt)}" width="1440" height="900" loading="lazy">
          </div>
        </div>
      </div>
    </section>

    <section class="section wrap" id="install">
      <div class="section__head">
        <div class="eyebrow">${esc(h.howKicker)}</div>
        <h2>${esc(h.howTitle)}</h2>
      </div>
      <div class="how-grid">
        ${howSteps}
      </div>
      <div class="terminal-card">
        <div class="terminal-card__bar"><span></span><span></span><span></span><em>cinetta</em></div>
        <div class="terminal-card__body">
          <div class="terminal-card__line"><span class="prompt">$</span> docker compose up -d</div>
          <div class="terminal-card__ok">✓ Cinetta is ready at <strong>http://localhost:3000</strong></div>
        </div>
        <a class="btn btn--amber" href="${guideHref}">${esc(h.finalCta)} <span aria-hidden="true">→</span></a>
      </div>
    </section>

    <section class="section wrap faq-section" id="faq">
      <div class="section__head">
        <h2>${esc(h.faqTitle)}</h2>
      </div>
      <div class="faq-list">
        ${faqs}
      </div>
    </section>

    <section class="final">
      <div class="wrap final__inner">
        <div class="final__glow" aria-hidden="true"></div>
        <div class="eyebrow">CINETTA</div>
        <h2>${esc(h.finalTitle)}</h2>
        <p>${esc(h.finalBody)}</p>
        <div class="hero__actions">
          <a class="btn btn--amber" href="${APP_URL}">${esc(c.nav.app)} <span aria-hidden="true">→</span></a>
          <a class="btn btn--ghost" href="${guideHref}">${esc(c.nav.guide)}</a>
        </div>
      </div>
    </section>`;

  return layout({
    c,
    depth,
    active: "home",
    title: c.meta.title,
    description: c.meta.description,
    body,
    assetPrefix,
    homeHref,
    guideHref,
  });
}

function renderGuide(c) {
  const g = c.guide;
  const depth = 2;
  const homeHref = "../";
  const guideHref = "./";
  // NOTE: from /{lang}/guide/ the assets live at /assets — two levels up from the guide directory.
  const asset = "../../assets/";

  const steps = g.steps
    .map(
      (s, i) => `<section class="guide-step" id="step-${i + 1}">
        <div class="guide-step__num">${String(i + 1).padStart(2, "0")}</div>
        <div class="guide-step__body">
          <h2>${esc(s.title)}</h2>
          ${paras(s.body)}
          ${s.code ? `<pre class="code"><code>${esc(s.code)}</code></pre>` : ""}
        </div>
      </section>`,
    )
    .join("\n      ");
  const envRows = g.env
    .map((e) => `<tr><th scope="row"><code>${esc(e.name)}</code></th><td>${esc(e.desc)}</td></tr>`)
    .join("\n          ");
  const tips = g.tips.map((t) => `<li>${esc(t)}</li>`).join("\n        ");

  const body = `    <section class="guide-hero">
      <div class="wrap">
        <a class="back-link" href="${homeHref}">← ${esc(c.nav.home)}</a>
        <div class="eyebrow">${esc(g.eyebrow)}</div>
        <h1>${esc(g.title)}</h1>
        <p class="lead">${esc(g.lead)}</p>
      </div>
    </section>
    <div class="wrap guide-layout">
      <article class="guide-main">
        ${steps}
        <section class="guide-block" id="environment">
          <h2>${esc(g.envTitle)}</h2>
          <p>${esc(g.envIntro)}</p>
          <div class="table-wrap">
            <table class="env-table">
              <tbody>
          ${envRows}
              </tbody>
            </table>
          </div>
        </section>
        <section class="guide-block" id="good-to-know">
          <h2>${esc(g.tipsTitle)}</h2>
          <ul class="tips">
        ${tips}
          </ul>
        </section>
        <section class="guide-block guide-help">
          <h2>${esc(g.helpTitle)}</h2>
          <p>${esc(g.helpBody)}</p>
          <div class="hero__actions">
            <a class="btn btn--amber" href="${APP_URL}">${esc(g.ctaPrimary)} <span aria-hidden="true">→</span></a>
            <a class="btn btn--ghost" href="${GITHUB_URL}" rel="noopener">${esc(g.ctaSecondary)}</a>
          </div>
        </section>
      </article>
      <aside class="guide-aside">
        <div class="aside-card">
          <div class="aside-card__label">Docker Hub</div>
          <code>pengnanke/cinetta:latest</code>
        </div>
        <div class="aside-card">
          <div class="aside-card__label">GitHub</div>
          <a href="${GITHUB_URL}" rel="noopener">zoramedia/Cinetta ↗</a>
          <a href="${DOCKER_URL}" rel="noopener">hub.docker.com/r/pengnanke/cinetta ↗</a>
          <a href="${WIKI_GITHUB_URL}" rel="noopener">zoramedia/Cinetta-wiki ↗</a>
        </div>
        <div class="aside-shot">
          <img src="${asset}screens/title.png" alt="Cinetta title page" width="1440" height="900" loading="lazy">
        </div>
      </aside>
    </div>`;

  return layout({
    c,
    depth,
    active: "guide",
    title: `${c.guide.title} — Cinetta`,
    description: c.guide.lead,
    body,
    assetPrefix: asset,
    homeHref,
    guideHref,
  });
}

function writeFile(rel, contents) {
  const target = path.join(out, rel);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, contents);
}

// ---------------------------------------------------------------- build
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

for (const c of locales) {
  writeFile(`${c.code}/index.html`, renderHome(c));
  writeFile(`${c.code}/guide/index.html`, renderGuide(c));
}

// Copy static assets (CSS, fonts, screenshots, favicon).
function copyDir(src, dest) {
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      fs.mkdirSync(d, { recursive: true });
      copyDir(s, d);
    } else {
      fs.copyFileSync(s, d);
    }
  }
}
fs.mkdirSync(path.join(out, "assets"), { recursive: true });
copyDir(path.join(root, "assets"), path.join(out, "assets"));
fs.writeFileSync(path.join(out, ".nojekyll"), "");
fs.copyFileSync(path.join(root, "favicon.svg"), path.join(out, "favicon.svg"));
fs.copyFileSync(path.join(root, "favicon.svg"), path.join(out, "assets", "favicon.svg"));

// Language-detect root: tiny, dependency-free redirect.
const rootHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Cinetta — Your own little cinema.</title>
  <meta name="robots" content="noindex">
  <style>
    body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0e0c0a;color:#f4ede1;font-family:Georgia,serif;text-align:center;padding:24px}
    a{color:#f6c56f}
    .mark{font-size:44px;letter-spacing:-.03em}
  </style>
</head>
<body>
  <div>
    <div class="mark">cinetta</div>
    <p>Your own little cinema.</p>
    <p><a href="en/">English</a> · <a href="zh-CN/">简体中文</a> · <a href="ja/">日本語</a> · <a href="es/">Español</a> · <a href="fr/">Français</a> · <a href="de/">Deutsch</a></p>
  </div>
  <script>
    (function () {
      try {
        var raw = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
        var l = String(raw).toLowerCase();
        var code = l.indexOf("zh") === 0 ? "zh-CN" : l.indexOf("ja") === 0 ? "ja" : l.indexOf("es") === 0 ? "es" : l.indexOf("fr") === 0 ? "fr" : l.indexOf("de") === 0 ? "de" : "en";
        location.replace(code + "/");
      } catch (e) { location.replace("en/"); }
    })();
  </script>
</body>
</html>`;
writeFile("index.html", rootHtml);

// Simple sitemap.
const sitemapUrls = [];
for (const c of locales) {
  sitemapUrls.push(`  <url><loc>/en/</loc></url>`);
}
writeFile("robots.txt", "User-agent: *\nAllow: /\n");
writeFile("404.html", rootHtml);

console.log(`Cinetta Wiki built: ${locales.length} locales → dist/ (${locales.length * 2} pages)`);
