import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { carouselProducts } from "../data/productsCarousel";
import { categories } from "../data/products";
import PlaceholderImage from "./PlaceholderImage";
import WhatsAppIcon from "./WhatsAppIcon";
import { waLink } from "./WhatsAppButton";
import { useReveal } from "../hooks/useReveal";

const AUTOPLAY_MS = 3000;
const DESKTOP_VISIBLE = 4;
// Enough clones at each end to cover the widest view (desktop) so the loop
// never runs out of buffer before the boundary-reset kicks in.
const CLONE_COUNT = Math.min(DESKTOP_VISIBLE, carouselProducts.length);
const REAL_COUNT = carouselProducts.length;
const CAN_LOOP = REAL_COUNT > CLONE_COUNT;
const DRAG_COMMIT_RATIO = 0.18;

function buildSlides() {
  if (!CAN_LOOP) return carouselProducts.map((p, i) => ({ ...p, key: `real-${i}` }));
  return [
    ...carouselProducts.slice(-CLONE_COUNT).map((p, i) => ({ ...p, key: `head-${i}` })),
    ...carouselProducts.map((p, i) => ({ ...p, key: `real-${i}` })),
    ...carouselProducts.slice(0, CLONE_COUNT).map((p, i) => ({ ...p, key: `tail-${i}` })),
  ];
}

const slides = buildSlides();

