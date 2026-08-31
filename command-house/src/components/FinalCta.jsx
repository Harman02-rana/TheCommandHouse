import { waLink } from "./WhatsAppButton";
import WhatsAppIcon from "./WhatsAppIcon";
import { useReveal } from "../hooks/useReveal";

export default function FinalCta() {
  const { ref, visible } = useReveal();
  return (
    <section ref={ref} className={`cta-section reveal${visible ? " reveal-visible" : ""}`}>
      <span className="cta-eyebrow">Ready When You Are</span>
      <h2>Need NCC uniforms, formal wear or sports kits in bulk?</h2>
      <p>Bulk &amp; institutional orders only. Let's talk on WhatsApp.</p>
      <a
        className="btn-outline-gold cta-wa-btn"
        href={waLink("Hi! I'd like to know more about The Command House.")}
        target="_blank"
        rel="noopener noreferrer"
      >
        <WhatsAppIcon size={16} className="cta-wa-icon" />
        Chat with Us on WhatsApp
        <span aria-hidden="true">&rarr;</span>
      </a>
    </section>
  );
}
