import { ceo } from "../data/ceo";
import PlaceholderImage from "./PlaceholderImage";

export default function CeoSection() {
  return (
    <section className="ceo-section">
      <div className="ceo-grid">
        <div className="ceo-content">
          <span className="ceo-number" aria-hidden="true">01</span>
          <span className="ceo-eyebrow">The Person Behind The Command House</span>
          <h2>Meet Our Founder</h2>
          <h3>{ceo.name}</h3>
          <span className="ceo-designation">{ceo.designation}</span>
          <p className="ceo-message">{ceo.message}</p>
        </div>

        <div className="ceo-portrait">
          <PlaceholderImage
            src={ceo.photo}
            alt={ceo.name}
            icon=""
            label="Photo coming soon"
            className="ceo-portrait-image"
          />
        </div>
      </div>
    </section>
  );
}
