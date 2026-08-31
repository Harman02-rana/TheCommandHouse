import { useEffect } from "react";
import { Link } from "react-router-dom";
import { getItem, BRAND } from "../data/products";
import { useWishlist } from "../context/WishlistContext";
import ProductCard from "../components/ProductCard";
import { useSEO } from "../hooks/useSEO";

export default function Wishlist() {
  const { wishlist } = useWishlist();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Personal, per-visitor state with no unique public content — kept out of
  // the index (also excluded from sitemap.xml and robots.txt).
  useSEO({
    title: `My Wishlist | ${BRAND.name}`,
    description: `Products you've saved from ${BRAND.name}.`,
    path: "/wishlist",
    noindex: true,
  });

  const items = [...wishlist]
    .map((key) => {
      const [categoryId, slug] = key.split("/");
      const found = getItem(categoryId, slug);
      return found ? { ...found, categoryId } : null;
    })
    .filter(Boolean);
  // Wishlist can mix items from different categories, so unlike a single
  // category page (where the header already says which category you're in)
  // each card needs its own category label — see ProductCard's categoryName.

  return (
    <>
      <section className="cat-header">
        <span className="cat-header-eyebrow">Saved</span>
        <h1 className="cat-header-title">Your Wishlist</h1>
        <span className="cat-header-count">
          {items.length} {items.length === 1 ? "Product" : "Products"}
        </span>
      </section>

      <section className="cat-products-section">
        {items.length > 0 ? (
          <div className="pgrid">
            {items.map(({ item, category, categoryId }) => (
              <ProductCard
                key={`${categoryId}/${item.name}`}
                item={item}
                categoryId={categoryId}
                categoryName={category.name}
              />
            ))}
          </div>
        ) : (
          <div className="cat-empty">
            <p>Nothing saved yet — tap the heart on any product to add it here.</p>
            <Link to="/" className="cat-filter-reset">
              Browse Products
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
