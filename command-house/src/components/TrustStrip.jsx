// Copy grounded in claims the site already makes on the About page —
// regulation-standard fit, built for real use, bulk/institutional supply.
// No delivery-area or certification claims are made here since nothing on
// the site substantiates them yet.
const POINTS = [
  { title: "Regulation Focused", desc: "Products designed around regulation requirements." },
  { title: "Quality Products", desc: "Built to hold up to regular training and everyday use." },
  { title: "Bulk Supply", desc: "Trusted by camps, schools and units for institutional orders." },
];

export default function TrustStrip() {
  return (
    <section className="trust-strip">
      {POINTS.map((p) => (
        <div className="trust-item" key={p.title}>
          <strong>{p.title}</strong>
          <span>{p.desc}</span>
        </div>
      ))}
    </section>
  );
}
