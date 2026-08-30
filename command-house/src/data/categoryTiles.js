// Homepage "Shop by Category" tiles — a quick-browse entry point distinct
// from the 3 real catalog categories (NCC/Formals/Sports Kit) in
// data/products.js. These 5 tiles are a curated navigation shortcut, not a
// separate data model: each links straight into the existing category
// pages/routes.
//
// Tracksuits and T-Shirts both route to Sports Kit — the catalog doesn't
// currently split them into their own categories, they're both in that
// category's "Activewear" group (customer can filter further there via the
// existing group pills). Accessories routes to NCC, which has the widest
// spread of accessory-type items. Customized Products has no fixed catalog
// listing (it's a made-to-order service), so it opens a WhatsApp enquiry
// instead of a category page — `whatsapp: true` marks that.
export const categoryTiles = [
  {
    id: "ncc-uniforms",
    title: "NCC Uniforms",
    image: "/hero-ncc-rdc.jpg",
    href: "/category/ncc",
  },
  {
    id: "tracksuits",
    title: "Tracksuits",
    image: null,
    href: "/category/sports-kit",
  },
  {
    id: "t-shirts",
    title: "T-Shirts",
    image: null,
    href: "/category/sports-kit",
  },
  {
    id: "accessories",
    title: "Accessories",
    image: null,
    href: "/category/ncc",
  },
  {
    id: "customized-products",
    title: "Customized Products",
    image: null,
    whatsapp: true,
  },
];
