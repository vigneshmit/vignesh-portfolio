import React, { useState, useEffect } from 'react';
import { personalData } from '../../data/portfolioData';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { Button } from '../common/Button';
import { 
  Menu, X, Sparkles, Code2, Send, FolderGit2, Cpu, User, Briefcase, Workflow 
} from 'lucide-react';
import { FaReact } from 'react-icons/fa';
import './Navbar.scss';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home', icon: FaReact },
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'process', label: 'Process', icon: Workflow },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'playground', label: 'Playground', icon: Sparkles },
  { id: 'contact', label: 'Contact', icon: Send },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const sectionIds = NAV_ITEMS.map((item) => item.id);
  const activeSection = useScrollSpy(sectionIds, 150);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -70; // Header height offset
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Brand / Logo */}
        <a 
          href="#hero" 
          className="navbar-brand"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('hero');
          }}
          data-cursor="hover"
        >
          <div className="brand-icon-box">
            <FaReact className="react-spin-icon" />
          </div>
          <div className="brand-text">
            <span className="brand-name font-mono">{personalData.shortName}</span>
            <span className="brand-dot">.dev</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav">
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="nav-item">
                  <button
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    onClick={() => scrollToSection(item.id)}
                    data-cursor="hover"
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="active-pill" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right CTA & Availability Beacon */}
        <div className="navbar-actions">
          <div className="status-badge-compact" title={personalData.availability}>
            <span className="status-dot" />
            <span className="status-text font-mono">Available</span>
          </div>

          <Button
            variant="primary"
            size="sm"
            magnetic={true}
            onClick={() => scrollToSection('contact')}
            icon={<Send />}
            className="navbar-cta-btn"
          >
            Let's Talk
          </Button>

          {/* Mobile Hamburger Toggle */}
          <button
            className="mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            data-cursor="hover"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-content">
          <div className="mobile-drawer-header">
            <span className="font-mono text-gradient">Menu Navigation</span>
            <button 
              className="drawer-close-btn" 
              onClick={() => setMobileMenuOpen(false)}
            >
              <X />
            </button>
          </div>
          <ul className="mobile-nav-list">
            {NAV_ITEMS.map((item, index) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} style={{ animationDelay: `${index * 50}ms` }}>
                  <button
                    className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                    onClick={() => scrollToSection(item.id)}
                  >
                    <span className="link-icon"><Icon /></span>
                    <span className="link-label">{item.label}</span>
                    {isActive && <span className="mobile-active-dot" />}
                  </button>
                </li>
              );
            })}
          </ul>
          
          <div className="mobile-drawer-footer">
            <Button
              variant="primary"
              size="md"
              onClick={() => scrollToSection('contact')}
              icon={<Send />}
              style={{ width: '100%' }}
            >
              Get In Touch
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
