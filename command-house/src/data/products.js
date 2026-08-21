// Placeholder catalog data — replace with real products, prices, and photos later.
export const BRAND = {
  name: "The Command House",
  tagline: "we build with trust",
  phone: "+91 98765 43210", // TODO: replace with real WhatsApp/contact number
  whatsapp: "919876543210", // TODO: replace with real number (country code, no +/spaces)
  email: "support@thecommandhouse.in",
  address: "Shop No. 12, Cantt Road, Your City, State — 000000", // TODO: replace with real address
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
      { name: "NCC Uniform Set (Male)", desc: "Regulation shirt & trouser set, Army/Navy/Air Wing pattern." },
      { name: "NCC Uniform Set (Female)", desc: "Regulation shirt & trouser/salwar set as per wing." },
      { name: "NCC Beret", desc: "Wing-specific colour, standard sizes." },
      { name: "Belt & Buckle", desc: "Web belt with brass buckle, NCC insignia." },
      { name: "Rank Badges & Insignia", desc: "Wing flashes, rank slides, name plates." },
      { name: "DMS Shoes", desc: "Direct Moulded Sole parade shoes." },
      { name: "Lanyard & Whistle", desc: "Standard issue lanyard set." },
      { name: "Puggree (Turban)", desc: "For Sikh cadets, wing-specific colour." },
      { name: "Haversack & Water Bottle", desc: "Camp-ready field kit." },
      { name: "Anklets & Gaiters", desc: "Parade and camp use." },
    ],
  },
  {
    id: "adventure",
    name: "Adventure",
    fullName: "Adventure Sports Gear",
    icon: "🧗",
    tagline: "Rock climbing & rappelling equipment built for rugged use",
    description:
      "Certified-grade adventure sports equipment for rock climbing, rappelling and obstacle training — supplied for institutional camps, adventure clubs and NCC/NSS activities.",
    items: [
      { name: "Climbing Harness", desc: "Adjustable, full-body & seat harness options." },
      { name: "Steel Carabiners", desc: "Screw-gate, load-rated for rappelling." },
      { name: "Rappelling Rope", desc: "Static kernmantle rope, various lengths." },
      { name: "Adventure Helmet", desc: "Impact-rated climbing helmet." },
      { name: "Rock Climbing Shoes", desc: "Grip-sole footwear for rock craft." },
      { name: "Belay Gloves", desc: "Reinforced palm for rope handling." },
      { name: "Ascender/Descender Kit", desc: "Figure-8 descender, jumar ascender." },
      { name: "Adventure Rucksack", desc: "Rugged pack for expedition camps." },
    ],
  },
  {
    id: "trekking",
    name: "Trekking Equipments",
    fullName: "Trekking Equipments",
    icon: "🏔️",
    tagline: "High-altitude trekking gear for expeditions and camps",
    description:
      "Everything needed for high-altitude treks and multi-day expeditions — backpacks, sleeping systems, weatherproof shelter and footwear for institutional and personal use.",
    items: [
      { name: "Trekking Backpack", desc: "40L–65L capacity, rain cover included." },
      { name: "Sleeping Bag", desc: "Cold-weather rated, compact carry." },
      { name: "Trekking Pole (Pair)", desc: "Adjustable aluminium poles." },
      { name: "Dome Tent", desc: "2–4 person, weatherproof." },
      { name: "Rain Poncho", desc: "Full-cover waterproof poncho." },
      { name: "Trekking Shoes", desc: "Ankle-support, grip-sole boots." },
      { name: "LED Headlamp", desc: "Rechargeable, adjustable beam." },
      { name: "Thermal Wear Set", desc: "Base-layer for high altitude." },
    ],
  },
  {
    id: "tours",
    name: "Tour & Travels",
    fullName: "Tour & Travels",
    icon: "🚌",
    tagline: "Group logistics for camps, expeditions and institutional tours",
    description:
      "End-to-end tour and travel arrangements for NCC camps, adventure expeditions and institutional trips — transport, stay, permits and guided itineraries handled for you.",
    items: [
      { name: "Camp & Expedition Logistics", desc: "Full on-ground support for training camps." },
      { name: "Group Bus/Tempo Travel", desc: "Chartered transport for units & institutions." },
      { name: "Institutional Tour Packages", desc: "Custom packages for schools & colleges." },
      { name: "Accommodation Arrangements", desc: "Group stay booking near camp/trek sites." },
      { name: "Permits & Guide Services", desc: "Local permits and certified guides." },
      { name: "Custom Itinerary Planning", desc: "Tailored day-wise trip planning." },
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
      { name: "Formal Shirt & Trouser Set", desc: "Institutional formal sets, all sizes." },
      { name: "Blazer", desc: "Tailored blazer with institution crest option." },
      { name: "Tie & Belt Set", desc: "Matching accessories, house colours available." },
      { name: "Formal Shoes", desc: "Black leather formal footwear." },
      { name: "ID Card Holder", desc: "Clip-on & lanyard styles." },
      { name: "School/College Uniform", desc: "Bulk institutional uniform orders." },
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
