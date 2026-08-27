import React from 'react';
import { personalData, statsData } from '../../data/portfolioData';
import { SectionTitle } from '../../components/common/SectionTitle';
import { TiltCard } from '../../components/ui/TiltCard';
import { AnimatedCounter } from '../../components/ui/AnimatedCounter';
import { TechBadge } from '../../components/common/TechBadge';
import { 
  UserCheck, Sparkles, Layers, Gauge, Code, MapPin, CheckCircle2, Fingerprint 
} from 'lucide-react';
import { FaReact, FaGithub, FaLinkedinIn } from 'react-icons/fa';
import './About.scss';

export const About = () => {
  return (
    <section id="about" className="about-section section-spacing">
      <div className="container">
        <SectionTitle
          badge="About The Engineer"
          title="Bridging the gap between"
          highlight="complex code &amp; human delight"
          subtitle="Engineering robust frontend architectures with an obsessive eye for typography, spacing, and micro-motion."
          align="left"
        />

        <div className="about-grid">
          {/* Left Column: Narrative & Values */}
          <div className="about-narrative-col">
            <div className="narrative-card glow-card">
              <h3 className="narrative-headline">
                I build products where <span className="text-gradient">aesthetics meet engineering rigor</span>.
              </h3>
              
              <p className="narrative-paragraph">
                {personalData.about.story}
              </p>

              <p className="narrative-paragraph">
                {personalData.about.philosophy}
              </p>

              {/* Core Pillars */}
              <div className="about-pillars-grid">
                <div className="pillar-item">
                  <div className="pillar-icon-box">
                    <Layers className="pillar-icon" />
                  </div>
                  <div className="pillar-info">
                    <h4 className="pillar-title">Component Architecture</h4>
                    <p className="pillar-desc">Modular, typed-checked React primitives designed for high reusability and atomic scaling.</p>
                  </div>
                </div>

                <div className="pillar-item">
                  <div className="pillar-icon-box">
                    <Gauge className="pillar-icon" />
                  </div>
                  <div className="pillar-info">
                    <h4 className="pillar-title">Performance-First</h4>
                    <p className="pillar-desc">Sub-second load times, 100 Core Web Vitals, zero unnecessary re-renders, and optimized asset pipelines.</p>
                  </div>
                </div>

                <div className="pillar-item">
                  <div className="pillar-icon-box">
                    <Sparkles className="pillar-icon" />
                  </div>
                  <div className="pillar-info">
                    <h4 className="pillar-title">Fluid Motion Design</h4>
                    <p className="pillar-desc">Choreographed GSAP ScrollTriggers and spring-based Framer Motion interactions that feel tactile.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Developer Spec Card */}
          <div className="about-card-col">
            <TiltCard maxTilt={10} className="profile-spec-tilt" glowColor="rgba(6, 182, 212, 0.25)">
              <div className="developer-spec-card">
                {/* Card Header with Avatar / Monogram */}
                <div className="spec-card-header">
                  <div className="developer-avatar-box">
                    <div className="avatar-monogram font-mono">
                      <span>AM</span>
                    </div>
                    <div className="avatar-beacon" title="Live System Online" />
                  </div>

                  <div className="developer-meta">
                    <h4 className="spec-name font-mono">{personalData.name}</h4>
                    <span className="spec-title font-mono">{personalData.role}</span>
                    <div className="spec-location">
                      <MapPin className="pin-icon" />
                      <span>{personalData.location}</span>
                    </div>
                  </div>
                </div>

                {/* Live System Specs */}
                <div className="spec-metrics-box font-mono">
                  <div className="metric-row">
                    <span className="metric-label">STATUS:</span>
                    <span className="metric-value status-online">● ACTIVE &amp; AVAILABLE</span>
                  </div>
                  <div className="metric-row">
                    <span className="metric-label">SPECIALTY:</span>
                    <span className="metric-value text-gradient-cyan">React.js &bull; GSAP &bull; UI/UX</span>
                  </div>
                  <div className="metric-row">
                    <span className="metric-label">EXPERIENCE:</span>
                    <span className="metric-value"><AnimatedCounter end={5} suffix="+ Years" duration={1800} /></span>
                  </div>
                  <div className="metric-row">
                    <span className="metric-label">PROJECTS:</span>
                    <span className="metric-value"><AnimatedCounter end={35} suffix="+ Shipped" duration={2000} /></span>
                  </div>
                </div>

                {/* Highlights Tags */}
                <div className="spec-tags-section">
                  <span className="tags-heading font-mono">CORE CAPABILITIES</span>
                  <div className="spec-tags-wrap">
                    <TechBadge name="React.js" />
                    <TechBadge name="GSAP Motion" />
                    <TechBadge name="Design Systems" />
                    <TechBadge name="Vite / Bundling" />
                    <TechBadge name="SCSS &amp; CSS3" />
                    <TechBadge name="UI Performance" />
                  </div>
                </div>

                {/* Card Footer Verification */}
                <div className="spec-card-footer font-mono">
                  <div className="verification-badge">
                    <Fingerprint className="fingerprint-icon" />
                    <span>VERIFIED FRONTEND CRAFT</span>
                  </div>
                  <FaReact className="spec-react-badge" />
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
};
