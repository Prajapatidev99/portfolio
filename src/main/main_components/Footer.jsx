import React, { lazy, Suspense } from 'react';
const GridScan = lazy(() => import('./GridScan').then(m => ({ default: m.GridScan })));
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer id="contact" className="footer-container">

      {/* 1. The Background Animation */}
      <div className="footer-background">
        <Suspense fallback={<div style={{ width: '100%', height: '100%', background: '#000' }} />}>
          <GridScan
            sensitivity={0.55}
            lineThickness={1}
            linesColor="#392e4e"
            gridScale={0.1}
            scanColor="#b60909"
            scanOpacity={0.3}
            enablePost={false}
            bloomIntensity={0.3}
            chromaticAberration={0.001}
            noiseIntensity={0.005}
          />
        </Suspense>
      </div>

      {/* 2. The Content Overlay */}
      <div className="footer-content">

        {/* Main Center Content */}
        <div className="center-section">
          <h2 className="footer-title">Let's Connect</h2>
          <p className="footer-email" style={{ color: '#fbff00' }}>prajapatidev9974@gmail.com</p>

          <a href="mailto:prajapatidev9974@gmail.com" className="contact-btn">
            Contact Us
          </a>
        </div>

        {/* Bottom Bar */}
        <div className="bottom-bar">

          {/* Social Links (Left) */}
          <div className="social-links">
            <span className="links-label" style={{ color: '#EE344A' }}>Links</span>
            <div className="social-icons-container">
              <a href="https://github.com/Prajapatidev99" target="_blank" rel="noopener noreferrer" className="social-item">
                <span className="social-label">Github</span>
                <FaGithub size={20} className="social-icon" />
              </a>
              <a href="https://www.linkedin.com/in/dev-prajapati-4492b7370" target="_blank" rel="noopener noreferrer" className="social-item">
                <span className="social-label">LinkedIn</span>
                <FaLinkedin size={20} className="social-icon" />
              </a>
              <a href="https://devmobile.shop" target="_blank" rel="noopener noreferrer" className="social-item">
                <span className="social-label">Dev Mobile</span>
              </a>
              <a href="https://emi-secure-system.vercel.app/" target="_blank" rel="noopener noreferrer" className="social-item">
                <span className="social-label">EMI Secure</span>
              </a>
            </div>
          </div>

          {/* Description (Right) */}
          <div className="copyright-text">
            <p style={{ color: '#EE344A' }}>
              Thanks for stopping by! This site was designed and developed by Dev Prajapati. Based in Ahmedabad, I'm a Web Developer & System Analyst, open to freelance projects and full-time opportunities. Let's build something amazing together!
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;