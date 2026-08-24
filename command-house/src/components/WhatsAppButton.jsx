import { BRAND } from "../data/products";
import WhatsAppIcon from "./WhatsAppIcon";

export function waLink(message) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${BRAND.whatsapp}?text=${text}`;
}

export default function WhatsAppButton({ message = "Hi! I'd like to enquire about your products.", small = false, children }) {
  return (
    <a
      className={small ? "btn-wa-small" : "btn-wa"}
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children || "Enquire on WhatsApp"}
    </a>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      className="wa-float"
      href={waLink("Hi! I'd like to know more about The Command House products.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}
