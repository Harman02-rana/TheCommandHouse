import { useEffect } from "react";
import PlaceholderImage from "./PlaceholderImage";

// Animated popup for a deal card's "View Story" — entry animation is pure
// CSS keyframes (see .story-modal-backdrop / .story-modal in index.css),
// which run automatically on mount so no open/visible state juggling is
// needed. Closes on Escape, backdrop click, or the close button.
export default function StoryModal({ deal, onClose }) {
  useEffect(() => {
    if (!deal) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [deal, onClose]);

  if (!deal) return null;

  return (
    <div className="story-modal-backdrop" onClick={onClose}>
      <div className="story-modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="story-modal-close" onClick={onClose} aria-label="Close">
          &times;
        </button>

        <PlaceholderImage
          src={deal.image}
          alt={deal.name}
          icon=""
          label="Image Placeholder"
          className="story-modal-image"
        />

        <div className="story-modal-body">
          <span className="story-modal-eyebrow">{deal.description}</span>
          <h3>{deal.name}</h3>
          {deal.story.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
