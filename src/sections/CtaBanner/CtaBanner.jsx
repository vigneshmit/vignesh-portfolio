import React from 'react';
import { personalData } from '../../data/portfolioData';
import { ArrowUpRight, Mail } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { MagneticButton } from '../../components/common/MagneticButton';
import { TiltCard } from '../../components/ui/TiltCard';
import { smoothScrollTo } from '../../hooks/useLenis';
import './CtaBanner.scss';

export const CtaBanner = ({ onOpenContact }) => {
  const containerRef = useScrollReveal();

  return (
    <section ref={containerRef} className="editorial-cta-banner-section section-spacing">
      <div className="container">
        <div className="cta-banner-card">
          {/* Left Column: Heading & Button */}
          <div className="cta-text-content">
            <h2 className="cta-headline reveal-fade-up">
              For moments when <span className="serif-accent">craft matters</span>
            </h2>
            <p className="cta-sub reveal-fade-up">
              Available for frontend React.js engineering, cross-platform Capacitor mobile app builds, and design systems. Let's build something enduring.
            </p>

            <div className="cta-btn-group reveal-fade-up">
              <MagneticButton strength={0.25}>
                <button 
                  className="btn-pill-primary cta-action-btn"
                  onClick={() => {
                    if (onOpenContact) onOpenContact();
                    else smoothScrollTo('#contact', { offset: -80 });
                  }}
                >
                  <span>Let's Collaborate</span>
                  <ArrowUpRight size={16} />
                </button>
              </MagneticButton>

              <MagneticButton strength={0.25}>
                <a 
                  href={`mailto:${personalData.email}`} 
                  className="btn-pill-secondary cta-mail-btn"
                >
                  <Mail size={16} />
                  <span>{personalData.email}</span>
                </a>
              </MagneticButton>
            </div>
          </div>

          {/* Right Column: Architectural Landmark Image with 3D Tilt */}
          <div className="cta-image-wrapper reveal-fade-up">
            <TiltCard maxTilt={5} glowColor="rgba(18, 19, 22, 0.04)">
              <img 
                src={personalData.images.architecturalCta} 
                alt="Monochrome architectural craft landmark" 
                className="editorial-img cta-arch-img"
                loading="lazy"
              />
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;
