import React, { useState } from "react";
import "./Projects.css";
import {
  FaUtensils,
  FaTachometerAlt,
  FaBrain,
  FaGraduationCap,
  FaCloudSun,
  FaCheckSquare,
  FaComments,
  FaBuilding,
  FaConciergeBell,
  FaShoppingBag,
  FaClock,
  FaChalkboardTeacher,
  FaExternalLinkAlt
} from "react-icons/fa";
import { SiDotnet } from "react-icons/si";

const baseUrl = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

const allProjects = [
  {
    id: 3,
    title: "Leading Facilities Company – Corporate Website",
    category: "react",
    categoryLabel: "Next.js",
    date: "Apr 2026 – Present",
    description: "Corporate website for Leading Facilities Company (LEFCO), a facilities management and modular spaces provider. Features a dynamic project showcase, services, blog, bilingual support, and a complete admin panel to manage website content and business information through a centralized backend.",
    image: `${baseUrl}projects/leading-facilities.jpg`,
    live: "https://leadingfacilities.com/",
    tech: ["Next.js", "React.js", "JavaScript", "Bootstrap"],
    icon: <FaBuilding />,
    featured: true
  },
  {
    id: 4,
    title: "ModxHome – Modular Spaces Website",
    category: "react",
    categoryLabel: "Next.js",
    date: "Apr 2026 – Present",
    description: "Marketing website for ModxHome, a modular and prefab space provider for offices, homes, and commercial projects. Showcases modular solutions, the project process, completed builds, and a \"Start a Project\" inquiry flow, backed by an admin panel for managing website content.",
    image: `${baseUrl}projects/modxhome.jpg`,
    live: "https://modxhome.com/",
    tech: ["Next.js", "React.js", "JavaScript", "Bootstrap"],
    icon: <FaConciergeBell />,
    featured: true
  },
  {
    id: 1,
    title: "ChatsGate – WhatsApp CRM & Marketing Automation",
    category: "dotnet",
    categoryLabel: ".NET / C#",
    date: "Apr 2026 – Present",
    description: "Full-stack WhatsApp CRM platform built with ASP.NET Core MVC and Node.js. Features contact management, bulk messaging campaigns, personalized message templates, QR-based multi-session authentication, automated reconnection, and webhook/API integration.",
    image: `${baseUrl}projects/chatsgate.jpg`,
    tech: ["C#", "ASP.NET Core MVC", "Node.js", "Express.js", "WhatsApp Web.js", "SQL Server", "REST APIs"],
    icon: <FaComments />,
    featured: true
  },
  {
    id: 2,
    title: "IEHSAS – Corporate Website & CMS",
    category: "dotnet",
    categoryLabel: ".NET / C#",
    date: "Apr 2026 – Present",
    description: "Dynamic corporate website with a custom Content Management System for managing services, training programs, courses, team members, pricing, and testimonials. Includes SEO settings and online certificate verification functionality.",
    image: `${baseUrl}projects/iehsas.jpg`,
    tech: ["C#", "ASP.NET Core MVC", "EF Core", "SQL Server", "JavaScript", "Bootstrap"],
    icon: <FaBuilding />,
    featured: true
  },
  {
    id: 14,
    title: "H-R Traders – Tech Accessories E-Commerce Store",
    category: "react",
    categoryLabel: "Next.js",
    date: "Apr 2026 – Present",
    description: "E-commerce store for H-R Traders, a Lahore-based tech accessories retailer. Features a product catalog for laptop bags, skins, accessories, and protectors with search, wishlist, cart, and checkout with cash-on-delivery and nationwide shipping options.",
    image: `${baseUrl}projects/hr-traders.jpg`,
    live: "https://hrtraderslhr.com/",
    tech: ["Next.js", "React.js", "JavaScript", "E-commerce"],
    icon: <FaShoppingBag />,
    featured: true
  },
  {
    id: 15,
    title: "PTMS & LMS – Paperless Time & Learning Management",
    category: "dotnet",
    categoryLabel: ".NET / C#",
    date: "Apr 2026 – Present",
    description: "Integrated paperless platform combining a Paperless Time Management System (PTMS) and a Learning Management System (LMS). PTMS digitizes timesheets, attendance check-in, leave requests, and approval workflows, while LMS manages course assignments, learning paths, and progress tracking.",
    image: `${baseUrl}projects/ptms-lms.jpg`,
    tech: ["C#", "ASP.NET Core MVC", "EF Core", "SQL Server", "JavaScript", "Bootstrap"],
    icon: <FaClock />,
    featured: true
  },
  {
    id: 5,
    title: "AVTTI – Educational Website & LMS",
    category: "dotnet",
    categoryLabel: ".NET / C#",
    date: "Apr 2026 – Present",
    description: "Educational platform with dynamic course management, student enrollment, online learning resources, and training programs. Includes administrative functionality for managing academic content and student learning activities.",
    image: `${baseUrl}projects/avtti.jpg`,
    tech: ["C#", "ASP.NET Core MVC", "EF Core", "SQL Server", "JavaScript", "Bootstrap"],
    icon: <FaChalkboardTeacher />,
    featured: true
  },
  {
    id: 6,
    title: "ASP.NET Core E-Commerce MVC Platform",
    category: "dotnet",
    categoryLabel: ".NET / C#",
    date: "Apr 2026 – Jun 2026",
    description: "Enterprise full-stack e-commerce web application engineered with ASP.NET Core MVC & C#. Features role-based user authentication (ASP.NET Identity), dynamic product catalog, shopping cart state, EF Core database operations with SQL Server, and Repository Pattern architecture.",
    image: `${baseUrl}projects/ecommerce-dotnet.jpg`,
    tech: ["C#", "ASP.NET Core MVC", "EF Core", "SQL Server", "Bootstrap 5", "Identity Auth"],
    icon: <SiDotnet />,
    featured: false
  },
  {
    id: 7,
    title: "FEASTFLOW – Food Ordering Platform",
    category: "fullstack",
    categoryLabel: "Django & React",
    date: "May 2025 – Jun 2025",
    description: "Full-stack food ordering ecosystem with separate customer and admin web dashboards built in React.js, cross-platform mobile client built in Flutter, powered by a scalable Django REST Framework API hosted on AWS.",
    image: `${baseUrl}projects/feastflow.jpg`,
    tech: ["React.js", "Flutter", "Django REST", "AWS", "MySQL"],
    icon: <FaUtensils />,
    featured: false
  },
  {
    id: 8,
    title: "Property & Lead Management System",
    category: "fullstack",
    categoryLabel: "Full Stack",
    date: "Jul 2025 – Aug 2025",
    description: "Interactive real estate lead management dashboard to monitor property listings, sales pipelines, client data, and status metrics. Built with React.js frontend and Django REST APIs featuring role-based access control.",
    image: `${baseUrl}projects/lead-dashboard.jpg`,
    tech: ["React.js", "Django", "REST APIs", "Tailwind CSS", "Chart.js"],
    icon: <FaTachometerAlt />,
    featured: false
  },
  {
    id: 9,
    title: "Sunday AI Chatbot Platform",
    category: "mobile-ai",
    categoryLabel: "AI & React",
    date: "Nov 2025 – Dec 2025",
    description: "Interactive AI Chatbot web interface built in React.js with OpenAI API integration. Features proxy server routing for API key security, real-time message streaming, and conversation memory state.",
    image: `${baseUrl}projects/sunday-ai.jpg`,
    tech: ["React.js", "OpenAI API", "Node Proxy", "Tailwind CSS"],
    icon: <FaBrain />,
    featured: false
  },
  {
    id: 10,
    title: "UOL CGPA Calculator Utility",
    category: "react",
    categoryLabel: "React.js",
    date: "Jul 2025 – Aug 2025",
    description: "Custom student CGPA calculator app for University of Lahore students. Calculates instant semester GPA and cumulative CGPA based on course credit hours, letter grades, and GPA scale rules.",
    image: `${baseUrl}projects/cgpa-calc.jpg`,
    live: "https://iqra-cgpa-calculator3.vercel.app/",
    tech: ["React.js", "JavaScript", "CSS3", "State Management"],
    icon: <FaGraduationCap />,
    featured: false
  },
  {
    id: 11,
    title: "Study Buddy Hub",
    category: "react",
    categoryLabel: "React.js",
    date: "Jan 2026 – Feb 2026",
    description: "Collaborative student dashboard featuring note sharing, study group creation, discussion boards, and task tracking built with React.js and responsive CSS.",
    image: `${baseUrl}projects/study-buddy.jpg`,
    tech: ["React.js", "JavaScript", "CSS Grid", "Responsive Design"],
    icon: <FaGraduationCap />,
    featured: false
  },
  {
    id: 12,
    title: "Weather Scope App",
    category: "react",
    categoryLabel: "React.js",
    date: "Mar 2025 – Apr 2025",
    description: "Real-time weather application connecting to external OpenWeather APIs. Provides live weather metrics, multi-day forecasts, atmospheric pressure, and city search filters.",
    image: `${baseUrl}projects/weather-scope.jpg`,
    tech: ["React.js", "OpenWeather API", "REST API", "CSS3"],
    icon: <FaCloudSun />,
    featured: false
  },
  {
    id: 13,
    title: "Todo Task Manager",
    category: "fullstack",
    categoryLabel: "Full Stack",
    date: "Jan 2025 – Feb 2025",
    description: "Full-stack task management application with React.js frontend and Django backend REST API. Features complete CRUD task lifecycle, user profile preferences, and task completion metrics.",
    image: `${baseUrl}projects/todo-app.jpg`,
    tech: ["React.js", "Django REST", "SQLite/MySQL", "CSS3"],
    icon: <FaCheckSquare />,
    featured: false
  }
];

