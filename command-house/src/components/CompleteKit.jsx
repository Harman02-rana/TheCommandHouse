import ProductGlyph from "./ProductGlyph";
import PlaceholderImage from "./PlaceholderImage";
import { slugify } from "../data/products";

// Renders only when the category defines `kitPicks` (currently NCC only) —
// a hand-picked cross-section of items grounded in real catalog data, not a
// separately maintained bundle.
export default function CompleteKit({ category }) {
  const picks = category.kitPicks
    .map((name) => category.items.find((i) => i.name === name))
    .filter(Boolean);

  if (!picks.length) return null;

  const scrollToGrid = (e) => {
    e.preventDefault();
    document.querySelector(".cat-products-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="kit-section">
      <div className="kit-head">
        <h2>Complete Your {category.name} Kit</h2>
        <p>Everything you need for your {category.name} requirements.</p>
      </div>

      <div className="kit-row">
        {picks.map((item) => (
          <a key={item.name} href={`#item-${slugify(item.name)}`} className="kit-item">
            <PlaceholderImage
              src={item.image}
              alt={item.name}
              glyph={<ProductGlyph group={item.group} size={22} />}
              className="kit-item-image"
            />
            <span>{item.name}</span>
          </a>
        ))}
      </div>

      <a href="#products" className="kit-cta" onClick={scrollToGrid}>
        View Complete Kit <span aria-hidden="true">&rarr;</span>
      </a>
    </section>
  );
}
