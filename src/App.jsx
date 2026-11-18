import React, { useState, useEffect } from 'react';
import { useLenis, getLenis } from './hooks/useLenis';
import { ScrollProgress } from './components/common/ScrollProgress';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

import { Hero } from './sections/Hero/Hero';
import { Competencies } from './sections/Competencies/Competencies';
import { Experience } from './sections/Experience/Experience';
import { EngagementTiers } from './sections/EngagementTiers/EngagementTiers';
import { Projects } from './sections/Projects/Projects';
import { TechEcosystem } from './sections/TechEcosystem/TechEcosystem';
import { CaseStudySpotlight } from './sections/CaseStudySpotlight/CaseStudySpotlight';
import { CtaBanner } from './sections/CtaBanner/CtaBanner';
import { Disclosures } from './sections/Disclosures/Disclosures';

import { ContactPage } from './pages/ContactPage/ContactPage';

export const App = () => {
  const [currentPage, setCurrentPage] = useState(() => {
    const hash = window.location.hash;
    return hash === '#/contact' || hash === '#contact' ? 'contact' : 'home';
  });

  useLenis();

  useEffect(() => {
    const handlePopState = () => {
      const hash = window.location.hash;
      if (hash === '#/contact' || hash === '#contact') {
        setCurrentPage('contact');
      } else {
        setCurrentPage('home');
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
      getLenis()?.scrollTo(0, { immediate: true });
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const navigateToContact = () => {
    window.history.pushState({ page: 'contact' }, '', '#/contact');
    setCurrentPage('contact');
    window.scrollTo({ top: 0, behavior: 'instant' });
    getLenis()?.scrollTo(0, { immediate: true });
  };

  const navigateToHome = () => {
    window.history.pushState({ page: 'home' }, '', '#/');
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'instant' });
    getLenis()?.scrollTo(0, { immediate: true });
  };

  return (
    <div className="portfolio-app-root">
      <ScrollProgress />

      <div className="ambient-bg" aria-hidden="true">
        <div className="grid-pattern" />
      </div>

      {currentPage === 'contact' ? (
        <ContactPage onBackToHome={navigateToHome} />
      ) : (
        <>
          <Navbar onOpenContact={navigateToContact} />

          <main className="main-content-flow">
            <Hero onOpenContact={navigateToContact} />
            <Competencies />
            <Experience />
            <EngagementTiers onOpenContact={navigateToContact} />
            <Projects />
            <TechEcosystem />
            <CaseStudySpotlight onOpenContact={navigateToContact} />
            <CtaBanner onOpenContact={navigateToContact} />
            <Disclosures />
          </main>
        </>
      )}

      <Footer />
    </div>
  );
};

export default App;
