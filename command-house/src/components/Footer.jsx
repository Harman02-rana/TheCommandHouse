import { Link } from "react-router-dom";
import { categories, BRAND } from "../data/products";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-col">
          <div className="brand footer-brand">
            <span className="brand-mark">🏠</span>
            <span className="brand-name">{BRAND.name}</span>
          </div>
          <p className="footer-tagline">{BRAND.tagline}</p>
          <p className="footer-desc">
            Your trusted vendor for NCC uniforms, adventure &amp; trekking
            gear, tour logistics and formal wear.
          </p>
        </div>

        <div className="footer-col">
          <h4>Categories</h4>
          <ul>
            {categories.map((c) => (
              <li key={c.id}>
                <Link to={`/category/${c.id}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Get in Touch</h4>
          <ul className="contact-list">
            <li>📞 {BRAND.phone}</li>
            <li>✉️ {BRAND.email}</li>
            <li>📍 {BRAND.address}</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.
      </div>
    </footer>
  );
}