export default function ProductsCarousel() {
  const { ref, visible } = useReveal();
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, moved: false, pointerId: null });

  const [trackIndex, setTrackIndex] = useState(CAN_LOOP ? CLONE_COUNT : 0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [instant, setInstant] = useState(false);
  const [cardStep, setCardStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  // Bumped by any manual navigation (arrow/dot/swipe) — included in the
  // autoplay effect's deps below so a manual move restarts the 3s countdown
  // from zero instead of firing early on whatever was left of the old one.
  const [resetToken, setResetToken] = useState(0);
  const restartAutoplay = () => setResetToken((t) => t + 1);

  const reducedMotion = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  // Measures actual rendered card width + gap directly from the DOM, so the
  // slide distance always matches the real layout at any breakpoint without
  // duplicating the CSS gap/width values here.
  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = track.querySelectorAll(".op-card");
    if (cards.length < 2) {
      setCardStep(cards[0]?.offsetWidth || 0);
      return;
    }
    setCardStep(cards[1].offsetLeft - cards[0].offsetLeft);
  }, []);

  // Layout effect (not a regular effect) so the very first paint already
  // has the correct offset — otherwise cardStep starts at 0 and every clone
  // briefly stacks at x=0 before snapping into place.
  useLayoutEffect(() => {
    measure();
    const viewport = viewportRef.current;
    if (!viewport || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(viewport);
    return () => ro.disconnect();
  }, [measure]);

  const next = useCallback(() => setTrackIndex((i) => i + 1), []);
  const prev = useCallback(() => setTrackIndex((i) => i - 1), []);

  const goToReal = (realIndex) => setTrackIndex((CAN_LOOP ? CLONE_COUNT : 0) + realIndex);

  // User-facing actions (arrow/dot clicks) go through these instead of
  // next()/prev()/goToReal() directly, so every manual move also restarts
  // the autoplay countdown — requirement: click an arrow, then 3s of
  // silence, not "whatever was left of the previous cycle".
  const handlePrevClick = () => {
    prev();
    restartAutoplay();
  };
  const handleNextClick = () => {
    next();
    restartAutoplay();
  };
  const handleDotClick = (realIndex) => {
    goToReal(realIndex);
    restartAutoplay();
  };

  // Autoplay — a single interval, torn down and recreated only when pause
  // state, reduced-motion, or a manual nav (resetToken) changes; never on
  // every render, and always cleaned up (effect cleanup covers both re-run
  // and unmount). Skipped entirely under prefers-reduced-motion, not just
  // slowed down, since continuous auto-advance is itself the motion.
  useEffect(() => {
    if (reducedMotion || isPaused || !CAN_LOOP) return undefined;
    const id = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [isPaused, next, reducedMotion, resetToken]);

  // Invisible loop reset: once a transition into the cloned buffer finishes,
  // jump (no transition) back to the equivalent real position. The clone
  // content is identical at that position, so the jump is imperceptible.
  const handleTransitionEnd = (e) => {
    if (e.target !== trackRef.current || e.propertyName !== "transform") return;
    if (!CAN_LOOP) return;
    if (trackIndex >= CLONE_COUNT + REAL_COUNT) {
      setInstant(true);
      setTrackIndex((i) => i - REAL_COUNT);
    } else if (trackIndex < CLONE_COUNT) {
      setInstant(true);
      setTrackIndex((i) => i + REAL_COUNT);
    }
  };

  useEffect(() => {
    if (!instant) return;
    const raf1 = requestAnimationFrame(() => {
      const raf2 = requestAnimationFrame(() => setInstant(false));
      return () => cancelAnimationFrame(raf2);
    });
    return () => cancelAnimationFrame(raf1);
  }, [instant]);

  // Drag/swipe — works for both mouse and touch via the Pointer Events API.
  // `dragRef` only holds values event handlers need internally (start
  // position, whether a click should be suppressed); `isDragging` is real
  // state since it affects what's rendered (cursor class, transition).
  const onPointerDown = (e) => {
    dragRef.current = { active: true, startX: e.clientX, moved: false, pointerId: e.pointerId };
  };

  const onPointerMove = (e) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    const delta = e.clientX - drag.startX;
    if (!drag.moved && Math.abs(delta) > 5) {
      drag.moved = true;
      trackRef.current?.setPointerCapture(drag.pointerId);
      setIsDragging(true);
    }
    if (drag.moved) setDragOffset(delta);
  };

  const endDrag = (e) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    if (drag.moved) {
      try {
        trackRef.current?.releasePointerCapture(e.pointerId);
      } catch {
        /* pointer already released */
      }
      const threshold = cardStep * DRAG_COMMIT_RATIO;
      if (dragOffset <= -threshold) {
        next();
        restartAutoplay();
      } else if (dragOffset >= threshold) {
        prev();
        restartAutoplay();
      }
      setDragOffset(0);
      setIsDragging(false);
    }
    drag.active = false;
  };

  const onCardClickCapture = (e) => {
    if (dragRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragRef.current.moved = false;
    }
  };

  const activeDot = ((trackIndex - (CAN_LOOP ? CLONE_COUNT : 0)) % REAL_COUNT + REAL_COUNT) % REAL_COUNT;

  const transform = `translateX(calc(${-trackIndex * cardStep}px + ${dragOffset}px))`;

  return (
    <section ref={ref} className={`op-section reveal${visible ? " reveal-visible" : ""}`} id="products">
      <div className="op-header">
        <span className="op-eyebrow">The Command House Collection</span>
        <h2>Explore Our Products</h2>
        <p className="op-sub">Discover uniforms, activewear and essentials built for every cadet.</p>

        <div className="op-cat-links">
          {categories.map((c) => (
            <Link key={c.id} to={`/category/${c.id}`} className="op-cat-link">
              Explore {c.name} <span aria-hidden="true">&rarr;</span>
            </Link>
          ))}
        </div>
      </div>

      <div
        className="op-slider"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <button type="button" className="op-arrow op-arrow-prev" onClick={handlePrevClick} aria-label="Previous products">
          &larr;
        </button>

        <div className="op-viewport" ref={viewportRef}>
          <div
            className={`op-track ${isDragging ? "dragging" : ""}`}
            ref={trackRef}
            style={{ transform, transition: instant || isDragging ? "none" : undefined }}
            onTransitionEnd={handleTransitionEnd}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onClickCapture={onCardClickCapture}
            onDragStart={(e) => e.preventDefault()}
          >
            {slides.map((p, i) => (
              <div className="op-card" key={`${p.key}-${i}`}>
                <Link to={`/category/${p.categoryId}`} className="op-card-link">
                  <div className="op-card-image-wrap">
                    <PlaceholderImage
                      src={p.image}
                      alt={p.name}
                      icon=""
                      label="Photo coming soon"
                      className="op-card-image"
                    />
                  </div>
                  <div className="op-card-body">
                    <span className="op-card-cat">{p.category}</span>
                    <h3>{p.name}</h3>
                    {p.sizes && (
                      <div className="op-card-sizes">
                        {p.sizes.map((s) => (
                          <span key={s} className="op-size-chip">
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                    <span className="op-card-cta">
                      Explore Product <span aria-hidden="true">&rarr;</span>
                    </span>
                  </div>
                </Link>

                <a
                  className="op-card-enquire"
                  href={waLink(`Hi, I'd like a bulk quote for ${p.name}. Please share more details.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Enquire about ${p.name} on WhatsApp`}
                >
                  <WhatsAppIcon size={15} />
                </a>
              </div>
            ))}
          </div>
        </div>

        <button type="button" className="op-arrow op-arrow-next" onClick={handleNextClick} aria-label="Next products">
          &rarr;
        </button>
      </div>

      <div className="op-dots">
        {carouselProducts.map((p, i) => (
          <button
            type="button"
            key={p.id}
            className={`op-dot ${i === activeDot ? "active" : ""}`}
            onClick={() => handleDotClick(i)}
            aria-label={`Go to product ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
