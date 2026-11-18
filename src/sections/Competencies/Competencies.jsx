import React from 'react';
import { competenciesData } from '../../data/portfolioData';
import { Code2, Smartphone, Sparkles, Layers } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { TiltCard } from '../../components/ui/TiltCard';
import './Competencies.scss';

const COMPETENCY_ICONS = [Code2, Smartphone, Sparkles, Layers];

export const Competencies = () => {
  const containerRef = useScrollReveal();

  return (
    <section id="competencies" ref={containerRef} className="editorial-competencies-section section-spacing">
      <div className="container">
        {/* Section Heading */}
        <div className="competencies-header-wrap">
          <h2 className="competencies-title reveal-fade-up">
            {competenciesData.title}
          </h2>
          <p className="competencies-lead reveal-fade-up">
            {competenciesData.subtitle}
          </p>
        </div>

        {/* 2x2 Capabilities Cards Grid */}
        <div className="competencies-points-grid">
          {competenciesData.points.map((pt, idx) => {
            const IconComponent = COMPETENCY_ICONS[idx % COMPETENCY_ICONS.length];
            return (
              <TiltCard 
                key={idx} 
                maxTilt={4} 
                glowColor="rgba(18, 19, 22, 0.04)"
                className="reveal-stagger-card"
              >
                <div className="competency-card">
                  <div className="card-top-header">
                    <div className="item-icon-box">
                      <IconComponent size={20} className="check-icon" />
                    </div>
                    <span className="competency-index font-mono">0{idx + 1}</span>
                  </div>
                  <h3 className="item-heading">{pt.title}</h3>
                  <p className="item-desc">{pt.detail}</p>
                  
                  {/* Tech stack badge pills */}
                  {pt.tags && pt.tags.length > 0 && (
                    <div className="competency-tags-row">
                      {pt.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="comp-tag-pill">{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Competencies;
