import { BRAND } from "../data/products";
import WhatsAppButton from "./WhatsAppButton";

export default function BulkOrders({ category }) {
  return (
    <section className="bulk-section">
      <div className="bulk-inner">
        <span className="bulk-eyebrow">Bulk &amp; Institutional Orders Only</span>
        <h2>Equipping a unit, school or institution?</h2>
        <p>
          We supply {category.name} uniforms and accessories in bulk only —
          minimum {BRAND.minOrderQty} units — with coordinated sizing and
          institutional support.
        </p>
        <WhatsAppButton
          variant="orange"
          message={`Hi! I'd like a bulk/institutional quote for ${category.fullName}.`}
        >
          Request Bulk Quote
        </WhatsAppButton>
      </div>
    </section>
  );
}
