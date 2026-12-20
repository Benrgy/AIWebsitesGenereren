#!/usr/bin/env node
/**
 * Post-build prerender.
 *
 * Voor elke route (vaste pagina's + elk artikel uit src/data/blogArticles.ts)
 * renderen we de React-app op de server en schrijven we
 * dist/<route>/index.html met de echte inhoud en eigen head-tags.
 *
 * Waarom: GitHub Pages heeft geen server. Zonder dit krijgt elke URL dezelfde
 * lege schil en ziet een zoekmachine of AI-crawler zonder JavaScript geen tekst.
 *
 * Ook hier: dist/sitemap.xml wordt uit dezelfde routelijst geschreven, zodat
 * de sitemap nooit meer naar niet-bestaande artikelen kan wijzen.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { resolve, dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

const DIST = resolve("dist");
const INDEX = join(DIST, "index.html");
const SERVER_ENTRY = resolve("dist-ssr/entry-server.js");
const DOMAIN = "https://aiwebsitesgenereren.nl";
const MIN_TEXT_CHARS = 500;

for (const f of [INDEX, SERVER_ENTRY]) {
  if (!existsSync(f)) {
    console.error(`[prerender] ${f} ontbreekt. Draai "npm run build".`);
    process.exit(1);
  }
}

const shell = readFileSync(INDEX, "utf8");
const { render, routes } = await import(pathToFileURL(SERVER_ENTRY).href);

// Head-tags in index.html die alleen voor de startpagina kloppen. Elke pagina
// levert ze zelf via SEOHead; laten staan zou ze dubbel en fout maken.
const HELMET_META_NAMES =
  /^(description|keywords|robots|geo\.region|geo\.placename|audience|distribution|coverage|ai\.summary|ai\.topic|ai\.freshness|DC\.language|DC\.coverage|DC\.title|twitter:.+)$/;

function stripStaticHead(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
    .replace(/<meta\b[^>]*>\s*/gi, (tag) => {
      const name = /\bname="([^"]+)"/i.exec(tag)?.[1];
      const prop = /\bproperty="([^"]+)"/i.exec(tag)?.[1];
      const equiv = /\bhttp-equiv="([^"]+)"/i.exec(tag)?.[1];
      if (name && HELMET_META_NAMES.test(name)) return "";
      if (prop && /^(og|article):/.test(prop)) return "";
      if (equiv && /^content-language$/i.test(equiv)) return "";
      return tag;
    })
    .replace(/<link\b[^>]*\brel="(?:alternate|canonical)"[^>]*>\s*/gi, "")
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi, "");
}

const template = stripStaticHead(shell);
if (!template.includes('<div id="root"></div>') || !template.includes("</head>")) {
  console.error("[prerender] index.html heeft niet de verwachte opbouw.");
  process.exit(1);
}

const textLength = (html) =>
  html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().length;

const seenTitles = new Map();
let failed = 0;

for (const route of routes) {
  const { html, head } = await render(route.path);
  const title = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(head)?.[1] ?? "";
  const problems = [];
  if (textLength(html) < MIN_TEXT_CHARS) problems.push("te weinig tekst");
  if (!title) problems.push("geen titel");
  if (!/rel="canonical"/.test(head)) problems.push("geen canonical");
  if (/Artikel niet gevonden|Pagina niet gevonden/.test(html)) problems.push("niet-gevonden-pagina");
  if (seenTitles.has(title)) problems.push(`dubbele titel met ${seenTitles.get(title)}`);
  seenTitles.set(title, route.path);
  if (problems.length) {
    console.error(`[prerender] ${route.path}: ${problems.join(", ")}`);
    failed++;
    continue;
  }

  const page = template
    .replace("</head>", `  ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  const target = join(DIST, route.path.replace(/^\/+|\/+$/g, ""), "index.html");
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, page);
}

if (failed) {
  console.error(`[prerender] ${failed} route(s) mislukt. Build afgebroken.`);
  process.exit(1);
}

// Onbekende URL's: GitHub Pages serveert 404.html. De lege schil laat de
// router daar zelf de juiste pagina tonen (niet-gevonden, of /auth-doorverwijzing).
// De 404-schil mag niet in de index: vervang de vaste robots-regel.
const robotsTag = /<meta name="robots" content="[^"]*"\s*\/?>/;
if (!robotsTag.test(shell)) throw new Error("[prerender] robots-regel niet gevonden in de schil");
writeFileSync(
  join(DIST, "404.html"),
  shell.replace(robotsTag, '<meta name="robots" content="noindex, follow" />'),
);

const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  routes
    .map(
      (r) =>
        `  <url>\n    <loc>${DOMAIN}${r.path}</loc>\n    <lastmod>${r.lastmod}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>\n`,
    )
    .join("") +
  `</urlset>\n`;
writeFileSync(join(DIST, "sitemap.xml"), sitemap);

console.log(`[prerender] ${routes.length} pagina's met eigen inhoud geschreven, sitemap bijgewerkt.`);
