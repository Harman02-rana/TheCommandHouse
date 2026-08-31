// Regenerates public/sitemap.xml from the real catalog/legal data so it
// never drifts out of sync with the site's actual routes. Runs as a plain
// Node script (no Vite) — imports only catalog.js/legal.js, which are kept
// free of Vite-specific syntax (unlike products.js, see catalog.js) for
// exactly this reason. Wired in as an npm "prebuild" step.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { rawCategories } from "../src/data/catalog.js";
import { legalPages } from "../src/data/legal.js";

const SITE_URL = "https://thecommandhouse.in";

const slugify = (str) =>
  str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const urls = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/about", priority: "0.6", changefreq: "monthly" },
  { path: "/contact", priority: "0.6", changefreq: "monthly" },
];

for (const category of rawCategories) {
  urls.push({ path: `/category/${category.id}`, priority: "0.9", changefreq: "weekly" });
  for (const item of category.items) {
    urls.push({
      path: `/product/${category.id}/${slugify(item.name)}`,
      priority: "0.8",
      changefreq: "weekly",
    });
  }
}

for (const slug of Object.keys(legalPages)) {
  urls.push({ path: `/legal/${slug}`, priority: "0.3", changefreq: "yearly" });
}

const body = urls
  .map(
    ({ path, priority, changefreq }) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = resolve(__dirname, "../public/sitemap.xml");
writeFileSync(outPath, xml);
console.log(`sitemap.xml written with ${urls.length} URLs -> ${outPath}`);
