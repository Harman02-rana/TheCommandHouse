import { BRAND } from "../data/products";
import WhatsAppButton from "../components/WhatsAppButton";
import { CategoryGlyph } from "../components/ProductGlyph";
import { useSEO } from "../hooks/useSEO";

const OFFERINGS = [
  {
    categoryId: "ncc",
    title: "NCC Uniforms & Accessories",
    desc: "Complete NCC uniform essentials and accessories for cadets, with options covering different requirements and categories.",
  },
  {
    categoryId: "sports-kit",
    title: "Customized Tracksuits & Sports Kits",
    desc: "Sportswear and tracksuits customized for schools, colleges, academies, NCC units and institutions, including customized designs and branding where required.",
  },
  {
    categoryId: "formals",
    title: "Formal & Institutional Wear",
    desc: "Formal clothing and institutional apparel designed for students, staff and organizations that need a consistent and professional appearance.",
  },
  {
    icon: "bulk",
    title: "Bulk & Institutional Orders",
    desc: "We cater to institutional requirements with bulk-order support, customization and coordinated delivery, helping organizations manage their apparel needs through a single supplier.",
  },
];

const WHY_US = [
  {
    title: "Quality You Can Depend On",
    desc: "We focus on products that are made for regular use, with attention to material, fit and finish.",
  },
  {
    title: "Made for Institutions",
    desc: "Our products and services are designed around the practical requirements of cadets, students and institutions.",
  },
  {
    title: "Customization Available",
    desc: "From tracksuits to institutional apparel, we provide customization options to help represent your institution.",
  },
  {
    title: "Bulk Orders Only",
    desc: `We work exclusively with bulk and institutional orders (minimum ${BRAND.minOrderQty} units), so every order gets coordinated sizing and dedicated attention.`,
  },
  {
    title: "Reliable Service",
    desc: "We believe good service means clear communication, attention to requirements and timely fulfilment.",
  },
];

function BulkIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
      <path d="M4 7.5L12 12l8-4.5M12 12v9" />
    </svg>
  );
}

export default function About() {
  useSEO({
    title: `About Us | ${BRAND.name}`,
    description:
      "The Command House is a dedicated supplier of NCC uniforms, accessories, formal wear, sports kits and customized institutional apparel for cadets, students and institutions.",
    path: "/about",
  });

  return (
    <>
      <section className="page-hero">
        <h1>About {BRAND.name}</h1>
        <p>Built for Uniform. Built for Purpose.</p>
      </section>

      <section className="about-section">
        <div className="about-content">
          <p>
            <strong>{BRAND.name}</strong> is a dedicated supplier of NCC
            uniforms, accessories, formal wear, sports kits and customized
            institutional apparel. We bring together quality products,
            practical designs and dependable service to meet the everyday
            requirements of cadets, students, institutions and
            organizations.
          </p>

          <h2>Who We Are</h2>
          <p>
            We understand that a uniform is more than just clothing. It
            represents discipline, identity and pride.
          </p>
          <p>
            From NCC parade uniforms and essential accessories to sports
            kits, formal wear and customized tracksuits, our aim is to make
            the entire process simple — from selecting the right products to
            receiving them on time.
          </p>
          <p>
            We work exclusively with bulk and institutional orders — camps,
            schools, colleges and organizations — focusing on products that
            are comfortable, durable and suitable for their intended use.
          </p>

          <h2>What We Offer</h2>
          <ul className="about-list">
            {OFFERINGS.map((o) => (
              <li key={o.title}>
                <span className="about-list-icon">
                  {o.categoryId ? <CategoryGlyph categoryId={o.categoryId} size={24} /> : <BulkIcon />}
                </span>
                <div>
                  <strong>{o.title}</strong>
                  <p>{o.desc}</p>
                </div>
              </li>
            ))}
          </ul>

          <h2>Why Choose {BRAND.name}?</h2>
          <ul className="about-why-list">
            {WHY_US.map((w) => (
              <li key={w.title}>
                <strong>{w.title}</strong>
                <p>{w.desc}</p>
              </li>
            ))}
          </ul>

          <h2>Our Commitment</h2>
          <p>
            At {BRAND.name}, our goal is simple: to provide dependable
            uniforms and institutional apparel that people can wear with
            confidence.
          </p>
          <p>
            We are committed to building long-term relationships with our
            customers through quality, transparency and reliable service.
          </p>

          <div className="about-closing">
            <strong>{BRAND.name}</strong>
            <span>Uniforms. Identity. Confidence.</span>
          </div>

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
