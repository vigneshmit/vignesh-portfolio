import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance = null;

/**
 * Returns the current active Lenis instance
 */
export const getLenis = () => lenisInstance;

/**
 * Smoothly scrolls to a target section or offset using Lenis
 * @param {string|number|HTMLElement} target - Element ID, CSS selector, DOM node, or pixel number
 * @param {object} options - Optional parameters (offset, duration, easing, etc.)
 */
export const smoothScrollTo = (target, options = {}) => {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      offset: -80,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      ...options,
    });
    return;
  }

  // Fallback if Lenis is not instantiated yet
  if (typeof target === 'string') {
    const selector = target.startsWith('#') ? target : `#${target}`;
    const el = document.querySelector(selector);
    if (el) {
      const yOffset = options.offset ?? -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  } else if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' });
  } else if (target instanceof HTMLElement) {
    const yOffset = options.offset ?? -80;
    const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
};

export const useLenis = () => {
  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      autoRaf: true,
      autoToggle: true,
      anchors: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: false, // Ensure smooth scroll works even if OS reduced motion is flagged
    });

    lenisInstance = lenis;
    window.lenis = lenis;

    // Sync Lenis scroll events with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Keep Lenis dimensions accurate across dynamic content changes
    const handleResize = () => lenis.resize();
    window.addEventListener('resize', handleResize);

    const timer = setTimeout(() => {
      lenis.resize();
    }, 400);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
      lenis.destroy();
      lenisInstance = null;
      window.lenis = null;
    };
  }, []);

  return lenisInstance;
};

export default useLenis;
