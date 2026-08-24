import { categories, BRAND } from "../data/products";
import WhatsAppButton from "../components/WhatsAppButton";
import { CategoryGlyph } from "../components/ProductGlyph";

export default function About() {
  return (
    <>
      <section className="page-hero">
        <h1>About {BRAND.name}</h1>
        <p>{BRAND.tagline}</p>
      </section>

      <section className="about-section">
        <div className="about-content">
          <h2>Who We Are</h2>
          <p>
            {BRAND.name} is a dedicated vendor for NCC uniforms, formal
            wear and sports kits. We supply cadets, institutions and
            individuals with gear that meets regulation standards and holds
            up to real use — on the parade ground, in the classroom and on
            the field.
          </p>
          <p>
            From a single uniform to bulk institutional orders, we handle
            every request with the same attention to fit, quality and
            timely delivery — because when you're heading into a camp, a
            match or a parade ground, your gear needs to work.
          </p>

          <h2>What We Offer</h2>
          <ul className="about-list">
            {categories.map((c) => (
              <li key={c.id}>
                <span className="about-list-icon">
                  <CategoryGlyph categoryId={c.id} size={24} />
                </span>
                <div>
                  <strong>{c.fullName}</strong>
                  <p>{c.tagline}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="about-cta">
            <h2>Get in Touch</h2>
            <p>Have a question or a bulk order in mind? We're a message away.</p>
            <WhatsAppButton message="Hi! I'd like to know more about The Command House.">
              Chat with Us
            </WhatsAppButton>
          </div>
        </div>
      </section>
    </>
  );
}
