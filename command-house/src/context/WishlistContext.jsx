import { createContext, useContext, useEffect, useState } from "react";

const WishlistContext = createContext(null);
const STORAGE_KEY = "ch-wishlist";

// Wishlist entries are keyed "categoryId/slug" — the same shape as the PDP
// route (/product/:categoryId/:slug) — so a stored key can be resolved
// straight back to an item via getItem() with no separate id scheme.
function readStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(readStored);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...wishlist]));
    } catch {
      /* localStorage unavailable (private mode etc.) — wishlist just won't persist */
    }
  }, [wishlist]);

  const toggle = (key) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggle }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within a WishlistProvider");
  return ctx;
}
