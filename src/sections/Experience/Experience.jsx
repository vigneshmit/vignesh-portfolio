import React from 'react';
import { experienceData, educationData, personalData } from '../../data/portfolioData';
import { Calendar, MapPin, CheckCircle2, Building2, GraduationCap, ArrowUpRight, Award } from 'lucide-react';
import { TiltCard } from '../../components/ui/TiltCard';
import './Experience.scss';

export const Experience = () => {
  return (
    <section id="experience" className="editorial-experience-section section-spacing">
      <div className="container">
        {/* Section Header */}
        <div className="experience-header-wrap">
          <h2 className="experience-title reveal-fade-up">
            Production experience &amp; <span className="serif-accent">engineering impact</span>
          </h2>
        </div>

        <div className="timeline-container">
          {/* Vertical Progress Spine */}
          <div className="timeline-spine" />

          {/* Timeline Cards */}
          <div className="timeline-items-list">
            {experienceData.map((exp, idx) => (
              <div key={exp.id} className="timeline-item reveal-stagger-card">
                {/* Timeline Node Beacon */}
                <div className="timeline-node">
                  <div className="node-outer">
                    <div className="node-inner" />
                  </div>
                </div>

                {/* Timeline Content Card */}
                <TiltCard maxTilt={3} glowColor="rgba(18, 19, 22, 0.03)">
                  <div className="timeline-card">
                    <div className="exp-card-header">
                      <div className="role-group">
                        <span className={`exp-badge font-mono ${idx === 0 ? 'badge-current' : ''}`}>
                          {exp.badge}
                        </span>
                        <h3 className="exp-role">{exp.role}</h3>
                        <div className="company-meta">
                          <span className="company-name">
                            <Building2 size={15} className="meta-icon" /> {exp.company}
                          </span>
                          <span className="meta-sep">&bull;</span>
                          <span className="exp-location">
                            <MapPin size={14} className="meta-icon" /> {exp.location}
                          </span>
                        </div>
                      </div>

                      <div className="exp-period-pill font-mono">
                        <Calendar size={14} className="cal-icon" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <p className="exp-description">{exp.description}</p>

                    {/* Key Achievements */}
                    <div className="exp-achievements">
                      <h4 className="achieve-title font-mono">KEY RESPONSIBILITIES &amp; DELIVERABLES</h4>
                      <ul className="achieve-list">
                        {exp.achievements.map((item, aIdx) => (
                          <li key={aIdx} className="achieve-item">
                            <CheckCircle2 size={16} className="check-icon" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies Tag Row */}
                    <div className="exp-tech-footer">
                      <span className="tech-label font-mono">STACK:</span>
                      <div className="exp-tech-tags">
                        {exp.technologies.map((tech) => (
                          <span key={tech} className="exp-tech-chip font-mono">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </div>
            ))}

            {/* Education Timeline Node */}
            <div className="timeline-item education-item reveal-stagger-card">
              <div className="timeline-node">
                <div className="node-outer node-edu">
                  <GraduationCap size={14} className="edu-icon" />
                </div>
              </div>

              <TiltCard maxTilt={3} glowColor="rgba(18, 19, 22, 0.03)">
                <div className="timeline-card education-card">
                  <div className="exp-card-header">
                    <div className="role-group">
                      <span className="exp-badge badge-edu font-mono">Higher Education</span>
                      <h3 className="exp-role">{educationData.degree}</h3>
                      <div className="company-meta">
                        <span className="company-name">
                          <Building2 size={15} className="meta-icon" /> {educationData.institution}
                        </span>
                        <span className="meta-sep">&bull;</span>
                        <span className="exp-location">
                          <MapPin size={14} className="meta-icon" /> {educationData.location}
                        </span>
                      </div>
                    </div>

                    <div className="exp-period-pill font-mono">
                      <Calendar size={14} className="cal-icon" />
                      <span>{educationData.period}</span>
                    </div>
                  </div>

                  <div className="edu-details-row">
                    <Award size={16} className="award-icon" />
                    <span>{educationData.highlight}</span>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </div>

        {/* Verified Profile Footer Banner */}
        <div className="verified-cv-banner reveal-fade-up">
          <div className="verified-left">
            <span className="verified-dot" />
            <span className="verified-text">
              Complete career verification and credentials available on Bold.pro
            </span>
          </div>
          <a 
            href={personalData.boldProfile} 
            target="_blank" 
            rel="noreferrer"
            className="btn-pill-primary verified-cta-btn"
          >
            <span>View Verified Resume on Bold.pro</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Experience;
