import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { searchSite } from "../data/products";
import { CategoryGlyph } from "../components/ProductGlyph";

export default function SearchResults() {
  const [params] = useSearchParams();
  const query = params.get("q") || "";
  const [results, setResults] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setResults(searchSite(query));
  }, [query]);

  return (
    <>
      <section className="page-hero">
        <h1>Search Results</h1>
        <p>
          {results.length} result{results.length === 1 ? "" : "s"} for "{query}"
        </p>
      </section>

      <section className="search-results-section">
        {results.length === 0 ? (
          <div className="search-no-results">
            <p>
              We couldn't find anything matching "{query}". Try a different
              term, or browse our categories from the home page.
            </p>
            <Link to="/" className="btn-primary">
              Back to Home
            </Link>
          </div>
        ) : (
          <div className="search-results-grid">
            {results.map((entry) => (
              <Link to={entry.href} className="search-result-card" key={entry.href}>
                <div className="search-result-card-icon">
                  <CategoryGlyph categoryId={entry.categoryId} size={26} />
                </div>
                <div>
                  <span className="search-result-card-cat">
                    {entry.type === "category" ? "Category" : entry.categoryName}
                  </span>
                  <h3>{entry.name}</h3>
                  <p>{entry.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
