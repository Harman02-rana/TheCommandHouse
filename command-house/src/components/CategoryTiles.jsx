import { Link } from "react-router-dom";
import PlaceholderImage from "./PlaceholderImage";
import WhatsAppIcon from "./WhatsAppIcon";
import { waLink } from "./WhatsAppButton";
import { categoryTiles } from "../data/categoryTiles";
import { useReveal } from "../hooks/useReveal";

export default function CategoryTiles() {
  const { ref, visible } = useReveal();
  return (
    <section ref={ref} className={`cat-tiles-section reveal${visible ? " reveal-visible" : ""}`}>
      <div className="cat-tiles-header">
        <span className="cat-tiles-eyebrow">Shop By Category</span>
        <h2>Browse the Full Range</h2>
        <p>Jump straight to what you need — regulation uniforms, activewear, accessories and customised kits.</p>
      </div>

      <div className="cat-tiles-grid">
        {categoryTiles.map((tile) => {
          const image = (
            <>
              <div className="cat-tile-image-wrap">
                <PlaceholderImage
                  src={tile.image}
                  alt={tile.title}
                  icon=""
                  label={tile.image ? undefined : "Photo coming soon"}
                  className="cat-tile-image"
                />
              </div>
              <span className="cat-tile-title">{tile.title}</span>
            </>
          );

          if (tile.whatsapp) {
            return (
              <a
                key={tile.id}
                className="cat-tile"
                href={waLink("Hi, I'm interested in customised/branded apparel for my institution.")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${tile.title} — enquire on WhatsApp`}
              >
                <span className="cat-tile-wa-badge" aria-hidden="true">
                  <WhatsAppIcon size={14} />
                </span>
                {image}
              </a>
            );
          }

          return (
            <Link key={tile.id} className="cat-tile" to={tile.href} aria-label={`Browse ${tile.title}`}>
              {image}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
