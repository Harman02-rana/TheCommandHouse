// Shared image slot: renders a real photo when `src` is provided, otherwise a
// branded placeholder block so layouts stay correct before real photography is added.
export default function PlaceholderImage({ src, alt = "", icon = "🏠", label, className = "" }) {
  if (src) {
    return <img src={src} alt={alt} className={`ph-image ${className}`} loading="lazy" />;
  }

  return (
    <div className={`ph-placeholder ${className}`} role="img" aria-label={alt}>
      <span className="ph-placeholder-icon">{icon}</span>
      {label && <span className="ph-placeholder-label">{label}</span>}
    </div>
  );
}
