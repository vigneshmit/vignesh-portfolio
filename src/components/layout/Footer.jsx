import React from 'react';
import { personalData } from '../../data/portfolioData';
import { FaGithub, FaLinkedinIn, FaTwitter, FaReact } from 'react-icons/fa';
import { ArrowUp, Heart, Mail, Code2 } from 'lucide-react';
import { MagneticButton } from '../common/MagneticButton';
import './Footer.scss';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="portfolio-footer">
      <div className="container">
        <div className="footer-top-row">
          {/* Developer identity */}
          <div className="footer-brand-col">
            <div className="footer-brand">
              <span className="brand-icon"><FaReact className="spin-slow" /></span>
              <span className="brand-name font-mono">{personalData.name}</span>
            </div>
            <p className="footer-tagline">
              Senior React.js & UI Engineer crafting immersive digital experiences, high-performance interfaces, and design systems.
            </p>
            <div className="footer-status-badge">
              <span className="status-dot" />
              <span>{personalData.availability}</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="footer-links-col">
            <h4 className="footer-col-title font-mono">Navigation</h4>
            <ul className="footer-nav-list">
              <li><a href="#hero">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#process">Process</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#playground">Playground</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Connect & Socials */}
          <div className="footer-social-col">
            <h4 className="footer-col-title font-mono">Connect</h4>
            <div className="footer-social-icons">
              <a 
                href={personalData.github} 
                target="_blank" 
                rel="noreferrer" 
                className="social-icon-btn" 
                aria-label="GitHub"
                data-cursor="hover"
              >
                <FaGithub />
              </a>
              <a 
                href={personalData.linkedin} 
                target="_blank" 
                rel="noreferrer" 
                className="social-icon-btn" 
                aria-label="LinkedIn"
                data-cursor="hover"
              >
                <FaLinkedinIn />
              </a>
              <a 
                href={personalData.twitter} 
                target="_blank" 
                rel="noreferrer" 
                className="social-icon-btn" 
                aria-label="Twitter"
                data-cursor="hover"
              >
                <FaTwitter />
              </a>
              <a 
                href={`mailto:${personalData.email}`} 
                className="social-icon-btn" 
                aria-label="Email"
                data-cursor="hover"
              >
                <Mail />
              </a>
            </div>

            <div className="footer-back-to-top-wrap">
              <MagneticButton strength={0.4}>
                <button 
                  onClick={scrollToTop} 
                  className="back-to-top-btn"
                  data-cursor="hover"
                  aria-label="Back to top"
                >
                  <ArrowUp />
                  <span>Back to Top</span>
                </button>
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Divider and Bottom Row */}
        <div className="footer-bottom-row">
          <div className="copyright-text">
            © {currentYear} {personalData.name}. All rights reserved.
          </div>
          <div className="crafted-text font-mono">
            Designed & Built with <Code2 className="code-icon" /> React, GSAP & SCSS
          </div>
        </div>
      </div>
    </footer>
  );
};
