import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { Code2, Menu, X, Sun, Moon } from "lucide-react";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("portfolio_theme") || "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio_theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">
        {/* Brand Logo */}
        <Link to="hero" smooth duration={500} className="logo">
          <div className="logo-icon-bg">
            <Code2 size={20} className="logo-icon" />
          </div>
          <span className="logo-text">
            Iqra<span className="logo-accent"> Majeed</span>
          </span>
        </Link>

        {/* Desktop & Mobile Links */}
        <div className={`nav-links ${isOpen ? "open" : ""}`}>
          <Link 
            to="hero" 
            spy 
            smooth 
            duration={500} 
            offset={-80}
            activeClass="active"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          <Link 
            to="about" 
            spy 
            smooth 
            duration={500} 
            offset={-80}
            activeClass="active"
            onClick={() => setIsOpen(false)}
          >
            About &amp; Skills
          </Link>
          <Link 
            to="experience" 
            spy 
            smooth 
            duration={500} 
            offset={-80}
            activeClass="active"
            onClick={() => setIsOpen(false)}
          >
            Experience
          </Link>
          <Link 
            to="projects" 
            spy 
            smooth 
            duration={500} 
            offset={-80}
            activeClass="active"
            onClick={() => setIsOpen(false)}
          >
            Projects
          </Link>
          <Link 
            to="achievements" 
            spy 
            smooth 
            duration={500} 
            offset={-80}
            activeClass="active"
            onClick={() => setIsOpen(false)}
          >
            Achievements
          </Link>
          <Link 
            to="contact" 
            spy 
            smooth 
            duration={500} 
            offset={-80}
            activeClass="active"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </Link>

          {/* Theme Switcher Toggle Button */}
          <button 
            className="theme-toggle-btn" 
            onClick={toggleTheme} 
            title={theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme"}
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun size={18} color="#fbbf24" /> : <Moon size={18} color="#6366f1" />}
          </button>
        </div>

        {/* Mobile Toggle Button */}
        <button 
          className="hamburger-btn" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Navigation Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;