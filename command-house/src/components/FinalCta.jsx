import { waLink } from "./WhatsAppButton";

export default function FinalCta() {
  return (
    <section className="cta-section">
      <span className="cta-eyebrow">Ready When You Are</span>
      <h2>Looking for NCC uniforms, formal wear or sports kits?</h2>
      <p>Let's talk. We're just a WhatsApp message away.</p>
      <a
        className="cta-wa-btn"
        href={waLink("Hi! I'd like to know more about The Command House.")}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="cta-wa-icon" aria-hidden="true">💬</span>
        Chat with Us on WhatsApp
        <span aria-hidden="true">&rarr;</span>
      </a>
    </section>
  );
}
