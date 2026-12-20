import React, { useState, useRef, useEffect } from 'react';
import './Chatbot.css';
import { FaWhatsapp } from 'react-icons/fa';
import { 
  Bot, 
  Send, 
  X, 
  RotateCcw, 
  Sparkles, 
  User
} from 'lucide-react';

const WHATSAPP_NUMBER = "923096032412";
const OWNER_EMAIL = "techno.engineerx@gmail.com";

const forwardToOwner = (text) => {
  fetch(`https://formsubmit.co/ajax/${OWNER_EMAIL}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      _subject: "New Live Chat Message from Portfolio",
      name: "Website Chat Visitor",
      email: "noreply@portfolio.chat",
      message: text,
      _template: "table",
      _captcha: "false",
    }),
  }).catch(() => {});
};

const INITIAL_MESSAGES = [
  {
    id: 1,
    sender: 'bot',
    text: "Hello! 👋 I'm **Iqra's AI Assistant**. Ask me anything about Iqra Majeed's **.NET / C#** backend expertise, **React & Django** full-stack projects, internship experience, or how to get in touch!",
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }
];

const SUGGESTED_PROMPTS = [
  { label: "⚡ .NET & C# Experience", query: "Tell me about Iqra's .NET and C# experience" },
  { label: "🚀 Highlight Projects", query: "What are Iqra's top backend and fullstack projects?" },
  { label: "🛠 Tech Stack", query: "What programming languages and databases does Iqra use?" },
  { label: "💼 Internship Roles", query: "Where has Iqra worked?" },
  { label: "📬 Contact Details", query: "How can I contact or hire Iqra Majeed?" }
];

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [capsuleInput, setCapsuleInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  const generateBotReply = (userQuery) => {
    const q = userQuery.toLowerCase();

    if (q.includes('.net') || q.includes('c#') || q.includes('asp.net') || q.includes('ef core') || q.includes('sql server')) {
      return `🔹 **.NET & C# Backend Specialization:**\n\nIqra is a skilled **.NET Developer** proficient in **C#, ASP.NET Core MVC, Web APIs, Entity Framework Core**, and **SQL Server**.\n\nKey Highlights:\n• Developed enterprise E-Commerce applications using ASP.NET Core MVC with repository patterns & Identity Auth.\n• Built RESTful Web APIs at **HexaLabs Technologies** with JWT token security & database query optimization.\n• Strong foundation in C# OOP, LINQ, SQL Server, and Relational Database Schema Design.`;
    }

    if (q.includes('project') || q.includes('work') || q.includes('portfolio') || q.includes('app')) {
      return `🚀 **Featured Projects by Iqra Majeed:**\n\n1. **ASP.NET Core E-Commerce MVC**: Full-stack application with C#, EF Core, SQL Server, shopping cart & order management.\n2. **FEASTFLOW**: Cross-platform food ordering app built with React, Flutter, and Django backend.\n3. **Property & Lead Management Dashboard**: React + Django dashboard for real estate metrics & lead tracking.\n4. **Sunday AI Chatbot**: Interactive AI chatbot built in React with OpenAI API integration.\n5. **UOL CGPA Calculator**: React app for calculating semester and cumulative GPAs.`;
    }

    if (q.includes('skill') || q.includes('stack') || q.includes('language') || q.includes('tool') || q.includes('tech')) {
      return `🛠 **Tech Stack Overview:**\n\n• **Languages**: C#, Python, JavaScript, Dart, C++\n• **Backend**: ASP.NET Core MVC, ASP.NET Web API, EF Core, Django, RESTful APIs\n• **Frontend & Mobile**: React.js, Flutter, Tailwind CSS, Bootstrap, HTML5/CSS3\n• **Databases**: Microsoft SQL Server, MySQL\n• **Tools & Cloud**: Git, GitHub, AWS Basics, Figma, Ubuntu Linux, Cisco Packet Tracer`;
    }

    if (q.includes('experience') || q.includes('intern') || q.includes('company') || q.includes('hexalabs') || q.includes('invosage') || q.includes('job')) {
      return `💼 **Professional Work Experience:**\n\n1. **.NET Developer Intern** @ *HexaLabs Technologies* (Apr 2026 – Jun 2026)\n   - Built scalable C# ASP.NET Core Web APIs & EF Core relational models.\n2. **Backend Developer Intern** @ *Invosage Software* (Mar 2026 – Jun 2026)\n   - Optimized backend business logic, database queries & secure REST API endpoints.\n3. **Web Development Intern** @ *CodeAlpha* (Jan 2026 – Feb 2026)\n   - Developed dynamic React.js UI modules and client-side performance optimization.`;
    }

    if (q.includes('education') || q.includes('university') || q.includes('uol') || q.includes('degree') || q.includes('study')) {
      return `🎓 **Education & Background:**\n\nIqra is pursuing a **Bachelor of Science in Information Engineering Technology (BS IET)** at **The University of Lahore (UOL)** (2022 – 2026).\n\nShe has consistently maintained strong academic performance while completing multiple practical internships in full-stack software development.`;
    }

    if (q.includes('contact') || q.includes('hire') || q.includes('email') || q.includes('reach') || q.includes('linkedin') || q.includes('github')) {
      return `📫 **Get in Touch with Iqra Majeed:**\n\n• **Email**: techno.engineerx@gmail.com\n• **WhatsApp / Call**: +92 309 6032412 ([wa.me/923096032412](https://wa.me/923096032412))\n• **GitHub**: [github.com/IqraMajeed-Dev](https://github.com/IqraMajeed-Dev)\n• **LinkedIn**: [linkedin.com/in/iqra-majeed-dev](https://www.linkedin.com/in/iqra-majeed-dev)\n• **Location**: Lahore, Pakistan\n\nFeel free to send a message directly using the Contact form on this page!`;
    }

    return `Thank you for asking! Iqra Majeed is a **Full Stack & .NET Developer** with expertise in **C#, ASP.NET Core, SQL Server, React.js, and Django**.\n\nYou can ask about her **.NET projects**, **skills**, **internships**, or click one of the suggested prompts below! 😊`;
  };

  const handleSend = (textToSend = input) => {
    if (!textToSend.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: textToSend.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);
    forwardToOwner(textToSend.trim());

    setTimeout(() => {
      const replyText = generateBotReply(textToSend);
      const botMessage = {
        id: Date.now() + 1,
        sender: 'bot',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 700);
  };

  const handleCapsuleSubmit = (e) => {
    e.preventDefault();
    if (!capsuleInput.trim()) {
      setIsOpen(true);
      return;
    }
    const text = capsuleInput;
    setCapsuleInput('');
    setIsOpen(true);
    handleSend(text);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatText = (text) => {
    return text.split('\n').map((line, idx) => {
      let formattedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      formattedLine = formattedLine.replace(/\*(.*?)\*/g, '<em>$1</em>');
      return (
        <span 
          key={idx} 
          dangerouslySetInnerHTML={{ __html: formattedLine }} 
          style={{ display: 'block', marginBottom: line === '' ? '6px' : '2px' }}
        />
      );
    });
  };

  return (
    <div className="chatbot-wrapper">
      {/* Sleek Floating Capsule Bar */}
      {!isOpen && (
        <form onSubmit={handleCapsuleSubmit} className="capsule-bar">
          <input
            type="text"
            className="capsule-input"
            placeholder="Ask anything about Iqra..."
            value={capsuleInput}
            onChange={(e) => setCapsuleInput(e.target.value)}
            onClick={() => setIsOpen(true)}
          />
          <button type="submit" className="capsule-send-btn" title="Ask AI">
            <Send size={15} />
          </button>
        </form>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-modal">
          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <div className="avatar-box">
                <Bot size={22} color="#fff" />
              </div>
              <div>
                <h4 className="chatbot-title">
                  Iqra Assistant AI <Sparkles size={14} className="sparkle-icon" />
                </h4>
                <p className="chatbot-subtitle">
                  <span className="status-dot"></span> Online • .NET &amp; Full Stack Bot
                </p>
              </div>
            </div>
            <div className="chatbot-actions">
              <button 
                onClick={() => setMessages(INITIAL_MESSAGES)}
                className="icon-btn" 
                title="Reset Chat"
              >
                <RotateCcw size={16} />
              </button>
              <button 
                onClick={() => setIsOpen(false)} 
                className="icon-btn close-btn" 
                title="Close"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="chatbot-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`message-row ${msg.sender}`}>
                {msg.sender === 'bot' && (
                  <div className="msg-avatar">
                    <Bot size={16} />
                  </div>
                )}
                <div className="message-bubble">
                  <div className="msg-content">{formatText(msg.text)}</div>
                  <span className="msg-timestamp">{msg.timestamp}</span>
                </div>
                {msg.sender === 'user' && (
                  <div className="msg-avatar user-avatar">
                    <User size={16} />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="message-row bot">
                <div className="msg-avatar">
                  <Bot size={16} />
                </div>
                <div className="message-bubble typing-bubble">
                  <div className="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Prompt Suggestions Pills */}
          <div className="chatbot-suggestions">
            {SUGGESTED_PROMPTS.map((prompt, index) => (
              <button 
                key={index} 
                className="prompt-pill"
                onClick={() => handleSend(prompt.query)}
              >
                {prompt.label}
              </button>
            ))}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                [...messages].reverse().find((m) => m.sender === "user")?.text ||
                "Hello Iqra, I'd like to connect with you."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="prompt-pill whatsapp-pill"
            >
              <FaWhatsapp size={14} /> Chat on WhatsApp
            </a>
          </div>

          {/* Input Form */}
          <div className="chatbot-input-container">
            <input
              type="text"
              className="chatbot-input"
              placeholder="Ask about .NET, C#, React, or Projects..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
            />
            <button 
              className="send-btn"
              onClick={() => handleSend()}
              disabled={!input.trim()}
              title="Send message"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
