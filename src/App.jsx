import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { gsap } from "gsap";

import Homepage from "./page/Homepage.jsx";
import ProjectPage from "./page/ProjectPage.jsx";
import AboutPage from "./page/AboutPage.jsx";
import "./App.css";

function Loader({ onComplete }) {
  useEffect(() => {
    const tl = gsap.timeline({
      onComplete,
    });

    tl.from(".loader-line", {
      y: 80,
      opacity: 0,
      duration: 1,
      ease: "power4.out",
      stagger: 0.15,
    })
      .to(
        ".loader-line",
        {
          y: -40,
          opacity: 0,
          duration: 0.6,
          ease: "power2.in",
          stagger: 0.1,
        },
        "+=0.2"
      )
      .to(".loader", {
        opacity: 0,
        duration: 0.4,
        ease: "power2.out",
      });
  }, []);

  return (
    <div className="loader">
      <span className="loader-line">Tomorrow’s</span>
      <span className="loader-line">Developer</span>
      <span className="loader-line">Today</span>
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Loader onComplete={() => setLoading(false)} />}

      {!loading && (
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/projects" element={<ProjectPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      )}
    </>
  );
}
