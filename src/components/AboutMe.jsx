import React from "react";
import "./AboutMe.css";
import {
  FaHtml5,
  FaReact,
  FaPython,
  FaAws,
  FaGitAlt,
  FaNetworkWired,
  FaDatabase,
  FaServer,
  FaMobileAlt,
  FaLaptopCode,
  FaGraduationCap,
  FaLayerGroup
} from "react-icons/fa";
import {
  SiDjango,
  SiFlutter,
  SiMysql,
  SiJavascript,
  SiCplusplus,
  SiFigma,
  SiTailwindcss,
  SiDart,
  SiUbuntu,
  SiDotnet,
  SiBootstrap
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import { Code2, Cpu, Wrench } from "lucide-react";

const skillCategories = [
  {
    category: ".NET & Backend Engineering",
    icon: <FaServer />,
    skills: [
      { name: "C# Language", icon: <TbBrandCSharp />, level: "Advanced" },
      { name: "ASP.NET Core MVC", icon: <SiDotnet />, level: "Advanced" },
      { name: "ASP.NET Web API", icon: <SiDotnet />, level: "Advanced" },
      { name: "EF Core & LINQ", icon: <FaDatabase />, level: "Intermediate" },
      { name: "SQL Server", icon: <FaDatabase />, level: "Advanced" },
      { name: "RESTful APIs", icon: <FaLaptopCode />, level: "Advanced" },
    ]
  },
  {
    category: "Frontend & Mobile Stack",
    icon: <FaLaptopCode />,
    skills: [
      { name: "React.js", icon: <FaReact />, level: "Advanced" },
      { name: "Flutter", icon: <SiFlutter />, level: "Intermediate" },
      { name: "Dart", icon: <SiDart />, level: "Intermediate" },
      { name: "JavaScript", icon: <SiJavascript />, level: "Advanced" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, level: "Advanced" },
      { name: "Bootstrap", icon: <SiBootstrap />, level: "Advanced" },
    ]
  },
  {
    category: "Python & Fullstack Frameworks",
    icon: <FaPython />,
    skills: [
      { name: "Python", icon: <FaPython />, level: "Advanced" },
      { name: "Django", icon: <SiDjango />, level: "Advanced" },
      { name: "Django REST", icon: <SiDjango />, level: "Advanced" },
      { name: "C++", icon: <SiCplusplus />, level: "Academic" },
    ]
  },
  {
    category: "Databases, Cloud & Tools",
    icon: <Wrench />,
    skills: [
      { name: "MySQL", icon: <SiMysql />, level: "Intermediate" },
      { name: "Git & GitHub", icon: <FaGitAlt />, level: "Advanced" },
      { name: "AWS Basics", icon: <FaAws />, level: "Basic" },
      { name: "UI/UX Figma", icon: <SiFigma />, level: "Intermediate" },
      { name: "Ubuntu Linux", icon: <SiUbuntu />, level: "Intermediate" },
      { name: "Cisco Networking", icon: <FaNetworkWired />, level: "Academic" },
    ]
  }
];

const AboutMe = () => {
  return (
    <section className="about" id="about">
      <h2 className="section-title">About Me &amp; Skills</h2>

      <div className="about-grid">
        {/* Left Column: Bio Card */}
        <div className="bio-card">
          <div className="bio-header">
            <div className="degree-icon">
              <FaGraduationCap size={28} />
            </div>
            <div>
              <h3>BS Information Engineering Technology</h3>
              <p className="university-name">The University of Lahore (UOL) • 2022 – 2026</p>
            </div>
          </div>

          <div className="bio-text">
            <p>
              I'm <strong>Iqra Majeed</strong>, a dedicated <strong>Full Stack Developer</strong> pursuing my degree at the University of Lahore. My technical focus centers around enterprise backend development with <strong>C# and ASP.NET Core</strong>, alongside modern frontend frameworks like <strong>React.js</strong> and <strong>Django</strong>.
            </p>
            <p>
              Through internships at software agencies like <i>HexaLabs Technologies</i> and <i>Invosage Software</i>, I've built scalable Web APIs, integrated Entity Framework Core with SQL Server databases, and created dynamic client portals.
            </p>
            <p>
              I pride myself on writing <strong>clean, maintainable C# code</strong>, designing efficient database schemas, and adhering to modern architectural principles such as the <b>Repository Pattern</b> and <b>Dependency Injection</b>.
            </p>
          </div>

          <div className="highlights-pills">
            <span className="pill">⚡ C# &amp; ASP.NET Core</span>
            <span className="pill">💾 SQL Server &amp; EF Core</span>
            <span className="pill">⚛️ React.js &amp; Tailwind</span>
            <span className="pill">🐍 Python &amp; Django</span>
          </div>
        </div>

        {/* Right Column: Categorized Technical Skills */}
        <div className="skills-container">
          {skillCategories.map((cat, idx) => (
            <div key={idx} className="skill-cat-card">
              <div className="cat-title">
                <span className="cat-icon">{cat.icon}</span>
                <h4>{cat.category}</h4>
              </div>
              <div className="skills-chip-grid">
                {cat.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="skill-badge">
                    <span className="skill-icon">{skill.icon}</span>
                    <span className="skill-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
