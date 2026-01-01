import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import "./ProjectPage.css";

gsap.registerPlugin(ScrollTrigger);

const ProjectPage = () => {
  const [projects, setProjects] = useState([]);
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/projects`);
        const data = await res.json();
        setProjects(data.projects || []);
      } catch {}
    };
    fetchProjects();
  }, []);

  useEffect(() => {
    if (!projects.length) return;

    gsap.fromTo(
      ".pp-title",
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
      }
    );

    gsap.fromTo(
      ".pp-sub",
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.15,
        ease: "power3.out",
      }
    );

    cardsRef.current.forEach((card) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
        }
      );
    });
  }, [projects]);

  return (
    <section className="pp-root" ref={sectionRef}>
      <div className="pp-header">
        <h1 className="pp-title">Projects</h1>
        <p className="pp-sub">
          A complete collection of my work — experiments, learning builds, and
          production-ready applications.
        </p>
      </div>

      <div className="pp-grid">
        {projects.map((project, i) => (
          <article
            className="pp-card"
            key={project._id}
            ref={(el) => (cardsRef.current[i] = el)}
          >
            <div className="pp-icon">{project.icon}</div>

            <div className="pp-body">
              <h3>{project.title}</h3>
              <p>{project.shortDescription}</p>

              <div className="pp-links">
                <a href={project.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer">
                    Live
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProjectPage;
