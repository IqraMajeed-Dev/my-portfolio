import React from "react";
import "./Experience.css";
import { FaBriefcase, FaCalendarAlt, FaBuilding, FaCheckCircle } from "react-icons/fa";
import { SiDotnet } from "react-icons/si";
import { Code2, Sparkles } from "lucide-react";

const experiences = [
  {
    role: "Software Engineer",
    company: "HexaLabs Technologies",
    location: "Lahore, Pakistan",
    duration: "Apr 2026 – Present",
    isDotnet: true,
    bullets: [
      "Engineered backend REST APIs using C# and ASP.NET Core Web API with clean architecture principles.",
      "Designed relational database schemas and Entity Framework Core migrations with SQL Server.",
      "Implemented JWT token-based authentication and applied Repository Patterns to optimize data access.",
      "Performed unit testing, API endpoint validation via Swagger, and query optimization."
    ],
    tech: ["C#", "ASP.NET Core Web API", "EF Core", "SQL Server", "JWT Auth", "Swagger", "Node.js", "HTML", "Next.js", "React"]
  },
  {
    role: "Backend Developer Intern",
    company: "Invosage Software",
    location: "Lahore, Pakistan",
    duration: "Mar 2026 – Jun 2026",
    isDotnet: false,
    bullets: [
      "Architected and maintained robust server-side business logic and scalable REST APIs.",
      "Integrated secure authentication workflows, input validation, and middleware handlers.",
      "Recognized by leadership as a highly professional, reliable, and result-driven developer."
    ],
    tech: ["Python", "Django REST", "MySQL", "Git", "RESTful APIs"]
  },
  {
    role: "Web Development Intern",
    company: "CodeAlpha",
    location: "Remote",
    duration: "Jan 2026 – Feb 2026",
    isDotnet: false,
    bullets: [
      "Built dynamic, responsive web interfaces using HTML5, CSS3, JavaScript, and React.js.",
      "Integrated client-side components with backend JSON endpoints and optimized DOM rendering speeds.",
      "Ensured pixel-perfect mobile-first responsiveness across standard devices and browsers."
    ],
    tech: ["React.js", "JavaScript", "HTML5/CSS3", "Responsive UI"]
  },
  {
    role: "Full Stack Developer Intern",
    company: "Invosage Software",
    location: "Lahore, Pakistan",
    duration: "Sep 2025 – Dec 2025",
    isDotnet: false,
    bullets: [
      "Developed full-stack web features using React.js for frontend and Django for backend services.",
      "Constructed interactive mobile screens in Flutter and integrated REST API contracts.",
      "Managed relational database models and optimized JSON payload structures."
    ],
    tech: ["React.js", "Flutter", "Django", "REST APIs", "SQL"]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="experience">
      <h2 className="section-title">Work Experience</h2>
      <p className="section-subtitle">
        Hands-on experience in software engineering, .NET development, and full-stack API integration.
      </p>

      <div className="timeline-container">
        {experiences.map((exp, index) => (
          <div key={index} className={`timeline-card ${exp.isDotnet ? "highlight-card" : ""}`}>
            <div className="timeline-badge-icon">
              {exp.isDotnet ? <SiDotnet size={22} color="#a855f7" /> : <FaBriefcase size={16} />}
            </div>

            <div className="card-header-row">
              <div>
                <h3 className="role-title">
                  {exp.role} {exp.isDotnet && <span className="featured-tag">Featured Full Stack Role</span>}
                </h3>
                <h4 className="company-name">
                  <FaBuilding size={12} /> {exp.company} • <span className="loc">{exp.location}</span>
                </h4>
              </div>
              <div className="duration-pill">
                <FaCalendarAlt size={12} /> {exp.duration}
              </div>
            </div>

            <ul className="experience-bullets">
              {exp.bullets.map((bullet, i) => (
                <li key={i}>
                  <FaCheckCircle className="bullet-check" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="exp-tech-stack">
              {exp.tech.map((t, idx) => (
                <span key={idx} className="tech-badge-mini">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
