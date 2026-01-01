import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";

const navLinks = [
  { label: "Home", id: "hero", type: "scroll" },
  { label: "About", path: "/about", type: "route" },
  { label: "Projects", path: "/projects", type: "route" },
  { label: "Contact", id: "contact", type: "scroll" },
];

const Navbar = () => {
  const [resumeUrl, setResumeUrl] = useState("/resume.pdf");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/about`);
        const data = await res.json();
        if (data?.about?.resumeUrl) {
          setResumeUrl(data.about.resumeUrl);
        }
      } catch {}
    };
    fetchResume();
  }, []);

  const handleScroll = (id) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 300);
      return;
    }

    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="nv-root">
      <div className="nv-inner">
        <NavLink to="/" className="nv-logo">
          Chidvilash
        </NavLink>

        <nav className="nv-links">
          {navLinks.map((link) =>
            link.type === "route" ? (
              <NavLink
                key={link.label}
                to={link.path}
                className="nv-link"
              >
                {link.label}
              </NavLink>
            ) : (
              <span
                key={link.label}
                className="nv-link"
                onClick={() => handleScroll(link.id)}
              >
                {link.label}
              </span>
            )
          )}
        </nav>

        <a
          className="nv-resume"
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Resume
        </a>
      </div>
    </header>
  );
};

export default Navbar;
