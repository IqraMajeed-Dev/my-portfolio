import React from "react";
import { Link } from "react-scroll";
import "./Footer.css";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";
import { Code2 } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand & Tagline */}
        <div className="footer-brand">
          <div className="footer-logo">
            <div className="logo-icon-bg">
              <Code2 size={18} />
            </div>
            <span>Iqra<span className="logo-accent"> Majeed</span></span>
          </div>
          <p className="footer-tagline">
            Full Stack Developer crafting scalable software solutions.
          </p>
        </div>

        {/* Quick Nav Links */}
        <div className="footer-nav">
          <Link to="hero" smooth duration={500} offset={-80}>Home</Link>
          <Link to="about" smooth duration={500} offset={-80}>About</Link>
          <Link to="experience" smooth duration={500} offset={-80}>Experience</Link>
          <Link to="projects" smooth duration={500} offset={-80}>Projects</Link>
          <Link to="achievements" smooth duration={500} offset={-80}>Achievements</Link>
          <Link to="contact" smooth duration={500} offset={-80}>Contact</Link>
        </div>

        {/* Socials & Top Button */}
        <div className="footer-right">
          <div className="footer-socials">
            <a href="https://github.com/iqramajeed-dev" target="_blank" rel="noreferrer" title="GitHub">
              <FaGithub size={18} />
            </a>
            <a href="https://www.linkedin.com/in/iqra-majeed-dev" target="_blank" rel="noreferrer" title="LinkedIn">
              <FaLinkedin size={18} />
            </a>
            <a href="mailto:techno.engineerx@gmail.com" title="Email">
              <FaEnvelope size={16} />
            </a>
          </div>

          <button onClick={scrollToTop} className="top-btn" aria-label="Back to top">
            <FaArrowUp size={14} />
          </button>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} <strong>Iqra Majeed</strong>. Built with React.js &amp; C# Passion.</p>
      </div>
    </footer>
  );
};

export default Footer;