import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * High-Performance Deep Cinematic Scroll Reveal Hook
 * Optimized for 60 FPS hardware acceleration with zero blur lag.
 */
export const useScrollReveal = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // 1. Reveal headers and text elements (Snappy, deep, natural drift)
      const revealItems = el.querySelectorAll('.reveal-fade-up');
      if (revealItems.length > 0) {
        gsap.fromTo(
          revealItems,
          {
            opacity: 0,
            y: 18,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            stagger: 0.08,
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }

      // 2. Reveal grid cards with staggered elevation
      const staggerCards = el.querySelectorAll('.reveal-stagger-card');
      if (staggerCards.length > 0) {
        const triggerEl = staggerCards[0].parentElement || el;
        gsap.fromTo(
          staggerCards,
          {
            opacity: 0,
            y: 22,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            stagger: 0.08,
            scrollTrigger: {
              trigger: triggerEl,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return containerRef;
};

export default useScrollReveal;
