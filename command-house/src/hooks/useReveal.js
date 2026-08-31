import { useEffect, useRef, useState } from "react";

// Fades/slides a section in the first time it scrolls into view. Under
// prefers-reduced-motion the section just starts visible and the observer
// is skipped entirely — belt-and-suspenders with the CSS-level override in
// index.css, which also neutralizes the transition duration.
export function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return { ref, visible };
}
