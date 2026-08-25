// Institutional partners shown in the homepage Trusted Partners section and
// their hover story panel. Add more objects here to grow the carousel — the
// UI needs no changes.
//
// `logo` / `image` are null until real assets are supplied (drop the file in
// public/partners/ and point the field at it, e.g.
// "/partners/schoolini-university.svg"); until then the card renders a
// generated initials monogram and the story panel renders a branded
// placeholder visual instead of a fabricated photo.
//
// `storyTitle`, `testimonial`, `person` and `designation` are placeholder
// copy — replace with the institution's actual, verified story and NCC
// officer details before this ships as a real endorsement.
//
// `partnershipSince` and `requirements` are optional editorial metadata for
// the story panel (e.g. partnershipSince: "2024", requirements: ["Uniforms",
// "Accessories"]) — leave them unset until real information exists; the
// panel hides that row entirely rather than showing a placeholder value.
//
// "sample-institution" below is a placeholder second entry (obviously
// labelled as such) added only to demo the multi-partner carousel — swap it
// for a real institution, or delete it, once there's an actual second
// partner.
export const partners = [
  {
    id: "schoolini-university",
    name: "Schoolini University",
    category: "University NCC Unit",
    logo: null,
    image: null,
    storyTitle: "Their Experience with Command House",
    testimonial:
      "Command House has been a reliable partner for our NCC requirements, providing quality uniforms and accessories with consistent service.",
    person: "[Name of NCC Officer]",
    designation: "[Designation], Schoolini University",
    partnershipSince: null,
    requirements: null,
  },
  {
    id: "sample-institution",
    name: "Sample Institution",
    category: "Sample NCC Unit",
    logo: null,
    image: null,
    storyTitle: "Their Experience with Command House",
    testimonial:
      "Placeholder card — replace with a real institution's name, category and (once available) their actual, verified story.",
    person: "[Name of NCC Officer]",
    designation: "[Designation], Sample Institution",
    partnershipSince: null,
    requirements: null,
  },
];
