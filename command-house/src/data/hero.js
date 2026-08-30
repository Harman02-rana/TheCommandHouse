// Homepage hero content. `heroContent` (eyebrow/title/description) is fixed
// — it does not change as the carousel rotates. `heroSlides` drives the
// carousel itself: each slide is one cadet's photo + story (quote/name/
// unit). Set a slide's `image` to a real photo path to replace the
// placeholder block. "Cadet Name" entries are placeholders (same convention
// as the rest of the site) — swap in real cadet names/quotes/photos when
// available.
export const heroContent = {
  eyebrow: "THE COMMAND HOUSE",
  title: ["BUILT FOR DISCIPLINE.", "MADE FOR EVERY CADET."],
  description:
    "NCC uniforms, tracksuits and customised apparel — supplied in bulk for cadets, schools and institutions, built to regulation standard.",
};

export const heroSlides = [
  {
    image: "/hero-ncc-rdc.jpg",
    alt: "Cadet in NCC uniform at a Republic Day camp",
    quote:
      "The uniform is not just about how it looks, but how it makes me feel — confident, prepared and proud to represent.",
    name: "CDT. ARJUN SINGH",
    event: "NCC Republic Day Camp",
  },
  {
    image: null,
    alt: "Cadet on parade in regulation uniform",
    quote:
      "Wearing this uniform reminds me what I'm representing every time I step onto the parade ground.",
    name: "Cadet Name",
    event: "NCC Camp",
  },
  {
    image: null,
    alt: "Cadet at NCC annual training camp",
    quote:
      "Every stitch feels built for discipline — it holds up through drill, camp and inspection without losing shape.",
    name: "Cadet Name",
    event: "NCC Annual Training Camp",
  },
];

export const heroTrustPoints = [
  { icon: "quality", title: "Premium Quality", desc: "Built to last" },
  { icon: "fit", title: "Perfect Fit", desc: "Tailored for you" },
  { icon: "trusted", title: "Trusted by Units", desc: "Across India" },
  { icon: "support", title: "Easy Support", desc: "We're here to help" },
];
