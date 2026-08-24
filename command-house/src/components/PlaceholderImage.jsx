// Shared image slot: renders a real photo when `src` is provided, otherwise a
// branded placeholder block so layouts stay correct before real photography is added.
// `glyph` takes a line-icon React node (e.g. ProductGlyph) in place of the
// emoji-based `icon` prop, for placeholders that need to stay emoji-free.
export default function PlaceholderImage({ src, alt = "", icon = "🏠", glyph, label, className = "" }) {
  if (src) {
    return <img src={src} alt={alt} className={`ph-image ${className}`} loading="lazy" />;
  }

  return (
    <div className={`ph-placeholder ${className}`} role="img" aria-label={alt}>
      <span className="ph-placeholder-icon">{glyph || icon}</span>
      {label && <span className="ph-placeholder-label">{label}</span>}
    </div>
  );
}
