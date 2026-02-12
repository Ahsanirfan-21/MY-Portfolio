import React from 'react';
import './App.css';
import packproImg from './assets/image1.png'; 

function App() {
  const projects = [
    {
      id: 1,
      title: "PACKPRO TRAVEL ENGINE",
      category: "SaaS Solution / Frontend Architecture",
      desc: "An enterprise-grade travel engine featuring real-time booking, complex state-driven filters, and high-performance UI components.",
      img: packproImg, 
      link: "https://demo-link.com",
      tech: ["React", "Redux", "Framer Motion"]
    }
  ];

  const experience = [
    {
      role: "Lead Frontend Engineer",
      company: "Marketplace Solutions",
      duration: "Jan 2023 - Present",
      desc: "Architecting scalable UI systems for global marketplaces, optimizing web performance by 40%, and leading a team of frontend developers."
    },
    {
      role: "Senior UI/UX Architect",
      company: "Digital Agency",
      duration: "Jun 2021 - Dec 2022",
      desc: "Designed and implemented pixel-perfect design systems for high-traffic fintech applications."
    }
  ];

  return (
    <div className="main-wrapper">
      {/* Premium Navbar */}
      <nav className="navbar">
        <div className="nav-content">
          <a href="#" className="logo">AHSAN<span className="red-text">.</span>DEV</a>
          <div className="nav-links">
            <a href="#about" className="nav-link">Strategy</a>
            <a href="#work" className="nav-link">Portfolio</a>
            <button className="btn-contact" onClick={() => window.location.href='mailto:ahsan@example.com'}>
              Let's Talk
            </button>
          </div>
        </div>
      </nav>

      <div className="container">
        {/* Hero Section - High Grace Look */}
        <header className="hero">
          <div className="hero-tag">Available for elite projects</div>
          <h1>ENGINEERING <br/> <span className="gradient-text">HIGH-END</span> INTERFACES</h1>
          <p className="hero-sub">
            Specialized in React.js and Design Systems. I build digital assets that combine technical excellence with visual dominance.
          </p>
          <div className="hero-btns">
            <a href="#work" className="btn-primary">View My Work</a>
            <a href="#about" className="btn-secondary">My Strategy</a>
          </div>
        </header>

        {/* About & Experience - Grid Layout */}
        <section id="about" className="section-padding">
          <div className="glass-card about-grid">
            <div className="about-text">
              <h2 className="section-title">THE <span className="red-text">STRATEGY</span></h2>
              <p className="description">
                I am a result-driven Frontend Engineer focused on one thing: **Performance.** I don't just build websites; I engineer experiences that are fast, accessible, and visually stunning. 
                My workflow is built around precision and clean code.
              </p>
              <div className="stats-row">
                <div className="stat-item"><h4>03+</h4><p>Years Experience</p></div>
                <div className="stat-item"><h4>50+</h4><p>Global Launches</p></div>
                <div className="stat-item"><h4>99%</h4><p>Performance Score</p></div>
              </div>
            </div>

            <div className="exp-timeline">
              <h2 className="section-title">CAREER<span className="red-text">.</span></h2>
              {experience.map((exp, index) => (
                <div key={index} className="exp-item">
                  <div className="exp-dot"></div>
                  <div className="exp-header">
                    <h4>{exp.role}</h4>
                    <span className="exp-date">{exp.duration}</span>
                  </div>
                  <p className="exp-company">{exp.company}</p>
                  <p className="exp-desc">{exp.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="work" className="section-padding">
          <div className="section-header-center">
            <h2 className="section-title">SELECTED <span className="red-text">WORKS</span></h2>
            <p>A showcase of enterprise-level applications and design systems.</p>
          </div>

          <div className="project-grid">
            {projects.map((p) => (
              <div key={p.id} className="project-card">
                <div className="project-image-wrapper">
                  <img src={p.img} alt={p.title} className="project-img" />
                  <div className="project-overlay">
                    <button onClick={() => window.open(p.link, "_blank")} className="btn-view">View Case Study</button>
                  </div>
                </div>
                <div className="project-info">
                  <span className="project-cat">{p.category}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="tech-stack">
                    {p.tech.map(t => <span key={t} className="tech-tag">{t}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <footer className="footer">
        <div className="footer-content">
          <p>© 2026 AHSAN.DEV — CRAFTED WITH PRECISION</p>
          <div className="social-links">
            <a href="#">LinkedIn</a>
            <a href="#">GitHub</a>
            <a href="#">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;