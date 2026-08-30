import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { searchSite } from "../data/products";
import { CategoryGlyph } from "./ProductGlyph";
import { SearchIcon } from "./Icon";

export default function SearchBar({ onNavigate }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const boxRef = useRef(null);
  const navigate = useNavigate();

  const results = searchSite(query).slice(0, 8);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const goToResult = (entry) => {
    setQuery("");
    setOpen(false);
    setActiveIndex(-1);
    onNavigate?.();
    const [path, hash] = entry.href.split("#");
    navigate(path);
    if (hash) {
      // wait for the category page to mount before scrolling to the item
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          el.classList.add("search-highlight");
          setTimeout(() => el.classList.remove("search-highlight"), 2000);
        }
      }, 150);
    }
  };

  const submitSearch = () => {
    if (!query.trim()) return;
    setOpen(false);
    onNavigate?.();
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0 && results[activeIndex]) {
        goToResult(results[activeIndex]);
      } else {
        submitSearch();
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div className="search-box" ref={boxRef}>
      <span className="search-icon">
        <SearchIcon size={14} />
      </span>
      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
          setActiveIndex(-1);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={handleKeyDown}
        aria-label="Search products"
      />
      {open && query.trim() && (
        <div className="search-dropdown">
          {results.length === 0 ? (
            <div className="search-empty">No matches for "{query}"</div>
          ) : (
            <>
              {results.map((entry, i) => (
                <button
                  type="button"
                  key={entry.href}
                  className={`search-result ${i === activeIndex ? "active" : ""}`}
                  onMouseEnter={() => setActiveIndex(i)}
                  onClick={() => goToResult(entry)}
                >
                  <span className="search-result-icon">
                    <CategoryGlyph categoryId={entry.categoryId} size={18} />
                  </span>
                  <span className="search-result-text">
                    <strong>{entry.name}</strong>
                    <span className="search-result-cat">
                      {entry.type === "category" ? "Category" : entry.categoryName}
                    </span>
                  </span>
                </button>
              ))}
              <button type="button" className="search-see-all" onClick={submitSearch}>
                See all results for "{query}" &rarr;
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
