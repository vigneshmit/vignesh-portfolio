import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { personalData } from '../../data/portfolioData';
import { SectionTitle } from '../../components/common/SectionTitle';
import { Button } from '../../components/common/Button';
import { TiltCard } from '../../components/ui/TiltCard';
import { 
  Send, Mail, Copy, Check, Sparkles, MapPin, Calendar, MessageSquare 
} from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import './Contact.scss';

export const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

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
        origin: { y: 0.6 },
        colors: ['#6366f1', '#06b6d4', '#10b981', '#f43f5e']
      });
    }, 1000);
  };

  return (
    <section id="contact" className="contact-section section-spacing">
      <div className="container">
        <SectionTitle
          badge="Initiate Dialogue"
          title="Have an ambitious idea?"
          highlight="Let's build something great."
          subtitle="Whether you're looking for a Senior React Engineer, custom design system, or a high-craft product frontend—my inbox is open."
          align="center"
        />

        <div className="contact-grid">
          {/* Left Column: Direct Info & Quick Copy */}
          <div className="contact-info-col">
            <TiltCard maxTilt={6} className="contact-info-tilt" glowColor="rgba(99, 102, 241, 0.2)">
              <div className="contact-info-card glow-card">
                <div className="info-card-top">
                  <div className="availability-pill">
                    <span className="status-dot" />
                    <span className="font-mono">Available for New Projects</span>
                  </div>
                  <h3 className="info-headline">Direct Channels</h3>
                  <p className="info-sub">Feel free to reach out via email, LinkedIn, or schedule a technical chat.</p>
                </div>

                {/* Email Copy Card */}
                <div className="email-copy-box">
                  <div className="email-meta">
                    <span className="label font-mono">PRIMARY INBOX</span>
                    <span className="email-text font-mono">{personalData.email}</span>
                  </div>
                  <button 
                    className="copy-btn" 
                    onClick={handleCopyEmail}
                    title="Copy Email Address"
                    data-cursor="hover"
                  >
                    {copiedEmail ? <Check className="copied-icon" /> : <Copy />}
                    <span className="font-mono">{copiedEmail ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>

                {/* Location & Timezone */}
                <div className="info-details-list font-mono">
                  <div className="info-detail-item">
                    <MapPin className="item-icon" />
                    <span>{personalData.location}</span>
                  </div>
                  <div className="info-detail-item">
                    <Calendar className="item-icon" />
                    <span>Response Time: Sub 24 Hours</span>
                  </div>
                </div>

                {/* Social Connect Buttons */}
                <div className="info-social-links">
                  <a href={personalData.github} target="_blank" rel="noreferrer" className="social-box" data-cursor="hover">
                    <FaGithub />
                    <span className="font-mono">GitHub</span>
                  </a>
                  <a href={personalData.linkedin} target="_blank" rel="noreferrer" className="social-box" data-cursor="hover">
                    <FaLinkedinIn />
                    <span className="font-mono">LinkedIn</span>
                  </a>
                  <a href={personalData.twitter} target="_blank" rel="noreferrer" className="social-box" data-cursor="hover">
                    <FaTwitter />
                    <span className="font-mono">Twitter</span>
                  </a>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="contact-form-col">
            <div className="contact-form-wrapper glow-card">
              {submitted ? (
                <div className="form-success-message">
                  <div className="success-icon-box">
                    <Sparkles className="spark-icon" />
                  </div>
                  <h3 className="success-title">Message Transmitted!</h3>
                  <p className="success-desc">
                    Thank you for reaching out, {formData.name}. I've received your note and will get back to you shortly.
                  </p>
                  <Button
                    variant="outline"
                    size="md"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <h3 className="form-title">Send a Direct Message</h3>

                  <div className="form-row-dual">
                    {/* Name */}
                    <div className="form-group">
                      <label className="form-label font-mono">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Alex Parker"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="form-input"
                      />
                    </div>

                    {/* Email */}
                    <div className="form-group">
                      <label className="form-label font-mono">Your Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="alex@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="form-input"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="form-group">
                    <label className="form-label font-mono">Project Scope / Subject</label>
                    <input
                      type="text"
                      placeholder="e.g. React Frontend Development / UI Consultation"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="form-input"
                    />
                  </div>

                  {/* Message */}
                  <div className="form-group">
                    <label className="form-label font-mono">Project Details *</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell me about your product vision, tech requirements, and timeline..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="form-textarea"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    variant="glow"
                    size="lg"
                    disabled={isSubmitting}
                    icon={<Send />}
                    magnetic={true}
                    style={{ width: '100%' }}
                    data-cursor="hover"
                  >
                    {isSubmitting ? 'Transmitting Message...' : 'Transmit Message'}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
