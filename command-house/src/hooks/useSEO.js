import { useEffect } from "react";

const SITE_URL = "https://thecommandhouse.in";
const SITE_NAME = "The Command House";
const DEFAULT_IMAGE = "/hero-ncc-rdc.jpg";

function upsertMeta(attr, key, content) {
  let tag = document.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function upsertCanonical(href) {
  let tag = document.querySelector('link[rel="canonical"]');
  if (!tag) {
    tag = document.createElement("link");
    tag.setAttribute("rel", "canonical");
    document.head.appendChild(tag);
  }
  tag.setAttribute("href", href);
}

// jsonLd may be a single schema.org object (its own @context+@type) or an
// array of several (wrapped in one @graph script) — e.g. Organization +
// WebSite together on the homepage. Removed on pages that don't pass one,
// so a stale schema from a previous route never lingers in <head>.
function upsertJsonLd(jsonLd) {
  const existing = document.querySelector('script[data-seo-jsonld="true"]');
  if (!jsonLd) {
    existing?.remove();
    return;
  }
  const script = existing || document.createElement("script");
  script.type = "application/ld+json";
  script.setAttribute("data-seo-jsonld", "true");
  if (!existing) document.head.appendChild(script);
  script.textContent = JSON.stringify(
    Array.isArray(jsonLd) ? { "@context": "https://schema.org", "@graph": jsonLd } : jsonLd
  );
}

// This is a client-rendered Vite SPA with no server-side rendering, so this
// hook only reaches crawlers that execute JavaScript (Google, Bing). Social
// scrapers that share links (WhatsApp, Facebook) read index.html's static
// tags as-is and never run this — that baseline lives in index.html itself.
export function useSEO({ title, description, path, image, noindex = false, jsonLd }) {
  useEffect(() => {
    if (title) document.title = title;
    if (description) upsertMeta("name", "description", description);

    const url = `${SITE_URL}${path || ""}`;
    if (path) upsertCanonical(url);

    upsertMeta("name", "robots", noindex ? "noindex, follow" : "index, follow");

    upsertMeta("property", "og:site_name", SITE_NAME);
    if (title) upsertMeta("property", "og:title", title);
    if (description) upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", `${SITE_URL}${image || DEFAULT_IMAGE}`);

    if (title) upsertMeta("name", "twitter:title", title);
    if (description) upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", `${SITE_URL}${image || DEFAULT_IMAGE}`);

    upsertJsonLd(jsonLd);
  }, [title, description, path, image, noindex, jsonLd]);
}

export { SITE_URL, SITE_NAME };
