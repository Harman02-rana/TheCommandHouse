// Placeholder catalog data — replace with real products, prices, and photos later.
import { getProductCover } from "./productImages";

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

export const categories = [
  {
    id: "ncc",
    name: "NCC",
    fullName: "NCC Uniforms & Accessories",
    icon: "🎖️",
    tagline: "Regulation-fit uniforms & accessories for Army, Navy and Air Wing cadets",
    description:
      "Complete range of NCC uniforms, badges, belts and accessories tailored to regulation standards for Army, Navy and Air Wing cadets — trusted by units across the region.",
    // kitPicks references item names below — used to build the "Complete Your Kit" strip.
    kitPicks: ["NCC Uniform Set (Male)", "NCC Beret", "Belt & Buckle", "Rank Badges & Insignia", "Lanyard & Whistle"],
    items: [
      {
        name: "NCC Uniform Set (Male)",
        desc: "Regulation shirt & trouser set, Army/Navy/Air Wing pattern.",
        group: "Uniforms",
        gender: "Male",
        sizes: ["S", "M", "L", "XL", "XXL"],
        image: null,
      },
      {
        name: "NCC Uniform Set (Female)",
        desc: "Regulation shirt & trouser/salwar set as per wing.",
        group: "Uniforms",
        gender: "Female",
        sizes: ["S", "M", "L", "XL"],
        image: null,
      },
      {
        name: "NCC Beret",
        desc: "Wing-specific colour, standard sizes.",
        group: "Headwear",
        gender: "Unisex",
        sizes: ["54", "56", "58", "60"],
        image: null,
      },
      {
        name: "Belt & Buckle",
        desc: "Web belt with brass buckle, NCC insignia.",
        group: "Belts",
        gender: "Unisex",
        sizes: null,
        image: null,
      },
      {
        name: "Rank Badges & Insignia",
        desc: "Wing flashes, rank slides, name plates.",
        group: "Badges",
        gender: "Unisex",
        sizes: null,
        image: null,
      },
      {
        name: "DMS Shoes",
        desc: "Direct Moulded Sole parade shoes.",
        group: "Footwear",
        gender: "Unisex",
        sizes: ["6", "7", "8", "9", "10", "11"],
        image: null,
      },
      {
        name: "Lanyard & Whistle",
        desc: "Standard issue lanyard set.",
        group: "Accessories",
        gender: "Unisex",
        sizes: null,
        image: null,
      },
      {
        name: "Puggree (Turban)",
        desc: "For Sikh cadets, wing-specific colour.",
        group: "Headwear",
        gender: "Unisex",
        sizes: null,
        image: null,
      },
      {
        name: "Haversack & Water Bottle",
        desc: "Camp-ready field kit.",
        group: "Accessories",
        gender: "Unisex",
        sizes: null,
        image: null,
      },
      {
        name: "Anklets & Gaiters",
        desc: "Parade and camp use.",
        group: "Accessories",
        gender: "Unisex",
        sizes: ["Free Size"],
        image: null,
      },
    ],
  },
  {
    id: "formals",
    name: "Formals",
    fullName: "Formal Wear",
    icon: "👔",
    tagline: "Institutional formal wear for schools, colleges and offices",
    description:
      "Smart, durable formal wear for schools, colleges and institutions — shirts, trousers, blazers and accessories made to standard sizing and bulk order requirements.",
    items: [
      {
        name: "Formal Shirt & Trouser Set",
        desc: "Institutional formal sets, all sizes.",
        group: "Uniforms",
        gender: "Unisex",
        sizes: ["S", "M", "L", "XL", "XXL"],
        image: null,
      },
      {
        name: "Blazer",
        desc: "Tailored blazer with institution crest option.",
        group: "Blazers",
        gender: "Unisex",
        sizes: ["S", "M", "L", "XL"],
        image: null,
      },
      {
        name: "Tie & Belt Set",
        desc: "Matching accessories, house colours available.",
        group: "Accessories",
        gender: "Unisex",
        sizes: null,
        image: null,
      },
      {
        name: "Formal Shoes",
        desc: "Black leather formal footwear.",
        group: "Footwear",
        gender: "Unisex",
        sizes: ["6", "7", "8", "9", "10", "11"],
        image: null,
      },
      {
        name: "ID Card Holder",
        desc: "Clip-on & lanyard styles.",
        group: "Accessories",
        gender: "Unisex",
        sizes: null,
        image: null,
      },
      {
        name: "School/College Uniform",
        desc: "Bulk institutional uniform orders.",
        group: "Uniforms",
        gender: "Unisex",
        sizes: ["S", "M", "L", "XL"],
        image: null,
      },
    ],
  },
  {
    id: "sports-kit",
    name: "Sports Kit",
    fullName: "Sports Kits & Activewear",
    icon: "🏅",
    tagline: "Tracksuits, jerseys and activewear built for training and matches",
    description:
      "Performance-ready sports kits for institutional PT, training and competition — tracksuits, jerseys, shorts and footwear made to hold up to daily wear.",
    items: [
      {
        name: "Tracksuit",
        desc: "Two-piece training tracksuit, breathable fabric.",
        group: "Activewear",
        gender: "Unisex",
        sizes: ["S", "M", "L", "XL", "XXL"],
        image: null,
      },
      {
        name: "Sports T-Shirt / Jersey",
        desc: "Quick-dry jersey, house colours available.",
        group: "Activewear",
        gender: "Unisex",
        sizes: ["S", "M", "L", "XL"],
        image: null,
      },
      {
        name: "PT Shorts",
        desc: "Lightweight shorts for training and PT.",
        group: "Activewear",
        gender: "Unisex",
        sizes: ["S", "M", "L", "XL"],
        image: null,
      },
      {
        name: "Sports Shoes",
        desc: "Grip-sole shoes for track and field use.",
        group: "Footwear",
        gender: "Unisex",
        sizes: ["6", "7", "8", "9", "10", "11"],
        image: null,
      },
      {
        name: "Sports Kit Bag",
        desc: "Durable kit bag for daily training carry.",
        group: "Accessories",
        gender: "Unisex",
        sizes: null,
        image: null,
      },
      {
        name: "Sports Socks & Cap",
        desc: "Matching set for team kits.",
        group: "Accessories",
        gender: "Unisex",
        sizes: ["Free Size"],
        image: null,
      },
    ],
  },
];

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
