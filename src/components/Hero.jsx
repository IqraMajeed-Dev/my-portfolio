import React from "react";
import { Link } from "react-scroll";
import "./Hero.css";
import { 
  FaGithub, 
  FaLinkedin, 
  FaEnvelope, 
  FaArrowRight, 
  FaDatabase, 
  FaTerminal 
} from "react-icons/fa";
import { SiDotnet, SiReact } from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import { Briefcase } from "lucide-react";

const Hero = () => {
  return (
    <section className="hero" id="hero">
      {/* Background ambient glow shapes */}
      <div className="hero-glow glow-1"></div>
      <div className="hero-glow glow-2"></div>

      <div className="hero-container">
        {/* Left Column: Text & CTAs */}
        <div className="hero-left">
          <div className="availability-badge">
            <span className="pulse-indicator"></span>
            <span>Available for Full Stack Roles</span>
          </div>

          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">Iqra Majeed</span>
          </h1>
          <h2 className="hero-subtitle">
            <span className="gradient-text">Full Stack Developer</span>
          </h2>

          <p className="hero-desc">
            Passionate software engineer specializing in building high-performance backend APIs and scalable full-stack applications. Expert in <strong>C#, ASP.NET Core MVC, EF Core, SQL Server, React.js, and Django</strong>.
          </p>

          <div className="hero-cta-group">
            <Link to="projects" smooth duration={500} offset={-80} className="btn btn-primary">
              <Briefcase size={18} /> View Projects <FaArrowRight size={12} />
            </Link>
            <Link to="contact" smooth duration={500} offset={-80} className="btn btn-secondary">
              <FaEnvelope size={14} /> Get in Touch
            </Link>
          </div>

          {/* Social Icons & Status */}
          <div className="hero-socials-wrapper">
            <span className="socials-label">Connect with me:</span>
            <div className="social-links">
              <a
                href="https://github.com/iqramajeed-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="social-card"
                title="GitHub Profile"
              >
                <FaGithub size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/iqra-majeed-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="social-card"
                title="LinkedIn Profile"
              >
                <FaLinkedin size={20} />
              </a>
              <a
                href="mailto:techno.engineerx@gmail.com"
                className="social-card"
                title="Send Email"
              >
                <FaEnvelope size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Tech Showcase & Interactive Floating Cards */}
        <div className="hero-right">
          <div className="tech-card-showcase">
            <div className="code-window">
              <div className="window-header">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
                <span className="window-title">
                  <FaTerminal size={12} /> developer.cs
                </span>
              </div>
              <div className="code-body">
                <pre>
                  <code>
                    <span className="code-keyword">namespace</span> Portfolio {'{\n'}
                    {'  '}<span className="code-keyword">public class</span> <span className="code-class">Developer</span> {'{\n'}
                    {'    '}<span className="code-keyword">public string</span> Name = <span className="code-string">"Iqra Majeed"</span>;{'\n'}
                    {'    '}<span className="code-keyword">public string[]</span> PrimaryStack = {'{\n'}
                    {'      '}<span className="code-string">"C#"</span>, <span className="code-string">"ASP.NET Core"</span>,{'\n'}
                    {'      '}<span className="code-string">"SQL Server"</span>, <span className="code-string">"React.js"</span>{'\n'}
                    {'    '};{'\n'}
                    {'    '}<span className="code-keyword">public bool</span> AvailableForHire = <span className="code-bool">true</span>;{'\n'}
                    {'  '}{'}'}{'\n'}
                    {'}'}
                  </code>
                </pre>
              </div>
            </div>

            {/* Floating Tech Badges */}
            <div className="floating-badge badge-dotnet">
              <SiDotnet size={20} color="#a855f7" />
              <span>ASP.NET Core</span>
            </div>

            <div className="floating-badge badge-csharp">
              <TbBrandCSharp size={22} color="#6366f1" />
              <span>C# Language</span>
            </div>

            <div className="floating-badge badge-react">
              <SiReact size={20} color="#38bdf8" />
              <span>React.js</span>
            </div>

            <div className="floating-badge badge-sql">
              <FaDatabase size={16} color="#34d399" />
              <span>SQL Server</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;