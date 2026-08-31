import { testimonials } from "../data/testimonials";
import { useReveal } from "../hooks/useReveal";

// Scaffold for real testimonials — renders nothing until data/testimonials.js
// has entries, so no placeholder/fake reviews ever reach visitors. Add real
// quotes to that file and this section appears automatically, no code
// changes needed here.
export default function Testimonials() {
  const { ref, visible } = useReveal();
  if (testimonials.length === 0) return null;

  return (
    <section ref={ref} className={`testimonials-section reveal${visible ? " reveal-visible" : ""}`}>
      <div className="testimonials-header">
        <span className="testimonials-eyebrow">In Their Words</span>
        <h2>What Cadets &amp; Institutions Say</h2>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((t) => (
          <blockquote className="testimonial-card" key={t.id}>
            <span className="testimonial-mark" aria-hidden="true">
              &ldquo;
            </span>
            <p>{t.quote}</p>
            <footer>
              <span className="testimonial-name">{t.name}</span>
              {t.role && <span className="testimonial-role">{t.role}</span>}
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
