import { useEffect, useRef } from "react";
import "./HowIThink.css";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const panels = [
  {
    index: "01",
    word: "FRAME",
    title: "Problem Framing",
    text:
      "I start by understanding constraints before jumping to solutions. Clear framing prevents wasted effort and shallow outcomes.",
  },
  {
    index: "02",
    word: "MOTION",
    title: "Motion with Purpose",
    text:
      "Animation exists to guide attention and clarify flow. If motion doesn’t add meaning, it doesn’t belong.",
  },
  {
    index: "03",
    word: "PERFORM",
    title: "Performance Discipline",
    text:
      "I optimize early, measure often, and ship interfaces that stay smooth under real-world usage.",
  },
  {
    index: "04",
    word: "ITERATE",
    title: "Iterative Thinking",
    text:
      "I refine through feedback, testing, and iteration until the product feels inevitable.",
  },
];

const HowIThink = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const panelsEl = gsap.utils.toArray(".think-panel");
      const totalWidth = panelsEl.length * window.innerWidth;

      gsap.to(trackRef.current, {
        x: () => `-${totalWidth - window.innerWidth}px`,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${totalWidth}`,
          pin: true,
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="think-section" ref={sectionRef}>
      <div className="think-track" ref={trackRef}>
        {panels.map((item) => (
          <div className="think-panel" key={item.index}>
            <span className="think-bg-word">{item.word}</span>

            <span className="think-index">{item.index}</span>

            <h3 className="think-title">{item.title}</h3>

            <div className="think-divider" />

            <p className="think-text">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowIThink;
