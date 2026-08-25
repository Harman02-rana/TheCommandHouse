import { useState } from "react";

// Persistent desktop filter sidebar (hidden below 900px via CSS — mobile
// keeps using CategoryToolbar's Filter button + sheet instead). Reuses the
// same lifted filter state as CategoryToolbar, so toggling a checkbox here
// and the equivalent chip in the mobile sheet stay in sync automatically.
// "Group" isn't offered here since the top pill row on CategoryPage already
// covers it as a single-select quick filter.
const SECTIONS = [
  { key: "gender", label: "Gender", facetKey: "genders" },
  { key: "size", label: "Size", facetKey: "sizes" },
];

export default function CategorySidebar({ facets, filters, onToggleFilter, onResetFilters, activeFilterCount }) {
  const [open, setOpen] = useState({ gender: true, size: true });

  const sections = SECTIONS.filter((s) =>
    s.key === "gender" ? facets.genders.length > 1 : facets[s.facetKey]?.length > 0
  );
  if (!sections.length) return null;

  return (
    <aside className="cat-sidebar">
      <div className="cat-sidebar-head">
        <span>Filters</span>
        {activeFilterCount > 0 && (
          <button type="button" className="cat-sidebar-clear" onClick={onResetFilters}>
            Clear ({activeFilterCount})
          </button>
        )}
      </div>

      {sections.map((s) => (
        <div className="cat-sidebar-section" key={s.key}>
          <button
            type="button"
            className="cat-sidebar-section-head"
            aria-expanded={!!open[s.key]}
            onClick={() => setOpen((o) => ({ ...o, [s.key]: !o[s.key] }))}
          >
            {s.label}
            <span className="cat-sidebar-toggle" aria-hidden="true">
              {open[s.key] ? "−" : "+"}
            </span>
          </button>

          {open[s.key] && (
            <div className="cat-sidebar-options">
              {facets[s.facetKey].map((value) => (
                <label className="cat-sidebar-option" key={value}>
                  <input
                    type="checkbox"
                    checked={filters[s.key].has(value)}
                    onChange={() => onToggleFilter(s.key, value)}
                  />
                  <span>{value}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      ))}
    </aside>
  );
}
