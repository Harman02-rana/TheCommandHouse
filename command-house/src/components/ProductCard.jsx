import { useState } from "react";
import { waLink } from "./WhatsAppButton";
import PlaceholderImage from "./PlaceholderImage";
import ProductGlyph from "./ProductGlyph";
import { slugify } from "../data/products";

// Minimal, image-first ecommerce card. The whole image+body surface is a
// WhatsApp enquiry link today — swap that <a> for a <Link to={`/product/...`}>
// once real product-detail pages exist; the rest of the card (image slot,
// wishlist toggle, meta layout) is already structured for that.
export default function ProductCard({ item, categoryName }) {
  const [saved, setSaved] = useState(false);
  const sizeRange =
    item.sizes && item.sizes.length > 1
      ? `${item.sizes[0]}–${item.sizes[item.sizes.length - 1]}`
      : item.sizes?.[0];

  return (
    <article className="pcard" id={`item-${slugify(item.name)}`}>
      <a
        className="pcard-link"
        href={waLink(`Hi, I am interested in ${item.name} (${categoryName}). Please share more details.`)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Enquire about ${item.name}`}
      >
        <div className="pcard-image-wrap">
          <PlaceholderImage
            src={item.image}
            alt={item.name}
            glyph={<ProductGlyph group={item.group} size={32} />}
            className="pcard-image"
          />
          <span className="pcard-cta">
            Enquire Now <span aria-hidden="true">&rarr;</span>
          </span>
        </div>

        <div className="pcard-body">
          <span className="pcard-group">
            {item.group}
            {item.gender && item.gender !== "Unisex" ? ` · ${item.gender}` : ""}
          </span>
          <h3 className="pcard-name">{item.name}</h3>
          <div className="pcard-meta-row">
            <span className="pcard-price">Enquire for Price</span>
            {sizeRange && <span className="pcard-sizes">Sizes {sizeRange}</span>}
          </div>
        </div>
      </a>

      <button
        type="button"
        className={`pcard-wishlist ${saved ? "active" : ""}`}
        aria-pressed={saved}
        aria-label={saved ? `Remove ${item.name} from wishlist` : `Add ${item.name} to wishlist`}
        onClick={() => setSaved((s) => !s)}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20.5s-7.5-4.6-10-9.3C.6 8 2 4.5 5.3 3.7c2-.5 4 .3 5.2 2 .3.4.9.4 1.2 0 1.2-1.7 3.2-2.5 5.2-2 3.3.8 4.7 4.3 3.3 7.5-2.5 4.7-10 9.3-10 9.3z" />
        </svg>
      </button>
    </article>
  );
}
