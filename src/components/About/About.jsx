import { useEffect, useRef, useState } from "react";
import "./About.css";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const fallbackEducation = [
  {
    title: "B.Tech in Computer Science",
    school: "SRM University, AP",
    year: "2024 – Present",
  },
  {
    title: "Intermediate (Class 12)",
    school: "Sri Chaitanya Junior College",
    year: "2022 – 2024",
  },
  {
    title: "High School (Class 10)",
    school: "Sri Chaitanya EM High School",
    year: "2021 – 2022",
  },
];

const About = () => {
  const [education, setEducation] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const sectionRef = useRef(null);
  const principlesRef = useRef([]);

  useEffect(() => {
    const fetchEducation = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/education`);
        if (!res.ok) throw new Error("Failed");
        const data = await res.json();
        setEducation(data.education || []);
      } catch {
        setError(true);
        setEducation(fallbackEducation);
      } finally {
        setLoading(false);
      }
    };

    fetchEducation();
  }, []);

  useEffect(() => {
    if (loading) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-copy > *", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".education-card", {
        y: 25,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".education-grid",
          start: "top 80%",
        },
      });

      principlesRef.current.forEach((card, i) => {
        gsap.to(card, {
          y: i % 2 === 0 ? -12 : 12,
          duration: 4 + i,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [loading]);

  return (
    <section className="about-section" ref={sectionRef}>
      <div className="about-content">
        <div className="about-copy">
          <h2 className="about-title">About</h2>

          <div className="about-accent" />

          <p className="about-lead">
            I’m a frontend-focused engineer who values clarity,
            performance, and intentional interaction.
          </p>

          <p className="about-body">
            I work at the intersection of engineering and experience
            design, translating complex requirements into interfaces
            that feel simple, predictable, and fast.
          </p>

          <p className="about-body">
            I focus on systems that scale cleanly over time — thoughtful
            motion, strong structure, and performance that users never
            have to think about.
          </p>

          <div className="principles-grid">
            {[
              {
                title: "Clarity over cleverness",
                text:
                  "Straightforward solutions that are easy to understand and maintain always win.",
              },
              {
                title: "Motion with intent",
                text:
                  "Animation exists to guide attention and reinforce structure, not decorate.",
              },
              {
                title: "Performance as a feature",
                text:
                  "Smooth, responsive interfaces are part of the user experience, not an afterthought.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="principle-card"
                ref={(el) => (principlesRef.current[i] = el)}
              >
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="education-block">
          <h3 className="education-title">Background</h3>

          <div className="education-grid">
            {loading &&
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="education-card skeleton" />
              ))}

            {!loading &&
              education.map((item, idx) => (
                <div key={idx} className="education-card">
                  <h4>{item.title}</h4>
                  <p>{item.school}</p>
                  <span>{item.year}</span>
                </div>
              ))}
          </div>

          {error && !loading && (
            <p className="fallback-note">
              Showing fallback data due to server delay.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default About;
