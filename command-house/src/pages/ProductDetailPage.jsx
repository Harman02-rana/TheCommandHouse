import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { getItem, BRAND } from "../data/products";
import { getGroupDetails, getGroupCare, getCustomizationNote } from "../data/productDetails";
import { getProductImages } from "../data/productImages";
import { waLink } from "../components/WhatsAppButton";
import PlaceholderImage from "../components/PlaceholderImage";
import ProductGlyph from "../components/ProductGlyph";
import ProductCard from "../components/ProductCard";
import TrustStrip from "../components/TrustStrip";
import { HeartIcon } from "../components/Icon";
import { useWishlist } from "../context/WishlistContext";
import { useSEO, SITE_URL, SITE_NAME } from "../hooks/useSEO";

export default function ProductDetailPage() {
  const { categoryId, slug } = useParams();
  const found = getItem(categoryId, slug);
  const { wishlist, toggle: toggleWishlist } = useWishlist();

  const [selectedSize, setSelectedSize] = useState(found?.item.sizes?.[0] ?? null);
  const [qty, setQty] = useState(BRAND.minOrderQty);
  const [tab, setTab] = useState("details");
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedSize(found?.item.sizes?.[0] ?? null);
    setQty(BRAND.minOrderQty);
    setTab("details");
    setActiveImage(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryId, slug]);

  const images = found ? getProductImages(categoryId, slug) : [];

  // Product structured data from real catalog fields only — no price (bulk
  // pricing isn't public) and no aggregateRating/review (none exist). An
  // Offer without a price would be invalid anyway, so `offers` is omitted
  // entirely rather than filled with a placeholder.
  const jsonLd = useMemo(() => {
    if (!found) return undefined;
    return {
      "@context": "https://schema.org",
      "@type": "Product",
      name: found.item.name,
      description: found.item.desc,
      category: found.category.fullName,
      brand: { "@type": "Brand", name: SITE_NAME },
      url: `${SITE_URL}/product/${categoryId}/${slug}`,
      ...(images.length > 0 && {
        image: images.map((src) => (src.startsWith("http") ? src : `${SITE_URL}${src}`)),
      }),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [found, categoryId, slug, images.length]);

  useSEO({
    title: found ? `${found.item.name} | ${found.category.name} | ${BRAND.name}` : undefined,
    description: found
      ? `${found.item.name} — ${found.item.desc} Bulk & institutional orders only, minimum ${BRAND.minOrderQty} units. Enquire with ${BRAND.name} on WhatsApp.`
      : undefined,
    path: found ? `/product/${categoryId}/${slug}` : undefined,
    jsonLd,
  });

  if (!found) return <Navigate to="/" replace />;

  const { item, category } = found;
  const wishKey = `${categoryId}/${slug}`;
  const saved = wishlist.has(wishKey);
  const customizationNote = getCustomizationNote(item);
  const metaParts = [category.name, item.group, item.gender && item.gender !== "Unisex" ? item.gender : null].filter(
    Boolean
  );

  const related = category.items.filter((i) => i.name !== item.name).slice(0, 4);

  const messageParts = [
    `Hi, I'd like a bulk quote for ${item.name} (${category.name}).`,
    selectedSize ? `Size: ${selectedSize}.` : null,
    `Quantity: ${qty}.`,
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
          <div className="pdp-gallery-col">
            <div className={`pdp-gallery ${images.length > 0 ? "pdp-gallery-zoomable" : ""}`}>
              {images.length > 0 ? (
                <img
                  src={images[activeImage]}
                  alt={item.name}
                  className="pdp-gallery-image ph-image"
                  loading="eager"
                  fetchPriority="high"
                />
              ) : (
                <PlaceholderImage
                  alt={item.name}
                  glyph={<ProductGlyph group={item.group} size={48} />}
                  label="Photo coming soon"
                  className="pdp-gallery-image"
                />
              )}
            </div>

            {images.length > 1 && (
              <div className="pdp-thumbs">
                {images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    className={`pdp-thumb ${i === activeImage ? "active" : ""}`}
                    onClick={() => setActiveImage(i)}
                    aria-label={`Photo ${i + 1}`}
                  >
                    <img src={src} alt={`${item.name} — view ${i + 1}`} loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pdp-info">
            <span className="pdp-group">{metaParts.join(" · ")}</span>
            <h1 className="pdp-name">{item.name}</h1>
            <span className="pdp-price">Bulk Pricing on Request</span>
            <p className="pdp-desc">{item.desc}</p>
            <p className="pdp-moq-note">Bulk &amp; institutional orders only — minimum {BRAND.minOrderQty} units per order.</p>

            {customizationNote && (
              <div className="pdp-option pdp-customization">
                <span className="pdp-option-label">Customization</span>
                <p>{customizationNote}</p>
              </div>
            )}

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
              <span className="pdp-option-label">Quantity (min. {BRAND.minOrderQty})</span>
              <div className="pdp-qty">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(BRAND.minOrderQty, q - 1))}
                  aria-label="Decrease quantity"
                >
                  &minus;
                </button>
                <span>{qty}</span>
                <button type="button" onClick={() => setQty((q) => Math.min(999, q + 1))} aria-label="Increase quantity">
                  +
                </button>
              </div>
            </div>

            <div className="pdp-cta-row">
              <a
                className="btn-wa pdp-cta"
                href={waLink(messageParts.join(" "))}
                target="_blank"
                rel="noopener noreferrer"
              >
                Request Bulk Quote
              </a>
              <button
                type="button"
                className={`pdp-wishlist-btn ${saved ? "active" : ""}`}
                aria-pressed={saved}
                onClick={() => toggleWishlist(wishKey)}
              >
                <HeartIcon size={16} filled={saved} />
                {saved ? "Saved" : "Wishlist"}
              </button>
            </div>

            <ul className="pdp-trust-list">
              <li>Regulation-standard fit and finish</li>
              <li>Trusted by camps, schools and units for bulk orders</li>
              <li>Coordinated size breakdowns and exchanges — just ask on WhatsApp</li>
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
