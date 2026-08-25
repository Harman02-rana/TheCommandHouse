import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { partners } from "../data/partners";

const CARD_GAP = 24;
// Tolerance between "cursor left the card" and "actually close the story" —
// long enough to cover normal mouse travel from the card down into the
// story panel, short enough that it doesn't feel sticky once you've moved
// on. See the popup's ::before bridge below for the other half of this fix.
const CLOSE_DELAY_MS = 300;

function initialsOf(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// Generated initials badge shown until a real institution logo is supplied.
function PartnerMonogram({ name }) {
  return (
    <span className="partner-monogram" aria-hidden="true">
      {initialsOf(name)}
    </span>
  );
}

function PartnerCard({ partner, active, onOpen, onScheduleClose }) {
  return (
    // No onClick here: the whole story reveals on hover/focus, so a click
    // has nothing left to trigger. onFocus/onBlur cover touch (tapping the
    // button focuses it; tapping elsewhere blurs it).
    <button
      type="button"
      className={`partner-card ${active ? "active" : ""}`}
      onMouseEnter={onOpen}
      onMouseLeave={onScheduleClose}
      onFocus={onOpen}
      onBlur={onScheduleClose}
      aria-expanded={active}
    >
      <span className="partner-card-logo">
        {partner.logo ? (
          <img src={partner.logo} alt={`${partner.name} logo`} loading="lazy" />
        ) : (
          <PartnerMonogram name={partner.name} />
        )}
      </span>
      <span className="partner-card-name">{partner.name}</span>
      <span className="partner-card-category">{partner.category}</span>
    </button>
  );
}

// One shared, always-mounted story panel that floats (position: absolute)
// below the carousel rather than a copy per card, and rather than a portal'd
// modal dialog — this is a hover reveal, not something the user explicitly
// opened, so it carries none of a dialog's chrome (no close button, no focus
// trap, no scroll lock). Content swaps to whichever partner is active,
// animated purely with opacity/transform/visibility so hovering never
// mounts or unmounts anything.
function PartnerStory({ partner, active, offsetX, onOpen, onScheduleClose }) {
  const hasMeta = Boolean(partner?.partnershipSince || partner?.requirements?.length);
  return (
    <div
      className={`partner-story ${active ? "active" : ""}`}
      role="region"
      aria-hidden={!active}
      style={offsetX != null ? { left: `${offsetX}px` } : undefined}
      onMouseEnter={onOpen}
      onMouseLeave={onScheduleClose}
    >
      {partner && (
        <>
          <div className="partner-story-visual">
            {partner.image ? (
              <img src={partner.image} alt="" className="partner-story-image" />
            ) : (
              <div className="partner-story-placeholder" aria-hidden="true">
                <span className="partner-story-placeholder-initials">{initialsOf(partner.name)}</span>
              </div>
            )}
            <div className="partner-story-visual-fade" aria-hidden="true" />
          </div>

          <div className="partner-story-body">
            <span className="partner-story-eyebrow">{partner.category}</span>
            <strong className="partner-story-name">{partner.name}</strong>

            {hasMeta && (
              <div className="partner-story-meta">
                {partner.partnershipSince && (
                  <div className="partner-story-meta-item">
                    <span className="partner-story-meta-label">Partner Since</span>
                    <span className="partner-story-meta-value">{partner.partnershipSince}</span>
                  </div>
                )}
                {partner.requirements?.length > 0 && (
                  <div className="partner-story-meta-item">
                    <span className="partner-story-meta-label">NCC Requirements</span>
                    <span className="partner-story-meta-value">{partner.requirements.join(" • ")}</span>
                  </div>
                )}
              </div>
            )}

            <h3 className="partner-story-heading">{partner.storyTitle || "Their Experience with Command House"}</h3>

            <div className="partner-story-quote-wrap">
              <span className="partner-story-quote-mark" aria-hidden="true">
                &ldquo;
              </span>
              <p className="partner-story-quote">{partner.testimonial}</p>
            </div>

            <div className="partner-story-divider" />

            <span className="partner-story-person">{partner.person}</span>
            <span className="partner-story-designation">{partner.designation}</span>
          </div>
        </>
      )}
    </div>
  );
}

export default function TrustedPartners() {
  const [activeId, setActiveId] = useState(null);
  const [popupX, setPopupX] = useState(null);
  const trackRef = useRef(null);
  const wrapRef = useRef(null);
  const dragRef = useRef({ dragging: false, startX: 0, scrollStart: 0, moved: false, pointerId: null });
  const closeTimerRef = useRef(null);
  const activeCardRef = useRef(null);

  const showArrows = partners.length > 1;
  const activePartner = partners.find((p) => p.id === activeId) ?? null;

  const measurePopupX = useCallback(() => {
    const cardEl = activeCardRef.current;
    const wrapEl = wrapRef.current;
    if (!cardEl || !wrapEl) return;
    const cardRect = cardEl.getBoundingClientRect();
    const wrapRect = wrapEl.getBoundingClientRect();
    const popupWidth = Math.min(600, wrapRect.width);
    const margin = 16;
    const raw = cardRect.left + cardRect.width / 2 - wrapRect.left;
    const clamped = Math.min(Math.max(raw, popupWidth / 2 + margin), wrapRect.width - popupWidth / 2 - margin);
    setPopupX(Number.isFinite(clamped) ? clamped : null);
  }, []);

  // The card and the story panel are two separate DOM elements (the panel
  // floats below the whole carousel, not inside each card), so React state —
  // not CSS :hover — is what has to treat them as one region. Entering
  // either one cancels any pending close; leaving either one schedules a
  // close a beat later instead of closing immediately, so crossing the
  // small gap between card and panel doesn't trip a close/reopen flicker.
  const openPartner = useCallback((id, cardEl) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (cardEl) activeCardRef.current = cardEl;
    setActiveId(id);
  }, []);

  const scheduleClose = useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setActiveId(null);
      closeTimerRef.current = null;
    }, CLOSE_DELAY_MS);
  }, []);

  useEffect(() => () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  }, []);

  useEffect(() => {
    if (!activeId) return undefined;
    measurePopupX();
    window.addEventListener("resize", measurePopupX);
    return () => window.removeEventListener("resize", measurePopupX);
  }, [activeId, measurePopupX]);

  // Escape dismisses the story if it's open via keyboard focus — a hover
  // reveal doesn't need a full focus trap or close button, but keyboard
  // users should still have an explicit way to dismiss it.
  useEffect(() => {
    if (!activeId) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveId(null);
        activeCardRef.current?.blur();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeId]);

  const cardStep = useCallback(() => {
    const first = trackRef.current?.querySelector(".partner-card");
    return (first?.offsetWidth || 260) + CARD_GAP;
  }, []);

  const scrollByCard = (dir) => {
    trackRef.current?.scrollBy({ left: dir * cardStep(), behavior: "smooth" });
  };

  // Mouse-drag-to-scroll, same deferred-capture pattern as the other homepage
  // carousels — touch already gets native swipe, and capturing pointer only
  // after real movement keeps a plain hover/click on a card working normally.
  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse" || !showArrows) return;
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

  useEffect(() => {
    const track = trackRef.current;
    return () => {
      if (track) track.classList.remove("dragging");
    };
  }, []);

  const onTrackKeyDown = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const cards = trackRef.current?.querySelectorAll(".partner-card");
    if (!cards || cards.length < 2) return;
    const list = [...cards];
    const from = list.indexOf(document.activeElement);
    if (from === -1) return;
    e.preventDefault();
    const to = e.key === "ArrowRight" ? Math.min(from + 1, list.length - 1) : Math.max(from - 1, 0);
    list[to].focus();
  };

  return (
    <section className="partners-section">
      <div className="partners-glow" aria-hidden="true" />
      <div className="partners-inner">
        <div className="partners-header">
          <div className="partners-header-text">
            <span className="partners-eyebrow">Trusted Partners</span>
            <h2>Built on Trust. Chosen by Leading Institutions.</h2>
            <p>
              From NCC units in reputed colleges to universities, Command House is
              trusted by institutions that value discipline, quality, and national
              service.
            </p>
          </div>
          {/* No dedicated partners page exists yet, and a "view all" link
              means little with a single partner — only show it once there's
              an actual list to view. */}
          {partners.length > 1 && (
            <Link to="/contact" className="btn-outline-gold partners-view-all">
              View All Partners <span aria-hidden="true">&rarr;</span>
            </Link>
          )}
        </div>

        {/* .partners-carousel-wrap is the story panel's ONLY positioned
            ancestor, and its ONLY in-flow child is .partners-carousel itself
            — so "top: 100%" on the panel measures exactly from the bottom
            of the card row, with nothing else able to widen that gap. */}
        <div className="partners-carousel-wrap" ref={wrapRef}>
          <div className={`partners-carousel ${showArrows ? "" : "single"}`}>
            {showArrows && (
              <button type="button" className="partners-arrow partners-arrow-prev" onClick={() => scrollByCard(-1)} aria-label="Previous partner">
                &larr;
              </button>
            )}

            <div
              className="partners-track"
              ref={trackRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onPointerLeave={endDrag}
              onDragStart={(e) => e.preventDefault()}
              onKeyDown={onTrackKeyDown}
            >
              {partners.map((partner) => (
                <PartnerCard
                  key={partner.id}
                  partner={partner}
                  active={activeId === partner.id}
                  onOpen={(e) => openPartner(partner.id, e.currentTarget)}
                  onScheduleClose={scheduleClose}
                />
              ))}
            </div>

            {showArrows && (
              <button type="button" className="partners-arrow partners-arrow-next" onClick={() => scrollByCard(1)} aria-label="Next partner">
                &rarr;
              </button>
            )}
          </div>

          <PartnerStory
            partner={activePartner}
            active={!!activePartner}
            offsetX={showArrows ? popupX : null}
            onOpen={() => activeId && openPartner(activeId)}
            onScheduleClose={scheduleClose}
          />
        </div>
      </div>
    </section>
  );
}
