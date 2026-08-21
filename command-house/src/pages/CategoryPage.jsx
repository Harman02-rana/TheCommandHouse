import { useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { getCategory, categories } from "../data/products";
import ProductCard from "../components/ProductCard";
import WhatsAppButton from "../components/WhatsAppButton";

export default function CategoryPage() {
  const { id } = useParams();
  const category = getCategory(id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!category) return <Navigate to="/" replace />;

  const otherCategories = categories.filter((c) => c.id !== id);

  return (
    <>
      <section className="category-hero">
        <div className="category-hero-inner">
          <div className="category-hero-icon">{category.icon}</div>
          <h1>{category.fullName}</h1>
          <p>{category.description}</p>
          <WhatsAppButton
            message={`Hi! I'd like to enquire about ${category.fullName}.`}
          >
            Enquire About This Category
          </WhatsAppButton>
        </div>
      </section>

      <section className="products-section">
        <div className="product-grid">
          {category.items.map((item) => (
            <ProductCard
              key={item.name}
              item={item}
              categoryName={category.name}
              icon={category.icon}
            />
          ))}
        </div>
      </section>

      <section className="other-categories">
        <h2>Explore Other Categories</h2>
        <div className="other-grid">
          {otherCategories.map((c) => (
            <Link to={`/category/${c.id}`} className="other-chip" key={c.id}>
              <span>{c.icon}</span> {c.name}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
