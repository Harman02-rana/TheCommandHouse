import { useEffect, useRef, useState } from "react";

const SORT_OPTIONS = [
  { id: "featured", label: "Featured" },
  { id: "name-asc", label: "Name: A to Z" },
  { id: "name-desc", label: "Name: Z to A" },
];

// Same panel markup renders as a desktop dropdown or a mobile bottom sheet —
// only the CSS position changes at the 720px breakpoint (see index.css).
export default function CategoryToolbar({
  facets,
  filters,
  onToggleFilter,
  onResetFilters,
  activeFilterCount,
  sort,
  onSortChange,
  resultCount,
  totalCount,
}) {
  const [openPanel, setOpenPanel] = useState(null);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!openPanel) return;
    const onKey = (e) => e.key === "Escape" && setOpenPanel(null);
    const onClick = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpenPanel(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [openPanel]);

  const sortLabel = SORT_OPTIONS.find((o) => o.id === sort)?.label || "Featured";
  const showGroups = facets.groups.length > 1;
  const showGenders = facets.genders.length > 1;
  const showSizes = facets.sizes.length > 0;
  const hasFilters = showGroups || showGenders || showSizes;

  return (
    <div className="cat-toolbar" ref={rootRef}>
      <div className="cat-toolbar-row">
        {hasFilters && (
          <button
            type="button"
            className={`cat-toolbar-btn cat-toolbar-btn-filter ${openPanel === "filter" ? "open" : ""}`}
            aria-expanded={openPanel === "filter"}
            onClick={() => setOpenPanel((p) => (p === "filter" ? null : "filter"))}
          >
            Filter
            {activeFilterCount > 0 && <span className="cat-toolbar-count">{activeFilterCount}</span>}
          </button>
        )}

        <div className="cat-toolbar-result" aria-live="polite">
          {resultCount === totalCount ? `${totalCount} Products` : `${resultCount} of ${totalCount} Products`}
        </div>

        <button
          type="button"
          className={`cat-sort-trigger ${openPanel === "sort" ? "open" : ""}`}
          aria-expanded={openPanel === "sort"}
          onClick={() => setOpenPanel((p) => (p === "sort" ? null : "sort"))}
        >
          Sort: <span className="cat-toolbar-sort-value">{sortLabel}</span>
          <svg className="cat-sort-chevron" width="11" height="7" viewBox="0 0 11 7" fill="none" aria-hidden="true">
            <path d="M1 1l4.5 4.5L10 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {openPanel === "filter" && (
        <>
          <div className="cat-sheet-overlay" onClick={() => setOpenPanel(null)} />
          <div className="cat-filter-panel" role="dialog" aria-label="Filter products">
            <div className="cat-filter-panel-head">
              <strong>Filter</strong>
              <button type="button" className="cat-filter-close" onClick={() => setOpenPanel(null)} aria-label="Close filters">
                &times;
              </button>
            </div>

            {showGroups && (
              <div className="cat-filter-group">
                <span className="cat-filter-label">Category</span>
                <div className="cat-chip-row">
                  {facets.groups.map((g) => (
                    <button
                      key={g}
                      type="button"
                      className={`cat-chip ${filters.group.has(g) ? "active" : ""}`}
                      aria-pressed={filters.group.has(g)}
                      onClick={() => onToggleFilter("group", g)}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {showGenders && (
              <div className="cat-filter-group">
                <span className="cat-filter-label">Gender</span>
                <div className="cat-chip-row">
                  {facets.genders.map((g) => (
                    <button
                      key={g}
                      type="button"
                      className={`cat-chip ${filters.gender.has(g) ? "active" : ""}`}
                      aria-pressed={filters.gender.has(g)}
                      onClick={() => onToggleFilter("gender", g)}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {showSizes && (
              <div className="cat-filter-group">
                <span className="cat-filter-label">Size</span>
                <div className="cat-chip-row">
                  {facets.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={`cat-chip cat-chip-size ${filters.size.has(s) ? "active" : ""}`}
                      aria-pressed={filters.size.has(s)}
                      onClick={() => onToggleFilter("size", s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="cat-filter-actions">
              <button type="button" className="cat-filter-reset" onClick={onResetFilters}>
                Reset
              </button>
              <button type="button" className="cat-filter-apply" onClick={() => setOpenPanel(null)}>
                Apply Filters
              </button>
            </div>
          </div>
        </>
      )}

      {openPanel === "sort" && (
        <>
          <div className="cat-sheet-overlay" onClick={() => setOpenPanel(null)} />
          <div className="cat-sort-panel" role="dialog" aria-label="Sort products">
            {SORT_OPTIONS.map((o) => (
              <button
                key={o.id}
                type="button"
                className={`cat-sort-option ${sort === o.id ? "active" : ""}`}
                onClick={() => {
                  onSortChange(o.id);
                  setOpenPanel(null);
                }}
              >
                {o.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
