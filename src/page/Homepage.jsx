import { useEffect, useRef } from "react";
import { gsap } from "gsap";

import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import HowIThink from "../components/HowIThink/HowIThink";
import About from "../components/About/About";
import Skill from "../components/Skills/Skill";
import Project from "../components/Projects/Project";
import Contact from "../components/Contact/Contact";
import Footer from "../components/Footer/Footer";

const Homepage = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(".hero-eyebrow", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power4.out",
      })
        .from(
          ".hero-title",
          {
            y: 60,
            opacity: 0,
            duration: 1,
            ease: "power4.out",
          },
          "-=0.4"
        )
        .from(
          ".hero-sub",
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power4.out",
          },
          "-=0.6"
        )
        .from(
          ".hero-image-panel",
          {
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.8"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className="page">
      <Navbar />

      <Hero ref={heroRef} />

      <HowIThink />

      <About />

      <Skill />

      <Project />

      <Contact />

      <Footer />
    </main>
  );
};

export default Homepage;
