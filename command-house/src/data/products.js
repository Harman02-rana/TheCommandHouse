// Placeholder catalog data — replace with real products, prices, and photos later.
import { getProductCover } from "./productImages";
import { rawCategories } from "./catalog";

export const BRAND = {
  name: "The Command House",
  tagline: "we build with trust",
  phone: "+91 79889 16706",
  whatsapp: "917988916706",
  email: "support@thecommandhouse.in",
  address: "Shop No. 12, Cantt Road, Your City, State — 000000", // TODO: replace with real address
  // TODO: add handles only for platforms that will actually be used, e.g. { instagram: "https://instagram.com/..." }
  social: {},
  // Bulk/institutional orders only — no single-unit retail. TODO: confirm the
  // real minimum with the client; 20 is a placeholder starting point.
  minOrderQty: 20,
};

export const categories = rawCategories;

export const getCategory = (id) => categories.find((c) => c.id === id);

// Looks up a single item by category id + slugified name — the PDP route is
// /product/:categoryId/:slug rather than a stored numeric id, since items
// are only ever identified by name in this catalog.
export function getItem(categoryId, slug) {
  const category = getCategory(categoryId);
  if (!category) return null;
  const item = category.items.find((i) => slugify(i.name) === slug);
  if (!item) return null;
  return { item, category };
}

// Filter facets are derived live from each category's items so the UI never
// offers an option with zero matching products.
export function getCategoryFacets(category) {
  const groups = [];
  const genders = [];
  const sizes = [];
  for (const item of category.items) {
    if (item.group && !groups.includes(item.group)) groups.push(item.group);
    if (item.gender && !genders.includes(item.gender)) genders.push(item.gender);
    for (const s of item.sizes || []) {
      if (!sizes.includes(s)) sizes.push(s);
    }
  }
  return { groups, genders, sizes };
}

export const slugify = (str) =>
  str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// Auto-fill each item's cover photo from its src/assets/products/<categoryId>/
// <slug>/ folder (see data/productImages.js) — drop photos in, no manual
// `image:` editing needed. Falls back to the item's own `image` field (still
// null for everything by default) if that product's folder has no photos yet.
for (const c of categories) {
  for (const item of c.items) {
    item.image = getProductCover(c.id, slugify(item.name)) || item.image;
  }
}

// A hand-picked cross-category set for the homepage product showcase.
// Add/remove entries here to control what appears on the homepage carousel.
export const featuredProducts = categories.flatMap((c) =>
  c.items.slice(0, 2).map((item) => ({ ...item, categoryId: c.id, categoryName: c.name, icon: c.icon }))
);

// Flat, searchable index of every category and every item across the site.
export const searchIndex = categories.flatMap((c) => [
  {
    type: "category",
    name: c.fullName,
    desc: c.tagline,
    icon: c.icon,
    categoryId: c.id,
    categoryName: c.name,
    href: `/category/${c.id}`,
  },
  ...c.items.map((item) => ({
    type: "item",
    name: item.name,
    desc: item.desc,
    icon: c.icon,
    categoryId: c.id,
    categoryName: c.name,
    href: `/product/${c.id}/${slugify(item.name)}`,
  })),
]);

export function searchSite(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return searchIndex
    .map((entry) => {
      const name = entry.name.toLowerCase();
      const desc = entry.desc.toLowerCase();
      let score = -1;
      if (name === q) score = 100;
      else if (name.startsWith(q)) score = 80;
      else if (name.includes(q)) score = 60;
      else if (entry.categoryName.toLowerCase().includes(q)) score = 40;
      else if (desc.includes(q)) score = 20;
      return { entry, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.entry);
}
