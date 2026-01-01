import { useEffect, useRef, useState } from "react";
import "./Skill.css";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Skill = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/skills`);
        const data = await res.json();
        setSkills(data.skills || []);
      } catch {
        setSkills([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  useEffect(() => {
    if (loading || skills.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.from(".skill-header > *", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(cardsRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".skills-grid",
          start: "top 80%",
        },
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const velocity = gsap.utils.clamp(
            -20,
            20,
            self.getVelocity() / 200
          );

          cardsRef.current.forEach((card, i) => {
            gsap.to(card, {
              x: velocity * (i % 2 === 0 ? 1 : -1),
              duration: 0.6,
              ease: "power3.out",
            });
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [loading, skills]);

  return (
    <section className="skill-section" ref={sectionRef}>
      <div className="skill-content">
        <div className="skill-header">
          <h2 className="skill-title">What I Build With</h2>
          <p className="skill-intro">
            These are the tools and technologies I use to design,
            build, and ship performant user interfaces.
          </p>
        </div>

        {loading && (
          <div className="skills-grid">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skill-card skeleton" />
            ))}
          </div>
        )}

        {!loading && skills.length > 0 && (
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div
                className="skill-card"
                key={skill._id}
                ref={(el) => (cardsRef.current[index] = el)}
              >
                <div className="skill-top">
                  <span className="skill-icon">{skill.icon}</span>
                  <span className="skill-name">{skill.name}</span>
                </div>
                <p className="skill-desc">{skill.description}</p>
              </div>
            ))}
          </div>
        )}

        {!loading && skills.length === 0 && (
          <p className="empty-state">No skills added yet.</p>
        )}
      </div>
    </section>
  );
};

export default Skill;
