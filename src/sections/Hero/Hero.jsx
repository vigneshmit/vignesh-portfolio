import React from 'react';
import { personalData, heroStats } from '../../data/portfolioData';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { smoothScrollTo } from '../../hooks/useLenis';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { AnimatedCounter } from '../../components/ui/AnimatedCounter';
import { MagneticButton } from '../../components/common/MagneticButton';
import { TiltCard } from '../../components/ui/TiltCard';
import './Hero.scss';

export const Hero = ({ onOpenContact }) => {
  const containerRef = useScrollReveal();

  const scrollToProjects = () => {
    smoothScrollTo('#projects', { offset: -80 });
  };

  return (
    <section id="hero" ref={containerRef} className="editorial-hero-section">
      <div className="container">
        {/* Main 2-Column Hero Grid */}
        <div className="hero-editorial-grid">
          {/* Left Column: Editorial Headline & Actions */}
          <div className="hero-text-content">
            <h1 className="hero-editorial-headline animate-headline">
              <span className="headline-line line-1">
                <span className="line-inner">
                  Frontend <span className="serif-accent">React.js Developer</span>
                </span>
              </span>
              <span className="headline-line line-2">
                <span className="line-inner">
                  building fast, modern web &amp; mobile apps.
                </span>
              </span>
            </h1>

            <p className="hero-lead-text animate-lead">
              Building high-performance React web applications and cross-platform Capacitor mobile apps.
            </p>

            <div className="hero-action-buttons reveal-fade-up">
              <MagneticButton strength={0.25}>
                <button 
                  className="btn-pill-primary hero-main-btn"
                  onClick={() => {
                    if (onOpenContact) onOpenContact();
                    else smoothScrollTo('#contact', { offset: -80 });
                  }}
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight size={16} />
                </button>
              </MagneticButton>

              <MagneticButton strength={0.25}>
                <button 
                  className="btn-pill-secondary hero-sec-btn"
                  onClick={scrollToProjects}
                >
                  <span>Explore Selected Work</span>
                  <ChevronRight size={16} />
                </button>
              </MagneticButton>
            </div>

            <div className="hero-editorial-footnote reveal-fade-up">
              <span className="footnote-dot" />
              <span>Available for Frontend React.js &amp; Capacitor mobile development</span>
            </div>
          </div>

          {/* Right Column: Vignesh Editorial Portrait with 3D Tilt */}
          <div className="hero-image-wrapper reveal-fade-up">
            <TiltCard maxTilt={6} glowColor="rgba(18, 19, 22, 0.05)">
              <div className="hero-image-card">
                <img 
                  src={personalData.images.heroTeam} 
                  alt={personalData.name} 
                  className="editorial-img hero-photo"
                  loading="eager"
                />
                <div className="image-overlay-badge">
                  <span className="badge-dot" />
                  <span className="badge-text">{personalData.name} • React.js &amp; Capacitor Developer</span>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>

        {/* Stats Row with Hairline Dividers & Animated Numbers */}
        <div className="hero-stats-row">
          {heroStats.map((stat, idx) => (
            <div key={idx} className="hero-stat-item reveal-stagger-card">
              <div className="stat-value">
                <AnimatedCounter value={stat.value} duration={1800} />
              </div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-sub">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
