import { Link } from "react-router-dom";
import { categories, BRAND } from "../data/products";
import WhatsAppIcon from "./WhatsAppIcon";
import { PhoneIcon, MailIcon, PinIcon } from "./Icon";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-col">
          <div className="brand footer-brand">
            <img src="/CH.jpeg" alt="The Command House" className="brand-mark" />
            <span className="brand-name">{BRAND.name}</span>
          </div>
          <p className="footer-tagline">{BRAND.tagline}</p>
          <p className="footer-desc">
            Your trusted vendor for NCC uniforms, formal wear and sports
            kits — quality gear for cadets, students and institutions.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            {categories.map((c) => (
              <li key={c.id}>
                <Link to={`/category/${c.id}`}>{c.name}</Link>
              </li>
            ))}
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
            <li className="contact-list-wa">
              <WhatsAppIcon size={15} /> WhatsApp: {BRAND.phone}
            </li>
            <li className="contact-list-wa">
              <PhoneIcon size={15} /> {BRAND.phone}
            </li>
            <li className="contact-list-wa">
              <MailIcon size={15} /> {BRAND.email}
            </li>
            <li className="contact-list-wa">
              <PinIcon size={15} /> {BRAND.address}
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Legal</h4>
          <ul>
            <li>
              <Link to="/legal/privacy-policy">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/legal/terms-and-conditions">Terms &amp; Conditions</Link>
            </li>
            <li>
              <Link to="/legal/shipping-delivery">Shipping &amp; Delivery</Link>
            </li>
            <li>
              <Link to="/legal/returns-refund">Returns &amp; Refund</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} {BRAND.name}. All Rights Reserved.
      </div>
    </footer>
  );
}
