import React from 'react';
import { techStackEcosystem } from '../../data/portfolioData';
import { FaReact, FaSass, FaFigma, FaHtml5, FaCss3Alt } from 'react-icons/fa';
import { SiJavascript, SiTailwindcss, SiVite, SiCapacitor } from 'react-icons/si';
import { MonitorSmartphone } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { AnimatedCounter } from '../../components/ui/AnimatedCounter';
import { TiltCard } from '../../components/ui/TiltCard';
import './TechEcosystem.scss';

const ICON_MAP = {
  FaHtml5: FaHtml5,
  FaCss3Alt: FaCss3Alt,
  SiJavascript: SiJavascript,
  FaSass: FaSass,
  SiTailwindcss: SiTailwindcss,
  FaReact: FaReact,
  SiVite: SiVite,
  FaFigma: FaFigma,
  MonitorSmartphone: MonitorSmartphone,
  SiCapacitor: SiCapacitor,
};

export const TechEcosystem = () => {
  const containerRef = useScrollReveal();

  return (
    <section id="skills" ref={containerRef} className="editorial-skills-section section-spacing">
      <div className="container">
        <div className="skills-grid">
          {/* Left Column: Heading & Description */}
          <div className="skills-text-col">
            <h2 className="skills-title reveal-fade-up">
              Engineered with modern, <span className="serif-accent">battle-tested</span> web &amp; mobile tools.
            </h2>
            <p className="skills-desc reveal-fade-up">
              From pixel-perfect Figma UI translation and clean, semantic HTML/CSS/JavaScript to high-performance React.js web apps, lightning-fast Vite tooling, and cross-platform Capacitor mobile app conversion for iOS and Android.
            </p>
            <div className="skills-metric-callout reveal-fade-up">
              <span className="callout-val">
                <AnimatedCounter value="100%" duration={1600} />
              </span>
              <span className="callout-lbl">Standardized on Modern Standards, Responsive CSS &amp; Clean React Architecture</span>
            </div>
          </div>

          {/* Right Column: Sandy Bento Card with Skills Grid */}
          <div className="skills-bento-col reveal-fade-up">
            <TiltCard maxTilt={5} glowColor="rgba(18, 19, 22, 0.04)">
              <div className="skills-sand-card">
                <div className="skills-tiles-grid">
                  {techStackEcosystem.map((item, idx) => {
                    const IconComp = ICON_MAP[item.iconName] || FaReact;
                    return (
                      <div key={idx} className="skills-tile reveal-stagger-card">
                        <div className="skills-icon-wrap" style={{ '--skill-color': item.color }}>
                          <IconComp className="skills-icon-svg" />
                        </div>
                        <div className="skills-tile-info">
                          <span className="skills-tile-name">{item.name}</span>
                          <span className="skills-tile-category">{item.category}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Skills = TechEcosystem;
export default TechEcosystem;
