import WhatsAppButton from "./WhatsAppButton";
import PlaceholderImage from "./PlaceholderImage";
import { slugify } from "../data/products";

export default function ProductCard({ item, categoryName, icon }) {
  return (
    <div className="product-card" id={`item-${slugify(item.name)}`}>
      <PlaceholderImage
        src={item.image}
        alt={item.name}
        icon={icon}
        className="product-thumb"
      />
      <div className="product-body">
        <h3>{item.name}</h3>
        <p>{item.desc}</p>
        {item.sizes && (
          <div className="showcase-card-sizes">
            {item.sizes.map((s) => (
              <span key={s} className="size-chip">
                {s}
              </span>
            ))}
          </div>
        )}
        <WhatsAppButton
          small
          message={`Hi, I am interested in ${item.name} (${categoryName}). Please share more details.`}
        >
          Enquire Now
        </WhatsAppButton>
      </div>
    </div>
  );
}
