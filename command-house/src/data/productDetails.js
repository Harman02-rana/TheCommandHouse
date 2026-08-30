// Generic per-group product detail / care copy for the PDP's "Product
// Details" and "Care Instructions" sections. Grouped rather than written
// per-item since the catalog doesn't carry unique long-form copy per
// product yet — swap in real per-item copy later by adding a `details`/
// `care` array directly on an item in products.js (PDP checks that first).
export const GROUP_DETAILS = {
  Uniforms: [
    "Regulation-pattern cut and colour, checked against current specs before dispatch.",
    "Durable fabric chosen to hold shape through repeated wear and washing.",
    "Reinforced stitching at stress points — cuffs, seams and pockets.",
  ],
  Headwear: [
    "Wing/unit-specific colour and fit as per regulation.",
    "Structured shape that holds up through drill and daily wear.",
    "Standard sizing — check the size guide before ordering.",
  ],
  Belts: [
    "Regulation web belt with brass buckle and insignia detail.",
    "Adjustable fit, built for daily parade and camp use.",
  ],
  Badges: [
    "Accurate wing/rank detail, colour-fast embroidery or metal finish.",
    "Supplied in bulk sets, sized and coordinated for your unit or institution.",
  ],
  Footwear: [
    "Reinforced sole built for parade ground and daily training use.",
    "True-to-size fit — check the size guide, exchanges available for sizing issues.",
    "Break-in recommended before long parade or camp days.",
  ],
  Accessories: [
    "Practical, camp-ready build for daily use.",
    "Consistent quality across repeat/bulk orders for units and institutions.",
  ],
  Blazers: [
    "Tailored fit with an option to add an institution crest.",
    "Structured shoulder and lining built to hold shape over a full term.",
  ],
  Activewear: [
    "Breathable, quick-dry fabric for training and match use.",
    "Built to hold colour and shape through a full training season.",
    "House/team colours available on bulk orders.",
  ],
};

export const GROUP_CARE = {
  Uniforms: ["Machine or hand wash in cold water.", "Iron on medium heat.", "Avoid bleach."],
  Headwear: ["Spot clean only.", "Store on a flat surface to hold shape."],
  Belts: ["Wipe clean with a damp cloth.", "Keep buckle dry to prevent tarnishing."],
  Badges: ["Spot clean only — do not machine wash if stitched onto fabric.", "Store flat to avoid bending."],
  Footwear: ["Wipe clean after use.", "Air dry away from direct heat.", "Polish leather parts as needed."],
  Accessories: ["Wipe clean with a damp cloth.", "Air dry fully before storing."],
  Blazers: ["Dry clean recommended.", "Store on a hanger to hold shape."],
  Activewear: ["Machine wash cold, like colours.", "Air dry — avoid high heat, which can affect fit."],
};

const FALLBACK_DETAILS = [
  "Built to regulation/institutional standard and checked before dispatch.",
  "Consistent quality across repeat and bulk orders.",
];
const FALLBACK_CARE = ["Follow the care label.", "Spot clean where possible."];

export function getGroupDetails(item) {
  return item.details || GROUP_DETAILS[item.group] || FALLBACK_DETAILS;
}

export function getGroupCare(item) {
  return item.care || GROUP_CARE[item.group] || FALLBACK_CARE;
}

// Customization is only shown on the PDP where the catalog data already
// says an item supports it (Blazer's "crest option", the jersey/tie set's
// "house colours available", etc. — see each item's own `desc` in
// products.js) — keyed by item name so nothing is claimed for products
// that were never described as customizable. Add a `customization` field
// directly on an item in products.js to override/extend this.
const ITEM_CUSTOMIZATION_NOTES = {
  Blazer: "Institution crest can be added on bulk orders.",
  "Tie & Belt Set": "Available in house colours for bulk/institutional orders.",
  "Sports T-Shirt / Jersey": "House/team colours available on bulk orders.",
};

export function getCustomizationNote(item) {
  return item.customization || ITEM_CUSTOMIZATION_NOTES[item.name] || null;
}
