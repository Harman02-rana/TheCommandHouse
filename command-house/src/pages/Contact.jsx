import { useState } from "react";
import { BRAND } from "../data/products";
import WhatsAppButton, { waLink } from "../components/WhatsAppButton";
import { PhoneIcon, MailIcon, PinIcon } from "../components/Icon";
import { useSEO } from "../hooks/useSEO";

export default function Contact() {
  useSEO({
    title: `Contact Us | ${BRAND.name}`,
    description:
      "Get in touch with The Command House for NCC uniform, tracksuit and customized apparel bulk order enquiries. Message us directly on WhatsApp.",
    path: "/contact",
  });

  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const message = `Hi, I'm ${form.name || "___"}${
    form.phone ? ` (Ph: ${form.phone})` : ""
  }. ${form.message || ""}`.trim();

  return (
    <>
      <section className="page-hero">
        <h1>Contact Us</h1>
        <p>We usually reply within a few hours on WhatsApp</p>
      </section>

      <section className="contact-section">
        <div className="contact-grid">
          <div className="contact-info">
            <h2>Reach Us Directly</h2>
            <ul className="contact-info-list">
              <li>
                <span className="contact-info-icon">
                  <PhoneIcon size={17} />
                </span>
                <div>
                  <strong>Phone</strong>
                  <a href={`tel:${BRAND.phone.replace(/\s/g, "")}`}>{BRAND.phone}</a>
                </div>
              </li>
              <li>
                <span className="contact-info-icon">
                  <MailIcon size={17} />
                </span>
                <div>
                  <strong>Email</strong>
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                </div>
              </li>
              <li>
                <span className="contact-info-icon">
                  <PinIcon size={17} />
                </span>
                <div>
                  <strong>Address</strong>
                  <p>{BRAND.address}</p>
                </div>
              </li>
            </ul>
            <WhatsAppButton message="Hi! I'd like to get in touch with The Command House.">
              Message Us on WhatsApp
            </WhatsAppButton>
          </div>

          <form
            className="contact-form"
            onSubmit={(e) => e.preventDefault()}
          >
            <h2>Send a Quick Enquiry</h2>
            <label>
              Your Name
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Rohan Sharma"
              />
            </label>
            <label>
              Phone Number
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="e.g. 98765 43210"
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows="4"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us what you're looking for..."
              />
            </label>
            <a
              className="btn-primary"
              href={waLink(message)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Send via WhatsApp
            </a>
          </form>
        </div>
      </section>
    </>
  );
}
