import { useCallback, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { carouselProducts } from "../data/productsCarousel";
import { categories } from "../data/products";
import PlaceholderImage from "./PlaceholderImage";
import WhatsAppButton from "./WhatsAppButton";

const CARD_GAP = 20;

export default function ProductsCarousel() {
  const trackRef = useRef(null);
  const dragRef = useRef({ dragging: false, startX: 0, scrollStart: 0, moved: false, pointerId: null });

  const cardStep = useCallback(() => {
    const first = trackRef.current?.querySelector(".op-card");
    return (first?.offsetWidth || 270) + CARD_GAP;
  }, []);

  const scrollByCard = (dir) => {
    trackRef.current?.scrollBy({ left: dir * cardStep(), behavior: "smooth" });
  };

  // Mouse-drag-to-scroll (desktop only — touch already gets native swipe/snap).
  // Pointer capture is deferred until real movement is detected: capturing on
  // every pointerdown (even a plain click) stops the browser from dispatching
  // a native "click" on the <a> underneath, since pointerup gets redirected to
  // the capturing element — that silently breaks navigation on a plain click.
  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse") return;
    const track = trackRef.current;
    if (!track) return;
    dragRef.current = { dragging: true, startX: e.clientX, scrollStart: track.scrollLeft, moved: false, pointerId: e.pointerId };
  };

  const onPointerMove = (e) => {
    const track = trackRef.current;
    const drag = dragRef.current;
    if (!track || !drag.dragging) return;
    const delta = e.clientX - drag.startX;
    if (!drag.moved && Math.abs(delta) > 5) {
      drag.moved = true;
      track.classList.add("dragging");
      try {
        track.setPointerCapture(drag.pointerId);
      } catch {
        /* pointer already gone */
      }
    }
    if (drag.moved) {
      track.scrollLeft = drag.scrollStart - delta;
    }
  };

  const endDrag = (e) => {
    const track = trackRef.current;
    const drag = dragRef.current;
    if (!track) return;
    if (drag.moved) {
      try {
        track.releasePointerCapture(e.pointerId);
      } catch {
        /* pointer already released */
      }
    }
    track.classList.remove("dragging");
    drag.dragging = false;
  };

  const onCardClickCapture = (e) => {
    if (dragRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragRef.current.moved = false;
    }
  };

  useEffect(() => {
    const track = trackRef.current;
    return () => {
      if (track) track.classList.remove("dragging");
    };
  }, []);

  return (
    <section className="op-section" id="products">
      <div className="op-header">
        <span className="op-eyebrow">The Command House</span>
        <h2>Our Products</h2>
        <p className="op-sub">Explore our collection, crafted for every occasion.</p>

        <div className="op-cat-links">
          {categories.map((c) => (
            <Link key={c.id} to={`/category/${c.id}`} className="op-cat-link">
              Explore {c.name} <span aria-hidden="true">&rarr;</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="op-slider">
        <button type="button" className="op-arrow op-arrow-prev" onClick={() => scrollByCard(-1)} aria-label="Previous products">
          &larr;
        </button>

        <div
          className="op-track"
          ref={trackRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          onClickCapture={onCardClickCapture}
          onDragStart={(e) => e.preventDefault()}
        >
          {carouselProducts.map((p) => (
            <div className="op-card" key={p.id}>
              <Link to={`/category/${p.categoryId}`} className="op-card-link">
                <PlaceholderImage
                  src={p.image}
                  alt={p.name}
                  icon=""
                  label="Photo coming soon"
                  className="op-card-image"
                />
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
              <WhatsAppButton
                small
                message={`Hi, I'd like a bulk quote for ${p.name}. Please share more details.`}
              >
                Request Bulk Quote
              </WhatsAppButton>
            </div>
          ))}
        </div>

        <button type="button" className="op-arrow op-arrow-next" onClick={() => scrollByCard(1)} aria-label="Next products">
          &rarr;
        </button>
      </div>
    </section>
  );
}
