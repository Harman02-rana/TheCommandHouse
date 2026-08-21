import { Link } from "react-router-dom";
import { categories, BRAND } from "../data/products";
import WhatsAppButton from "../components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <span className="badge">Trusted Uniform &amp; Gear Vendor</span>
          <h1>Gear Up with {BRAND.name}</h1>
          <p className="hero-tagline">{BRAND.tagline}</p>
          <p className="hero-desc">
            NCC uniforms, adventure &amp; trekking equipment, tour logistics
            and formal wear — all under one roof, built to last.
          </p>
          <div className="hero-actions">
            <Link to="/category/ncc" className="btn-primary">
              Browse Categories
            </Link>
            <WhatsAppButton message="Hi! I'd like to know more about The Command House.">
              Chat with Us
            </WhatsAppButton>
          </div>
        </div>
      </section>

      <section className="categories-section">
        <h2>Our Categories</h2>
        <p className="section-sub">Everything you need, organised by purpose</p>
        <div className="category-grid">
          {categories.map((c) => (
            <Link to={`/category/${c.id}`} className="category-card" key={c.id}>
              <div className="category-icon">{c.icon}</div>
              <h3>{c.name}</h3>
              <p>{c.tagline}</p>
              <span className="category-link">Explore &rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="why-section">
        <h2>Why Choose Us</h2>
        <div className="why-grid">
          <div className="why-card">
            <div className="why-icon">✅</div>
            <h3>Regulation Quality</h3>
            <p>Uniforms and gear that meet institutional standards, every time.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">🚚</div>
            <h3>Bulk &amp; Institutional Orders</h3>
            <p>Reliable supply for units, schools, colleges and camps.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">💬</div>
            <h3>Easy Enquiries</h3>
            <p>Message us directly on WhatsApp — no long forms, no delays.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">🤝</div>
            <h3>Built with Trust</h3>
            <p>Years of serving cadets, trekkers and institutions with care.</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Need something specific?</h2>
        <p>Tell us what you're looking for and we'll get it sorted.</p>
        <WhatsAppButton message="Hi! I have a specific requirement I'd like to discuss.">
          Enquire Now
        </WhatsAppButton>
      </section>
    </>
  );
}
