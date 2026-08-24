// Line-icon set for product placeholder art, one per catalog `group` tag.
// Keeps the same currentColor/stroke convention as CeoSection's CeoBadgeIcon.
// Swap PlaceholderImage's src for a real photo per item and this glyph is no
// longer rendered — see ProductCard.
const ICONS = {
  Uniforms: (
    <path d="M9 4l3 2 3-2 3 3-2 2v11H8V9L6 7z" />
  ),
  Headwear: (
    <path d="M4 16c0-4.4 3.6-8 8-8s8 3.6 8 8H4z M4 16h16v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
  ),
  Belts: (
    <>
      <rect x="3" y="10" width="18" height="4" rx="1" />
      <circle cx="12" cy="12" r="1.6" />
    </>
  ),
  Badges: (
    <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
  ),
  Footwear: (
    <path d="M5 12.5V6h3v3.2c1.8 1.5 3.6 2.3 6 2.3h1.5c1.9 0 3.5 1.5 3.5 3.5v.5a2.5 2.5 0 0 1-2.5 2.5H6a1 1 0 0 1-1-1z" />
  ),
  Accessories: (
    <>
      <path d="M8 9V7a4 4 0 0 1 8 0v2" />
      <rect x="4" y="9" width="16" height="11" rx="2" />
    </>
  ),
  Blazers: (
    <path d="M9 4l3 2 3-2 4 4-2 2v11H7V10L5 8z" />
  ),
  Activewear: (
    <>
      <path d="M8.5 5L4 7.5 6 11l2.5-1.2V19h7V9.8L18 11l2-3.5L15.5 5a3.2 3.2 0 0 1-7 0z" />
      <path d="M12 10v9" />
    </>
  ),
};

export default function ProductGlyph({ group, size = 30 }) {
  const path = ICONS[group] || ICONS.Accessories;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {path}
    </svg>
  );
}

// Top-level category → representative glyph, so About/Search can show one
// coherent icon per category instead of the site's category emoji.
const CATEGORY_GROUP = {
  ncc: "Badges",
  formals: "Blazers",
  "sports-kit": "Activewear",
};

export function CategoryGlyph({ categoryId, size = 26 }) {
  return <ProductGlyph group={CATEGORY_GROUP[categoryId]} size={size} />;
}
