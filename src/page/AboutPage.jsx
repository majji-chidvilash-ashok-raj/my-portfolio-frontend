import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import "./AboutPage.css";

gsap.registerPlugin(ScrollTrigger);

const AboutPage = () => {
  const pageRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    gsap.fromTo(
      ".ap-block",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.25,
        scrollTrigger: {
          trigger: pageRef.current,
          start: "top 80%",
        },
      }
    );
  }, []);

  return (
    <main className="ap-root" ref={pageRef}>
      <section className="ap-hero ap-block">
        <div className="ap-hero-left">
          <h1>
            Designing <br />
            and building <br />
            digital interfaces.
          </h1>
          <p className="ap-hero-sub">
            I’m Chidvilash — a MERN stack developer building modern web applications
with React, Node.js, Express, and MongoDB.

          </p>
        </div>

        <div className="ap-hero-right">
          <img src="/photo1.jpeg" alt="Chidvilash" />
        </div>
      </section>

      <section className="ap-highlight ap-block">
        <p>
          I care deeply about how software feels to use. Not just how it works,
          but how it communicates, responds, and behaves over time.
        </p>
      </section>

      <section className="ap-section ap-block">
        <h2>Where I’m coming from</h2>
        <p>
          My journey into development started with curiosity around how
          interfaces are built and why some applications feel effortless while
          others feel frustrating. Over time, that curiosity turned into a
          discipline focused on frontend engineering and interaction design.
        </p>
        <p>
          I’m currently studying Computer Science and spending most of my time
          building real-world projects rather than relying on tutorials. I learn
          best by shipping, breaking things, and refining them until they feel
          right.
        </p>
      </section>

      <section className="ap-section ap-block">
        <h2>How I think about interfaces</h2>
        <p>
          I believe good interfaces are quiet. They don’t shout for attention;
          they guide users naturally. Motion, when used correctly, should
          explain relationships and hierarchy — not exist just to impress.
        </p>
        <p>
          My approach is rooted in clarity, structure, and restraint. I prefer
          simple layouts, readable typography, and animations that feel
          intentional rather than decorative.
        </p>
      </section>

      <section className="ap-quote ap-block">
        <p>“The best UI is the one you don’t have to think about.”</p>
      </section>

      <section className="ap-section ap-block">
        <h2>What I work on</h2>
        <p>
          Most of my work involves building full-stack web applications using the
MERN stack, with a strong focus on frontend quality and user experience.

        </p>
        <p>
          I work across both frontend and backend — designing APIs, handling
databases, and building interfaces that translate data into clear,
usable experiences.

        </p>
      </section>

      <section className="ap-section ap-block">
        <h2>Looking forward</h2>
        <p>
          I’m focused on growing into a developer who can own entire user-facing
          experiences — from concept to implementation.I want to work on products that value quality, scalability, and long-term maintainability.

        </p>
        <p>
          Every project I take on is an opportunity to improve my craft and push
          my understanding of design, motion, and engineering.
        </p>
      </section>

      <section className="ap-back ap-block">
        <button onClick={() => navigate("/")}>← Back to Home</button>
      </section>
    </main>
  );
};

export default AboutPage;
