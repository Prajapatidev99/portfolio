// src/main/main_components/Projects.jsx
import React, { useState, lazy, Suspense } from 'react';
const Spline = lazy(() => import('@splinetool/react-spline'));
import './Projects.css';

const projects = [
  { id: 1, label: "DEV MOBILE WEBSITE", image: "/devmobile-1.png", description: "A professional business website for a mobile service center in Ahmedabad.", link: "https://devmobile.shop", github: "https://github.com/Prajapatidev99/DEV-MOBILE-SALES", tags: ["Next.js", "Tailwind", "Business"] },
  { id: 2, label: "EMI SECURE SYSTEM", image: "/emi-secure-1.png", description: "Advanced phone EMI tracking and security software for finance providers.", link: "https://emi-secure-system.vercel.app/", github: "https://github.com/Prajapatidev99/emi-secure-system", tags: ["React", "Security", "Tracking"] },
];

const marqueeText = "WEB DEVELOPER • SYSTEM ANALYST • PYTHON AUTOMATION • FULL-STACK SOLUTIONS • ";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="projects-container" id="projects">

      {/* --- LEFT SIDE: ROBOT & HORIZONTAL MARQUEE --- */}
      <div className="projects-left">

        {/* HORIZONTAL CONTINUOUS LOOP */}
        <div className="marquee-wrapper">
          <div className="marquee-track">
            {/* Repeated to ensure infinite feel */}
            <span className="marquee-item">{marqueeText}</span>
            <span className="marquee-item">{marqueeText}</span>
            <span className="marquee-item">{marqueeText}</span>
            <span className="marquee-item">{marqueeText}</span>
          </div>
        </div>

        {/* 3D SCENE */}
        <div className="spline-wrapper">
          <Suspense fallback={<div style={{ width: '100%', height: '100%', background: '#000' }} />}>
            <Spline scene="https://prod.spline.design/HFNiLHghhU5d5Qpk/scene.splinecode" />
          </Suspense>
        </div>

        {/* Logo Hider */}
        <div className="spline-blocker"></div>
      </div>

      {/* --- RIGHT SIDE: GRID --- */}
      <div className="projects-right">

        <span className="section-header-red">PROJECTS</span>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="grid-card"
              style={{ animationDelay: `${index * 0.2}s` }}
              onClick={() => project.link && window.open(project.link, '_blank', 'noopener,noreferrer')}
            >
              <img
                className="card-video-preview"
                src={project.image}
                alt={project.label}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div className="card-label">{project.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* --- MODAL --- */}
      {selectedProject && (
        <div className="project-modal">
          <div className="modal-content">
            <button
              className="modal-close"
              onClick={() => setSelectedProject(null)}
            >
              CLOSE [X]
            </button>
            <img
              className="modal-video"
              src={selectedProject.image}
              alt={selectedProject.label}
              style={{ width: '100%', height: 'auto', objectFit: 'contain', borderRadius: '10px' }}
            />
            <div style={{ padding: '20px', color: '#ccc' }}>
              <h3 style={{ color: '#EE344A', marginBottom: '10px', fontSize: '1.2rem' }}>{selectedProject.label}</h3>
              <p style={{ marginBottom: '15px', lineHeight: '1.6' }}>{selectedProject.description}</p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '15px' }}>
                {selectedProject.tags?.map(tag => (
                  <span key={tag} style={{ padding: '4px 12px', background: 'rgba(238,52,74,0.15)', border: '1px solid rgba(238,52,74,0.3)', borderRadius: '20px', fontSize: '0.75rem', color: '#EE344A' }}>{tag}</span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                {selectedProject.link && <a href={selectedProject.link} target="_blank" rel="noopener noreferrer" style={{ color: '#EE344A', textDecoration: 'underline' }}>Live Site →</a>}
                {selectedProject.github && <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" style={{ color: '#aaa', textDecoration: 'underline' }}>GitHub →</a>}
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

export default Projects;