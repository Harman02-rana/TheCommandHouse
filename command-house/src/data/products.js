// Placeholder catalog data — replace with real products, prices, and photos later.
export const BRAND = {
  name: "The Command House",
  tagline: "we build with trust",
  phone: "+91 79889 16706",
  whatsapp: "917988916706",
  email: "support@thecommandhouse.in",
  address: "Shop No. 12, Cantt Road, Your City, State — 000000", // TODO: replace with real address
  // TODO: add handles only for platforms that will actually be used, e.g. { instagram: "https://instagram.com/..." }
  social: {},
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
    items: [
      {
        name: "NCC Uniform Set (Male)",
        desc: "Regulation shirt & trouser set, Army/Navy/Air Wing pattern.",
        sizes: ["S", "M", "L", "XL", "XXL"],
        image: null,
      },
      {
        name: "NCC Uniform Set (Female)",
        desc: "Regulation shirt & trouser/salwar set as per wing.",
        sizes: ["S", "M", "L", "XL"],
        image: null,
      },
      { name: "NCC Beret", desc: "Wing-specific colour, standard sizes.", sizes: ["54", "56", "58", "60"], image: null },
      { name: "Belt & Buckle", desc: "Web belt with brass buckle, NCC insignia.", sizes: null, image: null },
      { name: "Rank Badges & Insignia", desc: "Wing flashes, rank slides, name plates.", sizes: null, image: null },
      { name: "DMS Shoes", desc: "Direct Moulded Sole parade shoes.", sizes: ["6", "7", "8", "9", "10", "11"], image: null },
      { name: "Lanyard & Whistle", desc: "Standard issue lanyard set.", sizes: null, image: null },
      { name: "Puggree (Turban)", desc: "For Sikh cadets, wing-specific colour.", sizes: null, image: null },
      { name: "Haversack & Water Bottle", desc: "Camp-ready field kit.", sizes: null, image: null },
      { name: "Anklets & Gaiters", desc: "Parade and camp use.", sizes: ["Free Size"], image: null },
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
        sizes: ["S", "M", "L", "XL", "XXL"],
        image: null,
      },
      { name: "Blazer", desc: "Tailored blazer with institution crest option.", sizes: ["S", "M", "L", "XL"], image: null },
      { name: "Tie & Belt Set", desc: "Matching accessories, house colours available.", sizes: null, image: null },
      { name: "Formal Shoes", desc: "Black leather formal footwear.", sizes: ["6", "7", "8", "9", "10", "11"], image: null },
      { name: "ID Card Holder", desc: "Clip-on & lanyard styles.", sizes: null, image: null },
      { name: "School/College Uniform", desc: "Bulk institutional uniform orders.", sizes: ["S", "M", "L", "XL"], image: null },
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
      { name: "Tracksuit", desc: "Two-piece training tracksuit, breathable fabric.", sizes: ["S", "M", "L", "XL", "XXL"], image: null },
      { name: "Sports T-Shirt / Jersey", desc: "Quick-dry jersey, house colours available.", sizes: ["S", "M", "L", "XL"], image: null },
      { name: "PT Shorts", desc: "Lightweight shorts for training and PT.", sizes: ["S", "M", "L", "XL"], image: null },
      { name: "Sports Shoes", desc: "Grip-sole shoes for track and field use.", sizes: ["6", "7", "8", "9", "10", "11"], image: null },
      { name: "Sports Kit Bag", desc: "Durable kit bag for daily training carry.", sizes: null, image: null },
      { name: "Sports Socks & Cap", desc: "Matching set for team kits.", sizes: ["Free Size"], image: null },
    ],
  },
];

export const getCategory = (id) => categories.find((c) => c.id === id);

export const slugify = (str) =>
  str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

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
    href: `/category/${c.id}#item-${slugify(item.name)}`,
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
