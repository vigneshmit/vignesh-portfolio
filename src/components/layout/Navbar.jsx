import React, { useState, useEffect } from 'react';
import { personalData } from '../../data/portfolioData';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { smoothScrollTo } from '../../hooks/useLenis';
import { MagneticButton } from '../common/MagneticButton';
import { VLogo } from '../common/VLogo';
import './Navbar.scss';

const NAV_ITEMS = [
  { id: 'hero', label: 'Overview' },
  { id: 'competencies', label: 'Capabilities' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'faq', label: 'FAQ' },
];

export const Navbar = ({ onOpenContact }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(currentScrollY > 40);

          // Near top of page: always reveal
          if (currentScrollY <= 80) {
            setIsVisible(true);
          } else {
            const delta = currentScrollY - lastScrollY;

            // Threshold of 8px prevents accidental trigger on micro-movements
            if (delta > 8) {
              // Scrolling down -> hide navbar
              setIsVisible(false);
            } else if (delta < -8) {
              // Scrolling up -> reveal navbar immediately
              setIsVisible(true);
            }
          }

          lastScrollY = Math.max(0, currentScrollY);
          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    smoothScrollTo(`#${id}`, { offset: -80 });
  };

  const showNavbar = isVisible || mobileMenuOpen;

  return (
    <header className={`editorial-navbar ${isScrolled ? 'scrolled' : ''} ${showNavbar ? 'nav-visible' : 'nav-hidden'}`}>
      <div className="navbar-inner">
        {/* Brand Monogram / Name */}
        <a 
          href="#hero" 
          className="brand-logo"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('hero');
          }}
        >
          <VLogo size={24} variant="dark" className="brand-v-logo" />
          <span className="brand-title">{personalData.brandName || personalData.name}</span>
        </a>

        {/* Center Pill Navigation */}
        <nav className="desktop-pill-nav">
          <ul className="nav-pill-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button 
                  className="nav-pill-item"
                  onClick={() => scrollToSection(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right CTA */}
        <div className="navbar-right-actions">
          <MagneticButton strength={0.25}>
            <button 
              className="btn-pill-primary navbar-cta-btn"
              onClick={() => {
                if (onOpenContact) {
                  onOpenContact();
                } else {
                  scrollToSection('contact');
                }
              }}
            >
              <span>Get in Touch</span>
              <ArrowUpRight size={15} />
            </button>
          </MagneticButton>

          {/* Mobile Hamburger Toggle */}
          <button
            className="mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-nav-dropdown">
          <div className="mobile-nav-content">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                className="mobile-nav-link"
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </button>
            ))}
            <button 
              className="btn-pill-primary mobile-cta"
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenContact) onOpenContact();
                else scrollToSection('contact');
              }}
            >
              <span>Get in Touch</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
