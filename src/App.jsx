import React, { useState } from 'react';
import { useLenis } from './hooks/useLenis';
import { LoadingScreen } from './components/layout/LoadingScreen';
import { CustomCursor } from './components/common/CustomCursor';
import { ScrollProgress } from './components/common/ScrollProgress';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Sections
import { Hero } from './sections/Hero/Hero';
import { About } from './sections/About/About';
import { Skills } from './sections/Skills/Skills';
import { Mindset } from './sections/Mindset/Mindset';
import { Experience } from './sections/Experience/Experience';
import { Projects } from './sections/Projects/Projects';
import { UIPlayground } from './sections/UIPlayground/UIPlayground';
import { Stats } from './sections/Stats/Stats';
import { Testimonials } from './sections/Testimonials/Testimonials';
import { Contact } from './sections/Contact/Contact';

export const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  // Initialize 60fps Lenis Smooth Scrolling
  useLenis();

  return (
    <div className="portfolio-app-root">
      {/* Loading Screen Overlay */}
      {isLoading && (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      )}

      {/* Desktop Interactive Custom Cursor */}
      <CustomCursor />

      {/* Viewport Scroll Progress Bar */}
      <ScrollProgress />

      {/* Ambient Lighting & Geometric Grid Layers */}
      <div className="ambient-bg" aria-hidden="true">
        <div className="glow-orb orb-1" />
        <div className="glow-orb orb-2" />
        <div className="glow-orb orb-3" />
        <div className="grid-pattern" />
      </div>

      {/* Sticky Navigation Bar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="main-content-flow">
        <Hero />
        <About />
        <Skills />
        <Mindset />
        <Experience />
        <Projects />
        <UIPlayground />
        <Stats />
        <Testimonials />
        <Contact />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};

export default App;
