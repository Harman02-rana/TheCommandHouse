import WhatsAppButton from "./WhatsAppButton";
import WhatsAppIcon from "./WhatsAppIcon";
import { useReveal } from "../hooks/useReveal";

function StepIcon({ type }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  switch (type) {
    case "choose":
      return (
        <svg {...common}>
          <path d="M9 4l3 2 3-2 3 3-2 2v11H8V9L6 7z" />
        </svg>
      );
    case "size":
      return (
        <svg {...common}>
          <path d="M4 8h16v8H4z" />
          <path d="M8 8v3M12 8v3M16 8v3" />
        </svg>
      );
    case "customize":
      return (
        <svg {...common}>
          <path d="M4 20l4-1 10.5-10.5-3-3L5 16z" />
          <path d="M14 6.5l3 3" />
        </svg>
      );
    default:
      return null;
  }
}

// Explains a process — no data model backs it (no cart/backend), so the
// steps live inline here rather than in a data file, same as TrustStrip's
// POINTS array. Copy is deliberately careful not to promise a specific
// customization as standard — see the disclaimer line under the CTA and
// the "we'll confirm what's possible" phrasing in step 3.
const STEPS = [
  {
    icon: "choose",
    title: "Choose Your Product",
    desc: "Pick the uniform, tracksuit or kit you need from our collection.",
  },
  {
    icon: "size",
    title: "Tell Us Your Size",
    desc: "Share sizing details for your cadet, team or unit.",
  },
  {
    icon: "customize",
    title: "Share Customization Requirements",
    desc: "Let us know what you'd like added — names, unit, batch or other details — and we'll confirm what's possible.",
  },
  {
    icon: "whatsapp",
    title: "Enquire on WhatsApp",
    desc: "Send it all across on WhatsApp and we'll take it from there.",
  },
];

export default function CustomizeKitSection() {
  const { ref, visible } = useReveal();
  return (
    <section ref={ref} className={`custom-kit-section reveal${visible ? " reveal-visible" : ""}`}>
      <div className="custom-kit-header">
        <span className="custom-kit-eyebrow">Custom Orders</span>
        <h2>Customize Your Kit</h2>
        <p>
          Need names, unit details, batch numbers or something else added to your order? Tell us what
          you need on WhatsApp and we&rsquo;ll confirm what&rsquo;s possible for your uniform, tracksuit or kit.
        </p>
      </div>

      <div className="custom-kit-steps">
        {STEPS.map((step, i) => (
          <div className="custom-kit-step" key={step.title}>
            <div className="custom-kit-step-top">
              <span className="custom-kit-step-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="custom-kit-step-icon">
                {step.icon === "whatsapp" ? <WhatsAppIcon size={19} /> : <StepIcon type={step.icon} />}
              </span>
            </div>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
            {i < STEPS.length - 1 && (
              <span className="custom-kit-step-arrow" aria-hidden="true">
                &rarr;
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="custom-kit-cta-wrap">
        <WhatsAppButton message="Hi, I'd like to discuss a custom order — sizing and customization details (names, unit, batch or other requirements) for my kit. Please share more details.">
          Discuss Your Custom Order
        </WhatsAppButton>
        <p className="custom-kit-disclaimer">
          Customization availability depends on the product and order size — we&rsquo;ll confirm details on WhatsApp.
        </p>
      </div>
    </section>
  );
}
