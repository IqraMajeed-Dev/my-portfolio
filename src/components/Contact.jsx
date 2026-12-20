import React, { useState } from "react";
import "./Contact.css";
import { FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaGithub, FaPaperPlane, FaCheckCircle } from "react-icons/fa";
import { Mail, Phone, MessageSquare, Send } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 4000);
  };

  return (
    <section id="contact" className="contact">
      <h2 className="section-title">Get In Touch</h2>
      <p className="section-subtitle">
        Have a project, job opportunity, or inquiry? Feel free to reach out directly.
      </p>

      <div className="contact-grid">
        {/* Left Column: Contact Cards */}
        <div className="contact-info">
          <div className="contact-card">
            <div className="contact-icon-bg">
              <FaEnvelope size={20} />
            </div>
            <div>
              <h4>Email Me</h4>
              <a href="mailto:iqramajeed.dev@gmail.com" className="contact-link">
                iqramajeed.dev@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-icon-bg">
              <FaMapMarkerAlt size={20} />
            </div>
            <div>
              <h4>Location</h4>
              <p className="contact-text">Lahore, Punjab, Pakistan</p>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-icon-bg">
              <FaLinkedin size={20} />
            </div>
            <div>
              <h4>LinkedIn</h4>
              <a 
                href="https://www.linkedin.com/in/iqra-majeed-dev" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="contact-link"
              >
                linkedin.com/in/iqra-majeed-dev
              </a>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-icon-bg">
              <FaGithub size={20} />
            </div>
            <div>
              <h4>GitHub</h4>
              <a 
                href="https://github.com/iqramajeed-dev" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="contact-link"
              >
                github.com/iqramajeed-dev
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Form */}
        <div className="contact-form-wrapper">
          {isSubmitted ? (
            <div className="success-state">
              <FaCheckCircle size={48} color="#10b981" />
              <h3>Message Sent Successfully!</h3>
              <p>Thank you for reaching out. I'll get back to you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="e.g. John Doe"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="e.g. john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="e.g. Project Opportunity / .NET Role"
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary submit-btn">
                <Send size={16} /> Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;