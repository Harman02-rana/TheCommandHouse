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

// This is a client-rendered Vite SPA with no server-side rendering, so this
// hook only reaches crawlers that execute JavaScript (Google, Bing). Social
// scrapers that share links (WhatsApp, Facebook) read index.html's static
// tags as-is and never run this — that baseline lives in index.html itself.
export function useSEO({ title, description, path, image, noindex = false }) {
  useEffect(() => {
    if (title) document.title = title;
    if (description) upsertMeta("name", "description", description);

    const url = `${SITE_URL}${path || ""}`;
    if (path) upsertCanonical(url);

    upsertMeta("name", "robots", noindex ? "noindex, follow" : "index, follow");

    if (title) upsertMeta("property", "og:title", title);
    if (description) upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", `${SITE_URL}${image || DEFAULT_IMAGE}`);

    if (title) upsertMeta("name", "twitter:title", title);
    if (description) upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", `${SITE_URL}${image || DEFAULT_IMAGE}`);
  }, [title, description, path, image, noindex]);
}

export { SITE_URL, SITE_NAME };
