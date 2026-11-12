import { renderToStaticMarkup } from "react-dom/server";
import App from "../src/App";
import { matchRoute } from "../src/lib/routes";
import { notFoundSeo, renderHead, seoFor } from "../src/lib/seo";

/**
 * Render one page to static HTML. Used at build time only — the browser never
 * loads this file. Every route gets its own head and its own body, so a crawler
 * (or a link preview bot) sees the real page without running JavaScript.
 */
export function render(path: string) {
  const route = matchRoute(path);
  const seo = route ? seoFor(route) : notFoundSeo("en");
  const head = renderHead(seo);
  const body = renderToStaticMarkup(<App initialPath={path} />);
  return { head, body, title: seo.title, lang: seo.lang };
}
