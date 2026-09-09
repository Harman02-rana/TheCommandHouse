import { useCallback, useEffect, useRef, useState } from "react";
import { deals } from "../data/deals";
import PlaceholderImage from "./PlaceholderImage";
import StoryModal from "./StoryModal";
import { useReveal } from "../hooks/useReveal";

const CARD_GAP = 24;

export default function DealsCarousel() {
  const { ref, visible } = useReveal();
  const trackRef = useRef(null);
  const dragRef = useRef({ dragging: false, startX: 0, scrollStart: 0, moved: false, pointerId: null });
  const [active, setActive] = useState(0);
  const [selectedDeal, setSelectedDeal] = useState(null);

  const cardStep = useCallback(() => {
    const first = trackRef.current?.querySelector(".deal-card");
    return (first?.offsetWidth || 300) + CARD_GAP;
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const idx = Math.round(track.scrollLeft / cardStep());
      setActive(Math.min(deals.length - 1, Math.max(0, idx)));
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [cardStep]);

  const scrollByCard = (dir) => {
    trackRef.current?.scrollBy({ left: dir * cardStep(), behavior: "smooth" });
  };

  const goTo = (i) => {
    trackRef.current?.scrollTo({ left: i * cardStep(), behavior: "smooth" });
  };

  // Mouse-drag-to-scroll (desktop only — touch already gets native swipe/snap).
  // Pointer capture is deferred until real movement is detected: capturing on
  // every pointerdown (even a plain click) stops the browser from dispatching
  // a native "click" underneath, since pointerup gets redirected to the
  // capturing element — that would silently break any future clickable card.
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

  return (
    <section ref={ref} className={`deals-section reveal${visible ? " reveal-visible" : ""}`}>
      <div className="deals-header">
        <span className="deals-eyebrow">Trusted By</span>
        <h2>Institutions &amp; Organisations</h2>
        <p className="deals-sub">A few of the camps, schools and units we've had the privilege to supply.</p>
      </div>

      <div className="deals-slider">
        <button type="button" className="deals-arrow deals-arrow-prev" onClick={() => scrollByCard(-1)} aria-label="Previous">
          &larr;
        </button>

        <div
          className="deals-track"
          ref={trackRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          onDragStart={(e) => e.preventDefault()}
        >
          {deals.map((d) => (
            <div
              className="deal-card"
              key={d.id}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedDeal(d)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedDeal(d);
                }
              }}
            >
              <PlaceholderImage
                src={d.image}
                alt={d.name}
                icon=""
                label="Image Placeholder"
                className="deal-card-image"
              />
              <div className="deal-card-body">
                <strong>{d.name}</strong>
                <span>{d.description}</span>
                <span className="deal-card-cta">
                  View Story <span aria-hidden="true">&rarr;</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        <button type="button" className="deals-arrow deals-arrow-next" onClick={() => scrollByCard(1)} aria-label="Next">
          &rarr;
        </button>
      </div>

      <div className="deals-dots">
        {deals.map((d, i) => (
          <button
            type="button"
            key={d.id}
            className={`deals-dot ${i === active ? "active" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Go to ${d.name}`}
          />
        ))}
      </div>

      <StoryModal deal={selectedDeal} onClose={() => setSelectedDeal(null)} />
    </section>
  );
}