const Categories = [
  { key: "all", label: "All Projects" },
  { key: "dotnet", label: "ASP.NET Core & C#" },
  { key: "fullstack", label: "Full Stack & Django" },
  { key: "react", label: "React.js / Next.js Apps" },
  { key: "mobile-ai", label: "AI & Mobile" },
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects = activeCategory === "all"
    ? allProjects
    : allProjects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="projects">
      <h2 className="section-title">Key Projects &amp; Work</h2>
      <p className="section-subtitle">
        A selection of backend C# / ASP.NET applications, full-stack portals, and interactive React web solutions.
      </p>

      {/* Category Filter Tabs */}
      <div className="category-tabs">
        {Categories.map((cat) => (
          <button
            key={cat.key}
            className={`tab-btn ${activeCategory === cat.key ? "active" : ""}`}
            onClick={() => setActiveCategory(cat.key)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="projects-grid">
        {filteredProjects.map((proj) => (
          <div key={proj.id} className={`project-card ${proj.category === "dotnet" ? "dotnet-card" : ""}`}>
            {/* Image Preview Banner */}
            <div className="project-image-wrapper">
              <img src={proj.image} alt={proj.title} className="project-img" />
              <span className="cat-badge">{proj.categoryLabel}</span>
            </div>

            {/* Content Body */}
            <div className="project-body">
              <div className="project-header">
                <span className="project-icon">{proj.icon}</span>
                <h3 className="project-title">{proj.title}</h3>
              </div>

              <span className="project-date">{proj.date}</span>
              <p className="project-desc">{proj.description}</p>

              <div className="tech-pills">
                {proj.tech.map((t, i) => (
                  <span key={i} className="tech-tag">
                    {t}
                  </span>
                ))}
              </div>

              {proj.live && (
                <a
                  href={proj.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-live-link"
                >
                  <FaExternalLinkAlt size={12} /> View Live Site
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;