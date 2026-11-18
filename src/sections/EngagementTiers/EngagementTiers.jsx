import React from 'react';
import { engagementTiers } from '../../data/portfolioData';
import { Check, ArrowUpRight } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { TiltCard } from '../../components/ui/TiltCard';
import { MagneticButton } from '../../components/common/MagneticButton';
import { smoothScrollTo } from '../../hooks/useLenis';
import './EngagementTiers.scss';

export const EngagementTiers = ({ onOpenContact }) => {
  const containerRef = useScrollReveal();

  return (
    <section id="engagement" ref={containerRef} className="editorial-engagement-section section-spacing">
      <div className="container">
        {/* Section Header */}
        <div className="section-head-center">
          <h2 className="section-title reveal-fade-up">
            Structured for <span className="serif-accent">velocity &amp; precision</span>
          </h2>
          <p className="section-subtitle reveal-fade-up">
            Flexible, high-accountability collaboration models tailored for venture-backed startups and engineering teams.
          </p>
        </div>

        {/* 2-Column Bento Cards with 3D Tilt */}
        <div className="engagement-cards-grid">
          {engagementTiers.map((tier) => (
            <TiltCard 
              key={tier.id} 
              maxTilt={5} 
              glowColor="rgba(18, 19, 22, 0.04)"
              className="reveal-stagger-card"
            >
              <div className="engagement-bento-card">
                <div className="card-top-row">
                  <span className="tier-tag">{tier.tag}</span>
                  <span className="tier-scope-pill">{tier.highlight}</span>
                </div>

                <h3 className="tier-title">{tier.title}</h3>
                <p className="tier-desc">{tier.description}</p>

                <div className="tier-divider" />

                <div className="tier-features-list">
                  <span className="features-label">Core Deliverables &amp; Focus:</span>
                  <ul>
                    {tier.features.map((feature, idx) => (
                      <li key={idx}>
                        <span className="bullet-check"><Check size={14} /></span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="card-action-row">
                  <MagneticButton strength={0.25}>
                    <button 
                      className="btn-pill-primary tier-cta-btn"
                      onClick={() => {
                        if (onOpenContact) onOpenContact();
                        else smoothScrollTo('#contact', { offset: -80 });
                      }}
                    >
                      <span>{tier.ctaText}</span>
                      <ArrowUpRight size={15} />
                    </button>
                  </MagneticButton>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EngagementTiers;
