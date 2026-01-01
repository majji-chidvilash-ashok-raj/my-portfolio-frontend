import { forwardRef } from "react";
import "./Hero.css";

const Hero = forwardRef((props, ref) => {
  return (
    <section className="hero" ref={ref}>
      <div className="hero-inner">
      
        <div className="hero-left">
          <p className="hero-eyebrow">TOMORROW’S DEVELOPER</p>

          <h1 className="hero-title">
            Building interactive
            <br />
            web experiences
          </h1>

          <p className="hero-sub">
            Frontend-focused engineer crafting performant,
            animation-driven interfaces.
          </p>
        </div>

    
        <div className="hero-image-panel">
          <div
            className="hero-image-bg"
            style={{ backgroundImage: "url(/my.jpg)" }}
          />
        </div>
      </div>
    </section>
  );
});

export default Hero;
