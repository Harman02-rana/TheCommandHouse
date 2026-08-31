import PlaceholderImage from "./PlaceholderImage";
import { useReveal } from "../hooks/useReveal";

const VISION_PHOTO = "/vision-photo.jpg";

export default function VisionSection() {
  const { ref, visible } = useReveal();
  return (
    <section ref={ref} className={`vision-section reveal${visible ? " reveal-visible" : ""}`}>
      <div className="vision-grid">
        <div className="vision-photo-box">
          <PlaceholderImage
            src={VISION_PHOTO}
            alt="NCC cadet on parade ground at sunset"
            icon=""
            label="Photo coming soon"
            className="vision-photo-image"
          />
        </div>

        <div className="vision-overlay">
          <span className="badge">Our Vision</span>
          <h2>Uniform excellence, built to last</h2>
          <p>
            The Command House exists to give cadets, students and institutions
            uniforms and kits they can depend on — regulation-fit, well made,
            and ready when they're needed.
          </p>
          <p>
            We take on bulk and institutional orders only — from a single
            unit to an entire institution — every order handled with the
            same commitment to quality and reliability.
          </p>
          <p>
            We work closely with cadets, schools and organisations to get
            fit, sizing and customisation right the first time — because
            gear that doesn't hold up on the parade ground or the field
            isn't gear worth wearing.
          </p>
        </div>
      </div>
    </section>
  );
}
