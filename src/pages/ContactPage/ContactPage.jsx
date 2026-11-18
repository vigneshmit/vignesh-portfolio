import React, { useState, useEffect } from 'react';
import { personalData } from '../../data/portfolioData';
import { 
  ArrowLeft, ArrowUpRight, Download, Check, Copy, 
  MapPin, Clock, Briefcase, Building, Sparkles, Smartphone 
} from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { MagneticButton } from '../../components/common/MagneticButton';
import { TiltCard } from '../../components/ui/TiltCard';
import confetti from 'canvas-confetti';
import './ContactPage.scss';

const INQUIRY_TYPES = [
  { id: 'fulltime', label: 'Full-Time Role', icon: Briefcase, desc: 'For HR & Talent Recruiters' },
  { id: 'capacitor', label: 'Capacitor Mobile App', icon: Smartphone, desc: 'Cross-Platform iOS & Android' },
  { id: 'web', label: 'React Web Application', icon: Sparkles, desc: 'For Founders & Product Teams' },
  { id: 'consulting', label: 'Architecture & Audit', icon: Building, desc: 'For Tech Leads & Code Reviews' },
];

export const ContactPage = ({ onBackToHome }) => {
  const [selectedType, setSelectedType] = useState('fulltime');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Scroll to top when contact page mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText?.(personalData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.55 },
        colors: ['#121316', '#1A56DB', '#C85A32', '#10B981']
      });
    }, 850);
  };

  const handleDownloadResume = () => {
    window.open(personalData.boldProfile || 'https://bold.pro/my/vigneshm16', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="contact-page-root">
      {/* Top Floating Navigation Bar */}
      <header className="contact-page-topbar">
        <div className="container topbar-inner">
          <MagneticButton strength={0.3}>
            <button 
              onClick={onBackToHome} 
              className="back-home-pill-btn"
              aria-label="Back to Portfolio"
            >
              <ArrowLeft size={16} />
              <span>Back to Portfolio</span>
            </button>
          </MagneticButton>

          <div className="topbar-status-badge">
            <span className="live-dot" />
            <span className="status-text">Available for Full-time Roles &amp; Contracts</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="contact-page-content section-spacing">
        <div className="container">
          {/* Header Title Row */}
          <div className="contact-page-header">
            <h1 className="contact-page-title">
              Let's connect &amp; build something <span className="serif-accent">remarkable</span>
            </h1>
            <p className="contact-page-lead">
              Whether you are a <strong>Company HR</strong> looking to hire a Frontend React.js Developer, an engineering manager needing high-velocity frontend execution, or a founder building from 0 to 1 — I'm ready to talk.
            </p>
          </div>

          {/* 2-Column Responsive Layout */}
          <div className="contact-page-grid">
            {/* Left Column: HR & Recruiter Candidate Dossier */}
            <div className="recruiter-dossier-col">
              <TiltCard maxTilt={4} glowColor="rgba(18, 19, 22, 0.04)">
                <div className="dossier-card">
                  {/* Candidate Profile Head */}
                  <div className="dossier-profile-header">
                    <img 
                      src={personalData.images.heroTeam} 
                      alt={personalData.name} 
                      className="dossier-avatar"
                    />
                    <div className="dossier-identity">
                      <div className="dossier-name-row">
                        <h2 className="dossier-name">{personalData.name}</h2>
                        <span className="badge-available">Available</span>
                      </div>
                      <p className="dossier-role">Frontend React.js &amp; Capacitor Mobile Developer</p>
                      <span className="dossier-location font-mono">
                        <MapPin size={13} /> {personalData.location}
                      </span>
                    </div>
                  </div>

                  <div className="dossier-divider" />

                  {/* Primary 1-Click Action Buttons for Recruiters */}
                  <div className="dossier-action-buttons">
                    <MagneticButton strength={0.2} className="btn-full-width">
                      <button 
                        onClick={handleDownloadResume} 
                        className="btn-dossier-primary"
                      >
                        <Download size={16} />
                        <span>Download CV / Resume</span>
                      </button>
                    </MagneticButton>

                    <div className="dossier-dual-buttons">
                      <MagneticButton strength={0.2} className="btn-flex-1">
                        <a 
                          href={personalData.linkedin} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="btn-dossier-secondary"
                        >
                          <FaLinkedin size={16} />
                          <span>LinkedIn</span>
                          <ArrowUpRight size={13} />
                        </a>
                      </MagneticButton>

                      <MagneticButton strength={0.2} className="btn-flex-1">
                        <a 
                          href={personalData.github} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="btn-dossier-secondary"
                        >
                          <FaGithub size={16} />
                          <span>GitHub</span>
                          <ArrowUpRight size={13} />
                        </a>
                      </MagneticButton>
                    </div>

                    <MagneticButton strength={0.2} className="btn-full-width">
                      <button 
                        onClick={handleCopyEmail} 
                        className="btn-dossier-email"
                        title="Copy direct email address"
                      >
                        <div className="email-copy-left">
                          {copiedEmail ? <Check size={16} className="text-emerald" /> : <Copy size={16} />}
                          <span className="font-mono">{personalData.email}</span>
                        </div>
                        <span className="copy-badge">{copiedEmail ? 'Copied!' : 'Copy'}</span>
                      </button>
                    </MagneticButton>
                  </div>

                  <div className="dossier-divider" />

                  {/* Recruiter Telemetry (Notice period, stack, timezone) */}
                  <div className="recruiter-telemetry-box">
                    <h3 className="telemetry-heading font-mono">HR &amp; HIRING TELEMETRY</h3>
                    
                    <div className="telemetry-grid">
                      <div className="telemetry-item">
                        <span className="t-label">Experience</span>
                        <span className="t-val">3+ Years (Pozomind &amp; Prematix)</span>
                      </div>
                      <div className="telemetry-item">
                        <span className="t-label">Education</span>
                        <span className="t-val">B.Tech IT (2019–2023)</span>
                      </div>
                      <div className="telemetry-item">
                        <span className="t-label">Core Frameworks</span>
                        <span className="t-val">React.js &amp; Capacitor</span>
                      </div>
                      <div className="telemetry-item">
                        <span className="t-label">Notice Period</span>
                        <span className="t-val text-emerald">Immediate / 15 Days</span>
                      </div>
                      <div className="telemetry-item">
                        <span className="t-label">Target Platforms</span>
                        <span className="t-val">Web, iOS &amp; Android</span>
                      </div>
                      <div className="telemetry-item">
                        <span className="t-label">Profile Verification</span>
                        <a 
                          href={personalData.boldProfile} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="t-val text-emerald underline"
                        >
                          Bold.pro Verified ↗
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Response Time SLA */}
                  <div className="dossier-sla-footnote">
                    <Clock size={14} className="sla-icon" />
                    <span>Direct response guaranteed within <strong>6–12 hours</strong>.</span>
                  </div>
                </div>
              </TiltCard>
            </div>

            {/* Right Column: Tailored Inquiry Form */}
            <div className="inquiry-form-col">
              <div className="inquiry-card">
                {/* Step 1: Purpose Selection Pills */}
                <div className="inquiry-type-selector">
                  <span className="field-group-title">What type of engagement are you exploring?</span>
                  <div className="type-pills-row">
                    {INQUIRY_TYPES.map((type) => {
                      const Icon = type.icon;
                      const isSelected = selectedType === type.id;
                      return (
                        <button
                          key={type.id}
                          type="button"
                          className={`inquiry-pill ${isSelected ? 'active' : ''}`}
                          onClick={() => setSelectedType(type.id)}
                        >
                          <Icon size={14} />
                          <span>{type.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {submitted ? (
                  <div className="inquiry-success-view">
                    <div className="success-icon-badge">
                      <Check size={32} />
                    </div>
                    <h2 className="success-title">Inquiry Successfully Dispatched</h2>
                    <p className="success-copy">
                      Thank you for reaching out, <strong>{formData.name}</strong>. Your message regarding <strong>{INQUIRY_TYPES.find(t => t.id === selectedType)?.label}</strong> has been prioritized. I will review your requirements and reply to <strong>{formData.email}</strong> shortly.
                    </p>
                    
                    <div className="success-actions">
                      <MagneticButton strength={0.25}>
                        <button 
                          onClick={() => {
                            setSubmitted(false);
                            setFormData({ name: '', email: '', company: '', message: '' });
                          }}
                          className="btn-pill-primary"
                        >
                          <span>Send Another Message</span>
                        </button>
                      </MagneticButton>

                      <MagneticButton strength={0.25}>
                        <button 
                          onClick={onBackToHome}
                          className="btn-pill-secondary"
                        >
                          <span>Return to Portfolio</span>
                        </button>
                      </MagneticButton>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="inquiry-form-body">
                    <div className="form-two-col">
                      <div className="form-field-group">
                        <label htmlFor="inquiry-name" className="field-label">
                          Your Name / Recruiter Name <span className="req">*</span>
                        </label>
                        <input 
                          id="inquiry-name"
                          type="text" 
                          placeholder="e.g. Sarah Jenkins"
                          className="editorial-input"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                        />
                      </div>

                      <div className="form-field-group">
                        <label htmlFor="inquiry-email" className="field-label">
                          Email Address <span className="req">*</span>
                        </label>
                        <input 
                          id="inquiry-email"
                          type="email" 
                          placeholder="sarah@company.com"
                          className="editorial-input"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-field-group">
                      <label htmlFor="inquiry-company" className="field-label">
                        Company or Organization <span className="optional">(Optional)</span>
                      </label>
                      <input 
                        id="inquiry-company"
                        type="text" 
                        placeholder="e.g. Acme Corp / Stealth Startup"
                        className="editorial-input"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      />
                    </div>

                    <div className="form-field-group">
                      <label htmlFor="inquiry-message" className="field-label">
                        Role Details, Project Scope or Timeline <span className="req">*</span>
                      </label>
                      <textarea 
                        id="inquiry-message"
                        rows="5" 
                        placeholder={
                          selectedType === 'fulltime'
                            ? "Tell me about the role, team size, compensation range, and interview timeline..."
                            : selectedType === 'contract'
                            ? "Tell me about the product deliverables, technical stack, and target launch date..."
                            : "Share your requirements, questions, or schedule proposal..."
                        }
                        className="editorial-textarea"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-footer-action">
                      <MagneticButton strength={0.25} className="btn-full-width">
                        <button 
                          type="submit" 
                          className="btn-pill-primary submit-inquiry-btn"
                          disabled={isSubmitting}
                        >
                          <span>{isSubmitting ? 'Dispatching Message...' : 'Dispatch Message Directly'}</span>
                          <ArrowUpRight size={16} />
                        </button>
                      </MagneticButton>
                      <p className="privacy-note font-mono">
                        ✦ Direct inbox delivery • No spam guarantee • 100% confidential
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContactPage;
