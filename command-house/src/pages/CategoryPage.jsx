import { useEffect, useMemo, useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import { getCategory, getCategoryFacets, BRAND } from "../data/products";
import ProductCard from "../components/ProductCard";
import CategoryToolbar from "../components/CategoryToolbar";
import CategorySidebar from "../components/CategorySidebar";
import CompleteKit from "../components/CompleteKit";
import BulkOrders from "../components/BulkOrders";
import TrustStrip from "../components/TrustStrip";
import { useSEO } from "../hooks/useSEO";

const emptyFilters = () => ({ group: new Set(), gender: new Set(), size: new Set() });

export default function CategoryPage() {
  const { id } = useParams();
  const category = getCategory(id);
  const [filters, setFilters] = useState(emptyFilters);
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    window.scrollTo(0, 0);
    setFilters(emptyFilters());
    setSort("featured");
  }, [id]);

  const facets = useMemo(
    () => (category ? getCategoryFacets(category) : { groups: [], genders: [], sizes: [] }),
    [category]
  );

  const visibleItems = useMemo(() => {
    if (!category) return [];
    let items = category.items.filter((item) => {
      if (filters.group.size && !filters.group.has(item.group)) return false;
      if (filters.gender.size && !filters.gender.has(item.gender)) return false;
      if (filters.size.size && !(item.sizes || []).some((s) => filters.size.has(s))) return false;
      return true;
    });
    if (sort === "name-asc") items = [...items].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "name-desc") items = [...items].sort((a, b) => b.name.localeCompare(a.name));
    return items;
  }, [category, filters, sort]);

  useSEO({
    title: category ? `${category.fullName} | ${BRAND.name}` : undefined,
    description: category?.description,
    path: category ? `/category/${category.id}` : undefined,
  });

  if (!category) return <Navigate to="/" replace />;

  const toggleFilter = (facet, value) => {
    setFilters((prev) => {
      const nextSet = new Set(prev[facet]);
      if (nextSet.has(value)) nextSet.delete(value);
      else nextSet.add(value);
      return { ...prev, [facet]: nextSet };
    });
  };

  const resetFilters = () => setFilters(emptyFilters());
  const activeFilterCount = filters.group.size + filters.gender.size + filters.size.size;

  // The top pill row is a single-select "type" quick-filter (like a
  // storefront's ALL/category tab row), distinct from the sidebar's
  // multi-select checkboxes — clicking a pill replaces the group filter
  // outright rather than toggling into a multi-select set.
  const setGroupOnly = (group) => {
    setFilters((prev) => ({ ...prev, group: group ? new Set([group]) : new Set() }));
  };
  const showGroupPills = facets.groups.length > 1;

  return (
    <>
      <section className="cat-header">
        <span className="cat-header-eyebrow">{category.name}</span>
        <h1 className="cat-header-title">{category.fullName}</h1>
        <p className="cat-header-desc">{category.description}</p>
        <span className="cat-header-count">{category.items.length} Products</span>
      </section>

      <section className="cat-products-section" id="products">
        {showGroupPills && (
          <div className="cat-pill-row">
            <button
              type="button"
              className={`cat-pill ${filters.group.size === 0 ? "active" : ""}`}
              onClick={() => setGroupOnly(null)}
            >
              All
            </button>
            {facets.groups.map((g) => (
              <button
                key={g}
                type="button"
                className={`cat-pill ${filters.group.size === 1 && filters.group.has(g) ? "active" : ""}`}
                onClick={() => setGroupOnly(g)}
              >
                {g}
              </button>
            ))}
          </div>
        )}

        <div className="cat-layout">
          <CategorySidebar
            facets={facets}
            filters={filters}
            onToggleFilter={toggleFilter}
            onResetFilters={resetFilters}
            activeFilterCount={activeFilterCount}
          />

          <div className="cat-main">
            <CategoryToolbar
              facets={facets}
              filters={filters}
              onToggleFilter={toggleFilter}
              onResetFilters={resetFilters}
              activeFilterCount={activeFilterCount}
              sort={sort}
              onSortChange={setSort}
              resultCount={visibleItems.length}
              totalCount={category.items.length}
            />

            {visibleItems.length > 0 ? (
              <div className="pgrid">
                {visibleItems.map((item) => (
                  <ProductCard key={item.name} item={item} categoryId={category.id} />
                ))}
              </div>
            ) : (
              <div className="cat-empty">
                <p>No products match these filters.</p>
                <button type="button" className="cat-filter-reset" onClick={resetFilters}>
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {category.kitPicks && <CompleteKit category={category} />}
      <BulkOrders category={category} />
      <TrustStrip />
    </>
  );
}
