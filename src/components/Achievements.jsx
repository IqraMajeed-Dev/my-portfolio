import React, { useState } from "react";
import "./Achievements.css";
import { FaAward, FaDatabase } from "react-icons/fa";
import { SiDotnet } from "react-icons/si";
import { Trophy, ShieldCheck, ChevronLeft, ChevronRight, ExternalLink, Eye, X } from "lucide-react";

const baseUrl = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

const certificates = [
  {
    id: 1,
    title: "SEO (Search Engine Optimization)",
    organization: "DigiSkills Training Program (Ministry of IT & Telecom / Ignite / VU)",
    issueDate: "Issued Jul 2026",
    certId: "Certificate ID: R6JAFJ2MK",
    link: "https://digiskills.pk/verify",
    image: `${baseUrl}certificates/digiskills_seo.png`,
    tags: ["SEO", "Digital Marketing", "Web Analytics"],
    hasImage: true
  },
  {
    id: 2,
    title: "ASP.NET Core & C# Enterprise Architecture",
    organization: "HexaLabs Technologies / Professional .NET",
    issueDate: "Issued Jun 2026",
    certId: "Verified Internship Certification",
    link: "#",
    tags: ["C#", "ASP.NET Core", "EF Core", "SQL Server"],
    hasImage: false
  },
  {
    id: 3,
    title: "AI Agents & Agentic AI Architecture",
    organization: "Professional Certification",
    issueDate: "Issued Mar 2026",
    certId: "Credential Verified",
    link: "#",
    tags: ["AI Agents", "Python", "LLM Pipelines"],
    hasImage: false
  },
  {
    id: 4,
    title: "Python for Everybody Specialization",
    organization: "Coursera / University of Michigan",
    issueDate: "Issued 2025",
    certId: "Credential ID: Coursera-UMich",
    link: "https://drive.google.com/file/d/1e3_VJbV3-eoUXPHLgJJi3h9ruxHxFfQK/view?usp=drive_link",
    tags: ["Python", "Data Structures", "Web Scraping"],
    hasImage: false
  },
  {
    id: 5,
    title: "Full Stack Web Development Certification",
    organization: "The University of Lahore (UOL)",
    issueDate: "Issued 2025",
    certId: "Academic Certification",
    link: "https://drive.google.com/file/d/1wudakuzS29dAfXOsXg4uBjYFUR1R5Fcn/view?usp=drive_link",
    tags: ["Full Stack", "React.js", "REST APIs"],
    hasImage: false
  }
];

const Achievements = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? certificates.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === certificates.length - 1 ? 0 : prev + 1));
  };

  const getCardClass = (index) => {
    const total = certificates.length;
    if (index === currentIndex) return "cert-card active";
    if (index === (currentIndex - 1 + total) % total) return "cert-card prev";
    if (index === (currentIndex + 1) % total) return "cert-card next";
    return "cert-card hidden";
  };

  return (
    <section id="achievements" className="achievements">
      <h2 className="section-title">Achievements &amp; Certificates</h2>
      <p className="section-subtitle">
        Professional development certifications, academic standing, and performance milestones.
      </p>

      {/* Stats Counter Cards */}
      <div className="stats-grid">
        <div className="stat-box">
          <div className="stat-icon-bg">
            <FaAward size={22} />
          </div>
          <div className="stat-number">4+</div>
          <div className="stat-label">Software Internships</div>
        </div>

        <div className="stat-box dotnet-stat">
          <div className="stat-icon-bg">
            <SiDotnet size={26} />
          </div>
          <div className="stat-number">8+</div>
          <div className="stat-label">.NET &amp; Web Projects</div>
        </div>

        <div className="stat-box">
          <div className="stat-icon-bg">
            <FaDatabase size={22} />
          </div>
          <div className="stat-number">100+</div>
          <div className="stat-label">RESTful APIs Built</div>
        </div>

        <div className="stat-box">
          <div className="stat-icon-bg">
            <Trophy size={24} />
          </div>
          <div className="stat-number">Top</div>
          <div className="stat-label">Intern Performance</div>
        </div>
      </div>

      {/* 3D Carousel Stage */}
      <div className="carousel-stage-wrapper">
        <button className="carousel-arrow prev-arrow" onClick={prevSlide} aria-label="Previous Certificate">
          <ChevronLeft size={22} />
        </button>

        <div className="carousel-stage">
          {certificates.map((cert, index) => {
            const cardState = getCardClass(index);
            return (
              <div 
                key={cert.id} 
                className={cardState}
                onClick={() => setCurrentIndex(index)}
              >
                <div className="cert-card-inner">
                  <div className="cert-header">
                    <span className="cert-org-badge">{cert.organization}</span>
                    <ShieldCheck size={20} className="shield-icon" />
                  </div>

                  <h3 className="cert-card-title">{cert.title}</h3>
                  <span className="cert-issue-date">{cert.issueDate}</span>

                  <div className="cert-tags-row">
                    {cert.tags.map((t, idx) => (
                      <span key={idx} className="cert-tag">{t}</span>
                    ))}
                  </div>

                  {cert.hasImage && (
                    <button 
                      className="view-cert-img-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedImage(cert.image);
                      }}
                    >
                      <Eye size={14} /> View Certificate Doc
                    </button>
                  )}

                  <div className="cert-card-footer">
                    {cert.link && cert.link !== "#" ? (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="show-credential-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink size={14} /> Show credential
                      </a>
                    ) : (
                      <span className="verified-label">
                        <ShieldCheck size={14} /> Verified Credential
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button className="carousel-arrow next-arrow" onClick={nextSlide} aria-label="Next Certificate">
          <ChevronRight size={22} />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="carousel-pagination">
        {certificates.map((_, idx) => (
          <span 
            key={idx} 
            className={`pagination-dot ${idx === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(idx)}
          />
        ))}
      </div>

      {/* Certificate Document Viewer Modal */}
      {selectedImage && (
        <div className="cert-modal-backdrop" onClick={() => setSelectedImage(null)}>
          <div className="cert-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="cert-modal-close" onClick={() => setSelectedImage(null)}>
              <X size={20} />
            </button>
            <img src={selectedImage} alt="DigiSkills Certificate" className="cert-full-img" />
          </div>
        </div>
      )}
    </section>
  );
};

export default Achievements;