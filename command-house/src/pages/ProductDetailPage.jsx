import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { getItem } from "../data/products";
import { getGroupDetails, getGroupCare } from "../data/productDetails";
import { waLink } from "../components/WhatsAppButton";
import PlaceholderImage from "../components/PlaceholderImage";
import ProductGlyph from "../components/ProductGlyph";
import ProductCard from "../components/ProductCard";
import TrustStrip from "../components/TrustStrip";

export default function ProductDetailPage() {
  const { categoryId, slug } = useParams();
  const found = getItem(categoryId, slug);

  const [selectedSize, setSelectedSize] = useState(found?.item.sizes?.[0] ?? null);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("details");

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedSize(found?.item.sizes?.[0] ?? null);
    setQty(1);
    setTab("details");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryId, slug]);

  if (!found) return <Navigate to="/" replace />;

  const { item, category } = found;

  const related = category.items.filter((i) => i.name !== item.name).slice(0, 4);

  const messageParts = [
    `Hi, I am interested in ${item.name} (${category.name}).`,
    selectedSize ? `Size: ${selectedSize}.` : null,
    qty > 1 ? `Quantity: ${qty}.` : null,
    "Please share more details.",
  ].filter(Boolean);

  return (
    <>
      <section className="pdp-breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/category/${category.id}`}>{category.name}</Link>
        <span aria-hidden="true">/</span>
        <span className="pdp-breadcrumb-current">{item.name}</span>
      </section>

      <section className="pdp-section">
        <div className="pdp-grid">
          <div className="pdp-gallery">
            <PlaceholderImage
              src={item.image}
              alt={item.name}
              glyph={<ProductGlyph group={item.group} size={48} />}
              className="pdp-gallery-image"
            />
          </div>

          <div className="pdp-info">
            <span className="pdp-group">
              {item.group}
              {item.gender && item.gender !== "Unisex" ? ` · ${item.gender}` : ""}
            </span>
            <h1 className="pdp-name">{item.name}</h1>
            <span className="pdp-price">Enquire for Price</span>
            <p className="pdp-desc">{item.desc}</p>

            {item.sizes && (
              <div className="pdp-option">
                <span className="pdp-option-label">Size</span>
                <div className="pdp-chip-row">
                  {item.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={`cat-chip pdp-size-chip ${selectedSize === s ? "active" : ""}`}
                      aria-pressed={selectedSize === s}
                      onClick={() => setSelectedSize(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="pdp-option">
              <span className="pdp-option-label">Quantity</span>
              <div className="pdp-qty">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                  &minus;
                </button>
                <span>{qty}</span>
                <button type="button" onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="Increase quantity">
                  +
                </button>
              </div>
            </div>

            <a
              className="btn-wa pdp-cta"
              href={waLink(messageParts.join(" "))}
              target="_blank"
              rel="noopener noreferrer"
            >
              Enquire on WhatsApp
            </a>

            <ul className="pdp-trust-list">
              <li>Regulation-standard fit and finish</li>
              <li>Trusted by camps, schools and units for bulk orders</li>
              <li>Sizing help and exchanges — just ask on WhatsApp</li>
            </ul>
          </div>
        </div>

        <div className="pdp-tabs">
          <div className="pdp-tab-buttons">
            <button
              type="button"
              className={`pdp-tab-btn ${tab === "details" ? "active" : ""}`}
              onClick={() => setTab("details")}
            >
              Product Details
            </button>
            <button
              type="button"
              className={`pdp-tab-btn ${tab === "care" ? "active" : ""}`}
              onClick={() => setTab("care")}
            >
              Care Instructions
            </button>
          </div>

          <ul className="pdp-tab-list">
            {(tab === "details" ? getGroupDetails(item) : getGroupCare(item)).map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </section>

      {related.length > 0 && (
        <section className="pdp-related-section">
          <div className="pdp-related-head">
            <h2>You May Also Like</h2>
            <p>More from {category.name}.</p>
          </div>
          <div className="pgrid">
            {related.map((i) => (
              <ProductCard key={i.name} item={i} categoryId={category.id} />
            ))}
          </div>
        </section>
      )}

      <TrustStrip />
    </>
  );
}
