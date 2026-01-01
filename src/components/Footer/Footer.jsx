import "./Footer.css";

const Footer = () => {
  return (
    <footer className="fc-root">
      <div className="fc-divider" />

      <div className="fc-inner">
        <div className="fc-identity">
          <p className="fc-name">Chidvilash Majji</p>
          <p className="fc-role">Frontend Developer · MERN</p>
        </div>

        <div className="fc-links">
          <a
            href="https://github.com/majji-chidvilash-ashok-raj"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/chidvilash-ashok-raj-majji-988502324/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a href="mailto:chidvilashmajji@gmail.com">Email</a>
        </div>

        <div className="fc-meta">© 2025</div>
      </div>
    </footer>
  );
};

export default Footer;
