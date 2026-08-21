import WhatsAppButton from "./WhatsAppButton";
import { slugify } from "../data/products";

export default function ProductCard({ item, categoryName, icon }) {
  return (
    <div className="product-card" id={`item-${slugify(item.name)}`}>
      <div className="product-thumb">
        <span>{icon}</span>
      </div>
      <div className="product-body">
        <h3>{item.name}</h3>
        <p>{item.desc}</p>
        <WhatsAppButton
          small
          message={`Hi! I'd like to enquire about "${item.name}" (${categoryName}).`}
        >
          Enquire Now
        </WhatsAppButton>
      </div>
    </div>
  );
}
