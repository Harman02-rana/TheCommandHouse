import { ceo, ceoBadges } from "../data/ceo";
import PlaceholderImage from "./PlaceholderImage";
import { useReveal } from "../hooks/useReveal";

function CeoBadgeIcon({ type }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  switch (type) {
    case "discipline":
      return (
        <svg {...common}>
          <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "adventure":
      return (
        <svg {...common}>
          <path d="M4 19l6-11 3 5.5L15 8l5 11z" />
          <path d="M9 19l3-5.5" />
        </svg>
      );
    case "trusted":
      return (
        <svg {...common}>
          <circle cx="9" cy="9" r="3" />
          <path d="M3.5 19c.7-3 3-5 5.5-5s4.8 2 5.5 5" />
          <circle cx="17" cy="10" r="2.4" />
          <path d="M15.5 19c.4-2.2 1.8-3.8 3.7-4.3" />
        </svg>
      );
    case "made-in-india":
      return (
        <svg {...common}>
          <path d="M5 3v18" />
          <path d="M5 4h13l-2.5 3.5L18 11H5" />
        </svg>
      );
    default:
      return null;
  }
}

export default function CeoSection() {
  const { ref, visible } = useReveal();
  return (
    <section ref={ref} className={`ceo-section reveal${visible ? " reveal-visible" : ""}`}>
      <div className="ceo-grid">
        <div className="ceo-content">
          <span className="ceo-number" aria-hidden="true">01</span>
          <span className="ceo-eyebrow">About the Founder</span>
          <h2 className="ceo-name">
            {ceo.firstName} <span className="ceo-name-accent">{ceo.lastName}</span>
          </h2>
          <span className="ceo-designation">{ceo.designation}</span>

          <blockquote className="ceo-quote">
            <span className="ceo-quote-mark" aria-hidden="true">
              &ldquo;
            </span>
            {ceo.quote}
          </blockquote>

          <div className="ceo-bio">
            {ceo.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <div className="ceo-note">
            <span className="ceo-note-label">From the Founder</span>
            <p>{ceo.founderNote}</p>
            <span className="ceo-signature">{ceo.name}</span>
          </div>

          <div className="ceo-badges">
            {ceoBadges.map((badge) => (
              <div className="ceo-badge" key={badge.id}>
                <span className="ceo-badge-icon">
                  <CeoBadgeIcon type={badge.id} />
                </span>
                <span className="ceo-badge-text">
                  {badge.title}
                  <br />
                  {badge.desc}
                </span>
              </div>
            ))}
          </div>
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
