import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { categories, BRAND } from "../data/products";
import { HeartIcon } from "./Icon";
import SearchBar from "./SearchBar";
import { useWishlist } from "../context/WishlistContext";

// Suggested subcategory labels for the header dropdowns.
// UI-only — not tied to a data model yet, so each still routes to its category page.
const SUBCATEGORIES = {
  ncc: ["NCC Uniforms", "NCC Accessories", "NCC Customised Items"],
  formals: ["Formal Shirts", "Formal Trousers", "Blazers", "Formal Accessories"],
  "sports-kit": ["Tracksuits", "Sports T-Shirts", "Shorts", "Sports Accessories"],
};

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const { wishlist } = useWishlist();

  const closeMobile = () => {
    setMobileOpen(false);
    setExpanded(null);
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand" onClick={closeMobile}>
          <img src="/CH.jpeg" alt="The Command House" className="brand-mark" />
          <span className="brand-name">{BRAND.name}</span>
        </Link>

        <div className="nav-right">
          <nav className="nav-primary" aria-label="Primary">
            {categories.map((c) => (
              <div className="nav-item" key={c.id}>
                <NavLink to={`/category/${c.id}`} className="nav-link">
                  {c.name}
                  <span className="nav-chevron" aria-hidden="true">&#9662;</span>
                </NavLink>
                <div className="nav-dropdown">
                  {(SUBCATEGORIES[c.id] || []).map((sub) => (
                    <Link key={sub} to={`/category/${c.id}`} className="nav-dropdown-link">
                      {sub}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>

          <div className="nav-search-desktop">
            <SearchBar onNavigate={closeMobile} />
          </div>

          <Link to="/wishlist" className={`nav-wishlist ${wishlist.size ? "active" : ""}`} aria-label={`Wishlist${wishlist.size ? `, ${wishlist.size} saved` : ""}`} onClick={closeMobile}>
            <HeartIcon size={19} filled={wishlist.size > 0} />
            {wishlist.size > 0 && <span className="nav-wishlist-count">{wishlist.size}</span>}
          </Link>

          <button
            type="button"
            className="nav-toggle"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <nav className={`nav-mobile ${mobileOpen ? "open" : ""}`} aria-label="Mobile">
        <div className="nav-mobile-search">
          <SearchBar onNavigate={closeMobile} />
        </div>

        {categories.map((c) => (
          <div className="nav-mobile-item" key={c.id}>
            <div className="nav-mobile-row">
              <Link to={`/category/${c.id}`} className="nav-mobile-link" onClick={closeMobile}>
                {c.name}
              </Link>
              <button
                type="button"
                className={`nav-mobile-expand ${expanded === c.id ? "open" : ""}`}
                aria-label={`Toggle ${c.name} subcategories`}
                onClick={() => setExpanded((cur) => (cur === c.id ? null : c.id))}
              >
                &#9662;
              </button>
            </div>
            <div className={`nav-mobile-sub ${expanded === c.id ? "open" : ""}`}>
              {(SUBCATEGORIES[c.id] || []).map((sub) => (
                <Link key={sub} to={`/category/${c.id}`} className="nav-mobile-sub-link" onClick={closeMobile}>
                  {sub}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </header>
  );
}
