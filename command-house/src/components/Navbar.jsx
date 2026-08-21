import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { categories, BRAND } from "../data/products";
import SearchBar from "./SearchBar";
import { useAuth } from "../context/AuthContext";

function AuthLinks({ onNavigate }) {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  if (loading) return null;

  if (user) {
    return (
      <div className="navbar-auth-user">
        <span className="navbar-auth-hello">Hi, {user.fullName || user.email}</span>
        <button
          type="button"
          className="navbar-auth-logout"
          onClick={async () => {
            await logout();
            onNavigate?.();
            navigate("/");
          }}
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <>
      <NavLink to="/login" onClick={onNavigate}>
        Login
      </NavLink>
      <NavLink to="/signup" className="navbar-signup" onClick={onNavigate}>
        Sign Up
      </NavLink>
    </>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-top">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">🏠</span>
          <span className="brand-name">{BRAND.name}</span>
        </Link>

        <div className="navbar-search navbar-search-desktop">
          <SearchBar />
        </div>

        <div className="navbar-auth navbar-auth-desktop">
          <AuthLinks />
        </div>

        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <nav className={`nav-links ${open ? "open" : ""}`}>
        <NavLink to="/" end onClick={() => setOpen(false)}>
          Home
        </NavLink>
        {categories.map((c) => (
          <NavLink
            key={c.id}
            to={`/category/${c.id}`}
            onClick={() => setOpen(false)}
          >
            {c.name}
          </NavLink>
        ))}

        <div className="navbar-search navbar-search-mobile">
          <SearchBar onNavigate={() => setOpen(false)} />
        </div>
        <div className="navbar-auth navbar-auth-mobile">
          <AuthLinks onNavigate={() => setOpen(false)} />
        </div>
      </nav>
    </header>
  );
}
