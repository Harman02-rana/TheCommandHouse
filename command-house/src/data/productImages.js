// Auto-discovers product photos from src/assets/products/<categoryId>/<slug>/*
// — Vite's import.meta.glob resolves every matching file at build/dev time,
// so dropping photos into a product's folder makes them show up with no
// code changes. Sorted by filename (numeric-aware), so prefix files like
// "1-front.jpg", "2-back.jpg" to control gallery order; unordered names
// still work, just in whatever order the filesystem/sort gives them.
const modules = import.meta.glob(
  "/src/assets/products/*/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, import: "default" }
);

const galleries = {};
for (const path in modules) {
  const match = path.match(/\/products\/([^/]+)\/([^/]+)\/([^/]+)$/);
  if (!match) continue;
  const [, categoryId, slug, filename] = match;
  const key = `${categoryId}/${slug}`;
  (galleries[key] ||= []).push({ filename, url: modules[path] });
}
for (const key in galleries) {
  galleries[key].sort((a, b) => a.filename.localeCompare(b.filename, undefined, { numeric: true }));
}

export function getProductImages(categoryId, slug) {
  return (galleries[`${categoryId}/${slug}`] || []).map((f) => f.url);
}

export function getProductCover(categoryId, slug) {
  return getProductImages(categoryId, slug)[0] || null;
}
