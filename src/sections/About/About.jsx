import React, { useState } from 'react';
import { philosophyPillars } from '../../data/portfolioData';
import { ChevronDown } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './About.scss';

export const About = () => {
  const [activeItem, setActiveItem] = useState(0);
  const containerRef = useScrollReveal();

  return (
    <section id="philosophy" ref={containerRef} className="editorial-philosophy-section section-spacing">
      <div className="container">
        <div className="philosophy-grid">
          {/* Left Column: Heading & Context */}
          <div className="philosophy-headline-col">
            <h2 className="philosophy-main-title reveal-fade-up">
              Designed for the next generation of <span className="serif-accent">builders, founders</span>, and product teams.
            </h2>
            <p className="philosophy-lead-paragraph reveal-fade-up">
              Modern digital products cannot afford friction. I build with an unyielding standard of architectural integrity, bulletproof state logic, and visual elegance.
            </p>
            <div className="philosophy-badge-list reveal-fade-up">
              <span className="pill-badge">Zero Style Drift</span>
              <span className="pill-badge">60 FPS Motion</span>
              <span className="pill-badge">WCAG AAA Accessible</span>
            </div>
          </div>

          {/* Right Column: Interactive Numbered Accordion / List */}
          <div className="philosophy-pillars-col">
            {philosophyPillars.map((pillar, idx) => {
              const isOpen = activeItem === idx;
              return (
                <div 
                  key={pillar.id}
                  className={`philosophy-pillar-card reveal-stagger-card ${isOpen ? 'active' : ''}`}
                  onClick={() => setActiveItem(isOpen ? -1 : idx)}
                >
                  <div className="pillar-header">
                    <div className="pillar-index-badge">
                      <span className="pillar-num">{pillar.id}</span>
                      <h3 className="pillar-title">{pillar.title}</h3>
                    </div>
                    <span className={`pillar-toggle-icon ${isOpen ? 'open' : ''}`}>
                      <ChevronDown size={18} />
                    </span>
                  </div>

                  {isOpen && (
                    <div className="pillar-content">
                      <p className="pillar-desc">{pillar.description}</p>
                      <div className="pillar-footer">
                        <span className="pillar-tag">{pillar.badge}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
