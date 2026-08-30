import { Link } from "react-router-dom";
import PlaceholderImage from "./PlaceholderImage";
import ProductGlyph from "./ProductGlyph";
import { HeartIcon } from "./Icon";
import { slugify } from "../data/products";
import { useWishlist } from "../context/WishlistContext";

// Minimal, image-first ecommerce card. The whole image+body surface links
// to the product's PDP (/product/:categoryId/:slug); the WhatsApp enquiry
// itself now happens from that page.
export default function ProductCard({ item, categoryId, categoryName }) {
  const { wishlist, toggle } = useWishlist();
  const wishKey = `${categoryId}/${slugify(item.name)}`;
  const saved = wishlist.has(wishKey);
  const sizeRange =
    item.sizes && item.sizes.length > 1
      ? `${item.sizes[0]}–${item.sizes[item.sizes.length - 1]}`
      : item.sizes?.[0];
  // categoryName is only passed where products from different categories
  // can appear side by side (e.g. the wishlist) — inside a single category
  // page it's redundant with the page header, so it stays out of the label.
  const metaParts = [categoryName, item.group, item.gender && item.gender !== "Unisex" ? item.gender : null].filter(
    Boolean
  );

  return (
    <article className="pcard" id={`item-${slugify(item.name)}`}>
      <Link
        className="pcard-link"
        to={`/product/${categoryId}/${slugify(item.name)}`}
        aria-label={`View ${item.name}`}
      >
        <div className="pcard-image-wrap">
          <PlaceholderImage
            src={item.image}
            alt={item.name}
            glyph={<ProductGlyph group={item.group} size={32} />}
            className="pcard-image"
          />
          <span className="pcard-cta">
            View Details <span aria-hidden="true">&rarr;</span>
          </span>
        </div>

        <div className="pcard-body">
          <span className="pcard-group">{metaParts.join(" · ")}</span>
          <h3 className="pcard-name">{item.name}</h3>
          <div className="pcard-meta-row">
            <span className="pcard-price">Bulk Orders Only</span>
            {sizeRange && <span className="pcard-sizes">Sizes {sizeRange}</span>}
          </div>
        </div>
      </Link>

      <button
        type="button"
        className={`pcard-wishlist ${saved ? "active" : ""}`}
        aria-pressed={saved}
        aria-label={saved ? `Remove ${item.name} from wishlist` : `Add ${item.name} to wishlist`}
        onClick={() => toggle(wishKey)}
      >
        <HeartIcon size={16} filled={saved} />
      </button>
    </article>
  );
}
