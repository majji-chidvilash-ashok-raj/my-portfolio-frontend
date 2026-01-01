import { useEffect, useRef, useState } from "react";
import "./Project.css";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const Project = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/projects`);
        const data = await res.json();
        setProjects(data.projects || []);
      } catch {
        setProjects([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  useEffect(() => {
    if (loading || projects.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.from(".project-header > *", {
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
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".project-grid",
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [loading, projects]);

  const handleMove = (e, card) => {
    if (e.target.closest("a")) return;

    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(card, {
      rotateX: y * -8,
      rotateY: x * 10,
      duration: 0.4,
      ease: "power3.out",
    });

    gsap.to(card.querySelector(".project-details"), {
      opacity: 1,
      z: 40,
      duration: 0.4,
      ease: "power3.out",
      pointerEvents: "auto",
    });

    gsap.to(card.querySelector(".project-front"), {
      opacity: 0.25,
      z: -20,
      duration: 0.4,
      ease: "power3.out",
      pointerEvents: "none",
    });
  };

  const handleLeave = (card) => {
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: "power3.out",
    });

    gsap.to(card.querySelector(".project-details"), {
      opacity: 0,
      z: 0,
      duration: 0.4,
      ease: "power3.out",
      pointerEvents: "none",
    });

    gsap.to(card.querySelector(".project-front"), {
      opacity: 1,
      z: 0,
      duration: 0.4,
      ease: "power3.out",
      pointerEvents: "auto",
    });
  };

  return (
    <section className="project-section" ref={sectionRef}>
      <div className="project-content">
        <div className="project-header">
          <h2 className="project-title">Selected Work</h2>
          <p className="project-intro">
            Projects where interaction, structure, and performance meet.
          </p>
        </div>

         {loading && (
          <div className="skills-grid">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skill-card skeleton" />
            ))}
          </div>
        )}

        {!loading && (
          <div className="project-grid">
            {projects.slice(0, 3).map((project, index) => (
              <div
                className="project-card"
                key={project._id}
                ref={(el) => (cardsRef.current[index] = el)}
                onMouseMove={(e) => handleMove(e, cardsRef.current[index])}
                onMouseLeave={() => handleLeave(cardsRef.current[index])}
              >
                <div className="project-front">
                  <span className="project-icon">{project.icon}</span>
                  <h3 className="project-name">{project.title}</h3>
                </div>

                <div className="project-details">
                  <p>{project.shortDescription}</p>

                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noreferrer">
                      Code
                    </a>
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer">
                        Live
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && projects.length > 3 && (
          <div className="project-footer">
            <Link to="/projects">View all projects</Link>
          </div>
        )}

        {!loading && projects.length === 0 && (
          <div className="project-footer">
            <p className="empty-state">No Projects added yet.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Project;
