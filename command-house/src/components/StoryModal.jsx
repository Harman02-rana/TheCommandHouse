import { useEffect, useRef } from "react";
import PlaceholderImage from "./PlaceholderImage";
import WhatsAppIcon from "./WhatsAppIcon";
import { waLink } from "./WhatsAppButton";

// Case-study popup for an institution card. Entry animation is CSS-only
// (see .story-modal-backdrop / .story-modal). Closes on Escape, backdrop
// click, or the close button.
export default function StoryModal({ deal, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!deal) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    if (!window.matchMedia("(pointer: coarse)").matches) {
      closeRef.current?.focus();
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [deal, onClose]);

  if (!deal) return null;

  const enquiry = `Hi! I'd like to discuss a similar institutional order to ${deal.name}.`;

  return (
    <div className="story-modal-backdrop" onClick={onClose}>
      <div
        className="story-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="story-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="story-modal-close"
          onClick={onClose}
          aria-label="Close story"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M1 1l12 12M13 1L1 13" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        <div className="story-modal-media">
          <PlaceholderImage
            src={deal.image}
            alt={deal.name}
            icon=""
            label="Photo coming soon"
            className="story-modal-image"
          />
          <div className="story-modal-media-scrim" aria-hidden="true" />
          <span className="story-modal-media-kicker">Institutional partner</span>
        </div>

        <div className="story-modal-body">
          <span className="story-modal-eyebrow">{deal.description}</span>
          <h3 id="story-modal-title">{deal.name}</h3>
          <div className="story-modal-copy">
            {deal.story.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          <a
            className="btn-outline-gold story-modal-cta"
            href={waLink(enquiry)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={16} />
            Enquire for your institution
          </a>
        </div>
      </div>
    </div>
  );
}
