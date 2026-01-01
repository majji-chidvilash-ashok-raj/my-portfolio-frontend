import { useRef, useState, useEffect } from "react";
import "./Contact.css";
import emailjs from "@emailjs/browser";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const formRef = useRef(null);
  const sectionRef = useRef(null);
  const successRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      }
    );
  }, []);

  useEffect(() => {
    if (!sent) return;

    gsap.fromTo(
      successRef.current,
      { scale: 0.85, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
      }
    );
  }, [sent]);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_5dr7f7e",
        "template_t2g9x76",
        formRef.current,
        "ji5PT6275f2SYbGHV"
      )
      .then(() => {
        setLoading(false);
        setSent(true);
        formRef.current.reset();
      })
      .catch(() => {
        setLoading(false);
      });
  };

  return (
    <section className="contact-section" id="contact" ref={sectionRef}>
      <div className="contact-container">
        <div className="contact-content">
          <h2 className="contact-title">Let’s Talk</h2>

          <p className="contact-intro">
            Have a project, idea, or opportunity in mind?  
            I’m always open to meaningful conversations.
          </p>

          {!sent && (
            <form ref={formRef} onSubmit={sendEmail} className="contact-form">
              <input
                type="text"
                name="user_name"
                placeholder="Your name"
                required
              />

              <input
                type="email"
                name="user_email"
                placeholder="Your email"
                required
              />

              <textarea
                name="message"
                placeholder="Your message"
                rows="4"
                required
              />

              <button type="submit" disabled={loading}>
                {loading ? "Sending…" : "Send message"}
              </button>
            </form>
          )}

          {sent && (
            <div className="success-state" ref={successRef}>
              <div className="checkmark">
                <svg viewBox="0 0 52 52">
                  <path d="M14 27l7 7 17-17" />
                </svg>
              </div>
              <p>Message sent. I’ll get back to you soon.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
