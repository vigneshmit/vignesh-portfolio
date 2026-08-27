import React, { useState } from 'react';
import { projectsData } from '../../data/portfolioData';
import { SectionTitle } from '../../components/common/SectionTitle';
import { Button } from '../../components/common/Button';
import { TechBadge } from '../../components/common/TechBadge';
import { TiltCard } from '../../components/ui/TiltCard';
import { 
  ExternalLink, FolderGit2, Sparkles, Check, Layers, 
  Flame, Activity, Terminal, ArrowRight 
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import './Projects.scss';

export const Projects = () => {
  const [filterCategory, setFilterCategory] = useState('All');
  const [activePreviewState, setActivePreviewState] = useState({});

  const categories = ['All', 'Web Application', 'Creative UI', 'Fintech UI', 'Design System'];

  const filteredProjects = filterCategory === 'All' 
    ? projectsData 
    : projectsData.filter((p) => p.category === filterCategory);

  return (
    <section id="projects" className="projects-section section-spacing">
      <div className="container">
        <SectionTitle
          badge="Featured Engineering Case Studies"
          title="Crafted with extreme care for"
          highlight="performance &amp; polish"
          subtitle="Explore deep-dive React applications, generative visual tools, and scalable design token systems."
          align="center"
        />

        {/* Category Filter Pills */}
        <div className="projects-filter-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${filterCategory === cat ? 'active' : ''}`}
              onClick={() => setFilterCategory(cat)}
              data-cursor="hover"
            >
              <span>{cat}</span>
            </button>
          ))}
        </div>

        {/* Projects List with Alternating Layout */}
        <div className="projects-list">
          {filteredProjects.map((project, index) => {
            const isReversed = index % 2 !== 0;

            return (
              <div 
                key={project.id} 
                className={`project-case-study ${isReversed ? 'layout-reversed' : ''}`}
              >
                {/* Visual Preview / Interactive Mockup Frame */}
                <div className="project-visual-col" data-cursor="view">
                  <TiltCard maxTilt={6} className="project-tilt-box" glowColor={`${project.previewColor}30`}>
                    <div className="project-browser-frame">
                      {/* Browser Header */}
                      <div className="browser-header">
                        <div className="browser-dots">
                          <span className="dot red" />
                          <span className="dot yellow" />
                          <span className="dot green" />
                        </div>
                        <div className="browser-url-bar font-mono">
                          <span>https://{project.id}.dev.demo</span>
                        </div>
                        <div className="browser-action-icon">
                          <Activity style={{ color: project.previewColor }} />
                        </div>
                      </div>

                      {/* Browser Interactive Body / Graphic Canvas */}
                      <div 
                        className="browser-body"
                        style={{ background: `radial-gradient(circle at 70% 30%, ${project.previewColor}18, #0b0f17 80%)` }}
                      >
                        {/* Project Preview UI Graphics */}
                        <div className="project-ui-mockup">
                          <div className="mockup-header-bar">
                            <span className="mockup-pill font-mono" style={{ borderColor: project.previewColor, color: project.previewColor }}>
                              ● {project.category}
                            </span>
                            <span className="mockup-status font-mono">PROD READY</span>
                          </div>

                          <div className="mockup-centerpiece">
                            <div className="metric-badge-box font-mono">
                              <Flame className="flame-icon" style={{ color: project.previewColor }} />
                              <span>{project.metrics}</span>
                            </div>

                            {/* Simulated Interactive Graphic UI */}
                            {project.id === 'project-1' && (
                              <div className="graph-nodes-preview">
                                <div className="node-box n1">React Flow API</div>
                                <div className="node-line" />
                                <div className="node-box n2">Telemetry State</div>
                                <div className="node-line" />
                                <div className="node-box n3">Auto Pipeline</div>
                              </div>
                            )}

                            {project.id === 'project-2' && (
                              <div className="audio-wave-bars">
                                {[40, 75, 95, 60, 85, 100, 70, 90, 50, 80, 65, 95, 45].map((h, bIdx) => (
                                  <span 
                                    key={bIdx} 
                                    className="wave-bar" 
                                    style={{ 
                                      height: `${h}%`, 
                                      backgroundColor: project.previewColor,
                                      animationDelay: `${bIdx * 80}ms`
                                    }} 
                                  />
                                ))}
                              </div>
                            )}

                            {project.id === 'project-3' && (
                              <div className="crypto-terminal-lines font-mono">
                                <div className="terminal-row buy">&gt; BTC-USD &bull; $94,820.40 &bull; +4.82% ▲</div>
                                <div className="terminal-row sell">&gt; ETH-USD &bull; $3,450.12 &bull; +2.15% ▲</div>
                                <div className="terminal-row sub">&gt; WebSocket Streams: 60fps Active</div>
                              </div>
                            )}

                            {project.id === 'project-4' && (
                              <div className="design-system-swatches">
                                <div className="swatch c1" />
                                <div className="swatch c2" />
                                <div className="swatch c3" />
                                <div className="swatch-label font-mono">WCAG AAA Tokenized</div>
                              </div>
                            )}
                          </div>

                          <div className="mockup-footer-tags">
                            {project.tags.map((t) => (
                              <span key={t} className="mockup-tag font-mono">{t}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </div>

                {/* Content Column: Description, Features & Links */}
                <div className="project-content-col">
                  <div className="project-meta-top">
                    <span className="project-category-badge font-mono" style={{ color: project.previewColor, borderColor: `${project.previewColor}40` }}>
                      {project.category}
                    </span>
                    <span className="project-featured-tag font-mono">CASE STUDY</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-tagline font-mono">{project.tagline}</p>
                  <p className="project-description">{project.description}</p>

                  {/* Highlights Bullet points */}
                  <div className="project-highlights-box">
                    <h4 className="highlights-title font-mono">KEY ARCHITECTURAL HIGHLIGHTS</h4>
                    <ul className="highlights-list">
                      {project.highlights.map((item, hIdx) => (
                        <li key={hIdx} className="highlight-item">
                          <Check className="check-icon" style={{ color: project.previewColor }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technology Tags */}
                  <div className="project-tech-badges">
                    {project.tags.map((tag) => (
                      <TechBadge key={tag} name={tag} size="sm" />
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="project-actions">
                    <Button
                      variant="primary"
                      size="md"
                      href={project.liveUrl}
                      target="_blank"
                      icon={<ExternalLink />}
                      magnetic={true}
                      data-cursor="hover"
                    >
                      Live Demo
                    </Button>

                    <Button
                      variant="secondary"
                      size="md"
                      href={project.githubUrl}
                      target="_blank"
                      icon={<FaGithub />}
                      magnetic={true}
                      data-cursor="hover"
                    >
                      Source Code
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View all on GitHub banner */}
        <div className="projects-github-cta glow-card">
          <div className="github-cta-content">
            <h4 className="cta-headline">Looking for more open-source experiments?</h4>
            <p className="cta-sub">Browse 40+ repositories, design system components, and experimental animations.</p>
          </div>
          <Button
            variant="outline"
            size="lg"
            href="https://github.com"
            target="_blank"
            icon={<FaGithub />}
            magnetic={true}
            data-cursor="hover"
          >
            Explore GitHub Repos
          </Button>
        </div>
      </div>
    </section>
  );
};
