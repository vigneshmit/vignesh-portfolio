import React, { useState, useEffect } from 'react';
import { personalData } from '../../data/portfolioData';
import { Button } from '../../components/common/Button';
import { MagneticButton } from '../../components/common/MagneticButton';
import { TiltCard } from '../../components/ui/TiltCard';
import { 
  ArrowDown, Send, FolderGit2, Sparkles, Terminal, Cpu, 
  Check, Layers, Code2, Activity, Flame 
} from 'lucide-react';
import { 
  FaGithub, FaLinkedinIn, FaTwitter, FaReact, FaSass, FaJs 
} from 'react-icons/fa';
import './Hero.scss';

export const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('preview'); // 'preview' | 'code' | 'state'
  const [counterValue, setCounterValue] = useState(42);
  const [themeAccent, setThemeAccent] = useState('cyan');

  // Text rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % personalData.heroTitles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-grid">
        {/* Left Column: Introductions & CTAs */}
        <div className="hero-text-col">
          <div className="hero-eyebrow">
            <span className="sparkle-icon"><Sparkles /></span>
            <span className="eyebrow-text font-mono">Senior React &amp; UI Frontend Engineer</span>
          </div>

          <h1 className="hero-title">
            Hi, I'm <span className="text-gradient name-highlight">{personalData.name}</span>
            <span className="hero-role-break">I engineer</span>
            <span className="rotating-text-wrapper">
              <span className="rotating-text font-mono" key={titleIndex}>
                {personalData.heroTitles[titleIndex]}
              </span>
            </span>
          </h1>

          <p className="hero-description">
            {personalData.tagline} Focused on bulletproof component architecture, 60fps animations, and Apple-grade craft.
          </p>

          {/* Primary Action Buttons */}
          <div className="hero-cta-group">
            <Button
              variant="glow"
              size="lg"
              magnetic={true}
              onClick={scrollToProjects}
              icon={<FolderGit2 />}
              data-cursor="hover"
            >
              View My Work
            </Button>

            <Button
              variant="secondary"
              size="lg"
              magnetic={true}
              onClick={scrollToContact}
              icon={<Send />}
              data-cursor="hover"
            >
              Let's Talk
            </Button>
          </div>

          {/* Quick Social & Status Bar */}
          <div className="hero-social-row">
            <span className="social-label font-mono">Connect:</span>
            <div className="social-pills">
              <MagneticButton strength={0.25}>
                <a href={personalData.github} target="_blank" rel="noreferrer" className="social-pill" aria-label="GitHub" data-cursor="hover">
                  <FaGithub /> <span className="font-mono">GitHub</span>
                </a>
              </MagneticButton>
              <MagneticButton strength={0.25}>
                <a href={personalData.linkedin} target="_blank" rel="noreferrer" className="social-pill" aria-label="LinkedIn" data-cursor="hover">
                  <FaLinkedinIn /> <span className="font-mono">LinkedIn</span>
                </a>
              </MagneticButton>
              <MagneticButton strength={0.25}>
                <a href={`mailto:${personalData.email}`} className="social-pill" aria-label="Email" data-cursor="hover">
                  <Send /> <span className="font-mono">Email</span>
                </a>
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Right Column: Live Interactive Component Studio */}
        <div className="hero-visual-col">
          <TiltCard maxTilt={8} className="hero-card-tilt" glowColor="rgba(99, 102, 241, 0.3)">
            <div className="interactive-studio-window">
              {/* Window Titlebar */}
              <div className="studio-header">
                <div className="window-dots">
                  <span className="dot red" />
                  <span className="dot yellow" />
                  <span className="dot green" />
                </div>
                <div className="studio-tabs">
                  <button 
                    className={`studio-tab ${activeTab === 'preview' ? 'active' : ''}`}
                    onClick={() => setActiveTab('preview')}
                  >
                    <Activity /> Live Preview
                  </button>
                  <button 
                    className={`studio-tab ${activeTab === 'code' ? 'active' : ''}`}
                    onClick={() => setActiveTab('code')}
                  >
                    <Code2 /> Component.jsx
                  </button>
                  <button 
                    className={`studio-tab ${activeTab === 'state' ? 'active' : ''}`}
                    onClick={() => setActiveTab('state')}
                  >
                    <Layers /> Telemetry
                  </button>
                </div>
                <div className="studio-status-pill">
                  <span className="react-icon"><FaReact /></span>
                  <span className="font-mono">React 19</span>
                </div>
              </div>

              {/* Tab 1: Live Interactive Component Sandbox */}
              {activeTab === 'preview' && (
                <div className="studio-body tab-preview">
                  <div className="live-component-card">
                    <div className="card-top">
                      <div className="widget-badge font-mono">
                        <Flame className="flame-icon" /> Dynamic State
                      </div>
                      <span className="fps-indicator font-mono">60.0 FPS</span>
                    </div>

                    <div className="interactive-stat-display">
                      <div className="stat-meta">
                        <span className="stat-label font-mono">Component Telemetry</span>
                        <div className="stat-number font-mono">
                          {counterValue} <span className="unit">renders</span>
                        </div>
                      </div>
                      <div className="stat-controls">
                        <button 
                          className="control-btn minus" 
                          onClick={() => setCounterValue(c => Math.max(0, c - 1))}
                          data-cursor="hover"
                        >
                          -
                        </button>
                        <button 
                          className="control-btn plus" 
                          onClick={() => setCounterValue(c => c + 1)}
                          data-cursor="hover"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Interactive Accent Picker */}
                    <div className="accent-picker-row">
                      <span className="picker-label font-mono">Accent Theme:</span>
                      <div className="color-dots">
                        {['cyan', 'violet', 'emerald', 'rose'].map((acc) => (
                          <button
                            key={acc}
                            className={`color-dot dot-${acc} ${themeAccent === acc ? 'active' : ''}`}
                            onClick={() => setThemeAccent(acc)}
                            data-cursor="hover"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Micro features check */}
                    <div className="feature-tags-grid font-mono">
                      <span className="feature-item"><Check className="check-icon" /> Zero Lag</span>
                      <span className="feature-item"><Check className="check-icon" /> Glass Blur</span>
                      <span className="feature-item"><Check className="check-icon" /> Accessible</span>
                      <span className="feature-item"><Check className="check-icon" /> Responsive</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Live Code View */}
              {activeTab === 'code' && (
                <div className="studio-body tab-code font-mono">
                  <pre className="code-snippet">
                    <code>
                      <span className="token-keyword">import</span> React, &#123; useState, useMemo &#125; <span className="token-keyword">from</span> <span className="token-string">'react'</span>;<br/>
                      <span className="token-keyword">import</span> &#123; gsap &#125; <span className="token-keyword">from</span> <span className="token-string">'gsap'</span>;<br/><br/>
                      <span className="token-keyword">export const</span> <span className="token-function">InteractiveUI</span> = () =&gt; &#123;<br/>
                      &nbsp;&nbsp;<span className="token-keyword">const</span> [state, setState] = <span className="token-function">useState</span>(&#123; <br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;renders: <span className="token-number">{counterValue}</span>,<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;fps: <span className="token-number">60</span>,<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;theme: <span className="token-string">'{themeAccent}'</span><br/>
                      &nbsp;&nbsp;&#125;);<br/><br/>
                      &nbsp;&nbsp;<span className="token-comment">// 60 FPS GSAP spring physics</span><br/>
                      &nbsp;&nbsp;<span className="token-keyword">return</span> &lt;<span className="token-tag">GlassCard</span> glow=&#123;<span className="token-boolean">true</span>&#125;&gt;<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="token-tag">FluidMotion</span> layout /&gt;<br/>
                      &nbsp;&nbsp;&lt;/<span className="token-tag">GlassCard</span>&gt;;<br/>
                      &#125;;
                    </code>
                  </pre>
                </div>
              )}

              {/* Tab 3: Performance Telemetry */}
              {activeTab === 'state' && (
                <div className="studio-body tab-state font-mono">
                  <div className="telemetry-grid">
                    <div className="telemetry-card">
                      <span className="telemetry-label">MEMORY USAGE</span>
                      <span className="telemetry-val text-gradient-cyan">18.4 MB</span>
                    </div>
                    <div className="telemetry-card">
                      <span className="telemetry-label">CORE WEB VITALS</span>
                      <span className="telemetry-val text-gradient-emerald">100 / 100</span>
                    </div>
                    <div className="telemetry-card">
                      <span className="telemetry-label">INTERACTION LATENCY</span>
                      <span className="telemetry-val text-gradient-violet">1.2 ms</span>
                    </div>
                    <div className="telemetry-card">
                      <span className="telemetry-label">COMPONENT TREE</span>
                      <span className="telemetry-val text-gradient">Clean / Modular</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Window Footer Status */}
              <div className="studio-footer font-mono">
                <div className="status-indicator">
                  <span className="status-dot green" />
                  <span>Interactive Playground Active</span>
                </div>
                <span className="build-tag">Vite • HMR Fast</span>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="scroll-indicator-wrap">
        <button 
          onClick={scrollToProjects} 
          className="scroll-indicator-btn"
          aria-label="Scroll to projects"
          data-cursor="hover"
        >
          <span className="scroll-mouse">
            <span className="scroll-wheel" />
          </span>
          <span className="scroll-text font-mono">Scroll Down</span>
          <ArrowDown className="arrow-icon" />
        </button>
      </div>
    </section>
  );
};
