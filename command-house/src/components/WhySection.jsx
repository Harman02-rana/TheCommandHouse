import { BRAND } from "../data/products";
import { CategoryGlyph } from "./ProductGlyph";
import WhatsAppIcon from "./WhatsAppIcon";
import { useReveal } from "../hooks/useReveal";

// Reuses existing icon components (CategoryGlyph, WhatsAppIcon) plus the
// same inline SVG paths already used elsewhere for these exact concepts —
// the "customize" pencil matches CustomizeKitSection's step 3 icon, and
// the "bulk" box matches About.jsx's BulkIcon — no new icon library, no
// new visual language, just reused/consistent line icons.
function WhyIcon({ type }) {
  if (type === "ncc") return <CategoryGlyph categoryId="ncc" size={24} />;
  if (type === "whatsapp") return <WhatsAppIcon size={21} />;

  const common = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  if (type === "customize") {
    return (
      <svg {...common}>
        <path d="M4 20l4-1 10.5-10.5-3-3L5 16z" />
        <path d="M14 6.5l3 3" />
      </svg>
    );
  }
  if (type === "bulk") {
    return (
      <svg {...common}>
        <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
        <path d="M4 7.5L12 12l8-4.5M12 12v9" />
      </svg>
    );
  }
  return null;
}

// Copy is grounded in facts already stated elsewhere on the site (About
// page's own "Why Choose" section, TrustStrip, the PDP's minimum order
// note) — no new stats, years-in-business or capability claims invented.
const REASONS = [
  {
    icon: "ncc",
    title: "NCC Focused",
    desc: "Regulation-fit uniforms and accessories built for cadets, units and institutions.",
  },
  {
    icon: "customize",
    title: "Customized Apparel",
    desc: "Add names, units, batches or other details where available — every request is confirmed with you directly.",
  },
  {
    icon: "bulk",
    title: "Bulk Orders",
    desc: `Bulk and institutional orders only — minimum ${BRAND.minOrderQty} units, with coordinated sizing.`,
  },
  {
    icon: "whatsapp",
    title: "Direct WhatsApp Assistance",
    desc: "Enquiries, sizing help and order updates — all handled directly on WhatsApp.",
  },
];

export default function WhySection() {
  const { ref, visible } = useReveal();
  return (
    <section ref={ref} className={`why-section reveal${visible ? " reveal-visible" : ""}`}>
      <div className="why-header">
        <span className="why-eyebrow">The Command House Difference</span>
        <h2>Why The Command House</h2>
      </div>

      <div className="why-grid">
        {REASONS.map((r) => (
          <div className="why-card" key={r.title}>
            <span className="why-icon">
              <WhyIcon type={r.icon} />
            </span>
            <h3>{r.title}</h3>
            <p>{r.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
