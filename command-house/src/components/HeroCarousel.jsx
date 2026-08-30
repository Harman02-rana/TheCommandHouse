import { useCallback, useEffect, useRef, useState } from "react";
import { heroContent, heroSlides, heroTrustPoints } from "../data/hero";
import PlaceholderImage from "./PlaceholderImage";
import WhatsAppButton from "./WhatsAppButton";

const AUTOPLAY_MS = 5500;

function TrustIcon({ type }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  switch (type) {
    case "quality":
      return (
        <svg {...common}>
          <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "fit":
      return (
        <svg {...common}>
          <path d="M4 7h16M4 12h11M4 17h7" />
        </svg>
      );
    case "trusted":
      return (
        <svg {...common}>
          <path d="M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z" />
        </svg>
      );
    case "support":
      return (
        <svg {...common}>
          <path d="M4 13a8 8 0 0 1 16 0" />
          <rect x="3" y="13" width="4.5" height="6" rx="1.5" />
          <rect x="16.5" y="13" width="4.5" height="6" rx="1.5" />
        </svg>
      );
    default:
      return null;
  }
}

export default function HeroCarousel({ onExplore }) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);
  const timerRef = useRef(null);

  const startAutoplay = useCallback(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % heroSlides.length);
    }, AUTOPLAY_MS);
  }, []);

  const pauseAutoplay = useCallback(() => clearInterval(timerRef.current), []);

  useEffect(() => {
    startAutoplay();
    return () => clearInterval(timerRef.current);
  }, [startAutoplay]);

  const goTo = useCallback(
    (i) => {
      setIndex((i + heroSlides.length) % heroSlides.length);
      startAutoplay();
    },
    [startAutoplay]
  );

  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  const onTouchStart = (e) => {
    pauseAutoplay();
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 40) prev();
    else if (delta < -40) next();
    else startAutoplay();
    touchStartX.current = null;
  };

  const story = heroSlides[index];

  return (
    <section className="hero-wrap" onMouseEnter={pauseAutoplay} onMouseLeave={startAutoplay}>
      <div
        className="hero-carousel"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        aria-roledescription="carousel"
      >
        {heroSlides.map((slide, i) => (
          <div key={slide.name + i} className={`hero-slide ${i === index ? "active" : ""}`} aria-hidden={i !== index}>
            <PlaceholderImage
              src={slide.image}
              alt={slide.alt}
              icon=""
              label="Photo coming soon"
              className="hero-slide-image"
            />
            <div className="hero-slide-scrim" aria-hidden="true" />
          </div>
        ))}

        {/* Headline, description and CTAs are fixed — they sit on top of
            whichever slide is active and don't re-animate on rotation, only
            the photo behind them and the cadet story below change. */}
        <div className="hero-slide-content">
          <span className="hero-eyebrow">{heroContent.eyebrow}</span>
          <h1 className="hero-title">
            {heroContent.title.map((line) => (
              <span className="hero-title-line" key={line}>
                {line}
              </span>
            ))}
          </h1>
          <p className="hero-desc">{heroContent.description}</p>

          <blockquote className="hero-story" key={index}>
            <p>&ldquo;{story.quote}&rdquo;</p>
            <footer>
              <span className="hero-story-name">{story.name}</span>
              <span className="hero-story-event">{story.event}</span>
            </footer>
          </blockquote>

          <div className="hero-cta-row">
            <button type="button" className="btn-outline-gold hero-cta" onClick={onExplore}>
              Explore Collection <span aria-hidden="true">&rarr;</span>
            </button>
            <WhatsAppButton message="Hi! I'd like to enquire about NCC uniforms, tracksuits and customised apparel.">
              Enquire on WhatsApp
            </WhatsAppButton>
          </div>
        </div>

        <button type="button" className="hero-arrow hero-arrow-prev" onClick={prev} aria-label="Previous cadet story">
          &lsaquo;
        </button>
        <button type="button" className="hero-arrow hero-arrow-next" onClick={next} aria-label="Next cadet story">
          &rsaquo;
        </button>

        <div className="hero-dots">
          {heroSlides.map((slide, i) => (
            <button
              type="button"
              key={slide.name + i}
              className={`hero-dot ${i === index ? "active" : ""}`}
              onClick={() => goTo(i)}
              aria-label={`Go to cadet story ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="hero-info-strip">
        {heroTrustPoints.map((point) => (
          <div className="hero-info-item" key={point.title}>
            <span className="hero-info-icon">
              <TrustIcon type={point.icon} />
            </span>
            <div className="hero-info-text">
              <strong>{point.title}</strong>
              <span>{point.desc}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
