/**
 * Server-ingang voor de prerender (scripts/prerender-routes.mjs).
 * Rendert één route naar HTML plus de head-tags van react-helmet-async.
 */
import { Writable } from "node:stream";
import type { ReactNode } from "react";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { blogArticles } from "./data/blogArticles";

// Laatste inhoudelijke wijziging van de vaste pagina's.
const STATIC_LASTMOD = "2026-12-20";

export interface PrerenderRoute {
  path: string;
  lastmod: string;
  changefreq: string;
  priority: string;
}

const newestArticle = blogArticles.map((a) => a.dateModified).sort().pop() ?? STATIC_LASTMOD;

export const routes: PrerenderRoute[] = [
  { path: "/", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "1.0" },
  { path: "/vergelijking/", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
  { path: "/blog/", lastmod: newestArticle > STATIC_LASTMOD ? newestArticle : STATIC_LASTMOD, changefreq: "weekly", priority: "0.9" },
  ...blogArticles.map((a) => ({
    path: `/blog/${a.slug}/`,
    lastmod: a.dateModified,
    changefreq: "monthly",
    priority: "0.8",
  })),
  { path: "/privacy/", lastmod: STATIC_LASTMOD, changefreq: "yearly", priority: "0.3" },
  { path: "/voorwaarden/", lastmod: STATIC_LASTMOD, changefreq: "yearly", priority: "0.3" },
];

interface HelmetDatum {
  toString(): string;
}
interface HelmetContext {
  helmet?: Record<"title" | "meta" | "link" | "script", HelmetDatum>;
}

export function render(url: string): Promise<{ html: string; head: string }> {
  const helmetContext: HelmetContext = {};
  const Router = ({ children }: { children: ReactNode }) => (
    <StaticRouter location={url}>{children}</StaticRouter>
  );

  return new Promise((resolve, reject) => {
    let html = "";
    const sink = new Writable({
      write(chunk, _enc, cb) {
        html += chunk.toString();
        cb();
      },
      final(cb) {
        const h = helmetContext.helmet;
        const head = h
          ? [h.title, h.meta, h.link, h.script].map((d) => d.toString()).filter(Boolean).join("\n    ")
          : "";
        resolve({ html, head });
        cb();
      },
    });
    // onAllReady wacht tot alle lazy()-pagina's geladen zijn, zodat de volledige
    // inhoud in de HTML staat en niet de laad-indicator.
    const stream = renderToPipeableStream(<App Router={Router} helmetContext={helmetContext} />, {
      onAllReady() {
        stream.pipe(sink);
      },
      onShellError: reject,
      onError(err) {
        console.error(`[prerender] renderfout op ${url}:`, err);
      },
    });
  });
}
