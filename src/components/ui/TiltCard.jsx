import React, { useRef, useEffect } from 'react';

export const TiltCard = ({ 
  children, 
  className = '', 
  maxTilt = 4, 
  perspective = 1000, 
  glow = true,
  glowColor = 'rgba(18, 19, 22, 0.04)',
  ...props 
}) => {
  const containerRef = useRef(null);
  const innerRef = useRef(null);
  const glowRef = useRef(null);
  const rafId = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const inner = innerRef.current;
    const glowEl = glowRef.current;
    if (!container || !inner) return;

    let targetRotX = 0;
    let targetRotY = 0;
    let mousePctX = 50;
    let mousePctY = 50;
    let isHovering = false;

    const updateTransform = () => {
      if (isHovering) {
        inner.style.transform = `rotateX(${targetRotX}deg) rotateY(${targetRotY}deg) translateY(-3px)`;
        if (glowEl) {
          glowEl.style.opacity = '1';
          glowEl.style.background = `radial-gradient(circle at ${mousePctX}% ${mousePctY}%, ${glowColor} 0%, transparent 65%)`;
        }
      } else {
        inner.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0px)';
        if (glowEl) {
          glowEl.style.opacity = '0';
        }
      }
      rafId.current = null;
    };

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      mousePctX = (mouseX / rect.width) * 100;
      mousePctY = (mouseY / rect.height) * 100;

      targetRotY = ((mouseX - rect.width / 2) / (rect.width / 2)) * maxTilt;
      targetRotX = -((mouseY - rect.height / 2) / (rect.height / 2)) * maxTilt;

      isHovering = true;
      if (!rafId.current) {
        rafId.current = requestAnimationFrame(updateTransform);
      }
    };

    const handleMouseEnter = () => {
      isHovering = true;
      inner.style.transition = 'transform 0.12s cubic-bezier(0.16, 1, 0.3, 1)';
    };

    const handleMouseLeave = () => {
      isHovering = false;
      inner.style.transition = 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)';
      if (!rafId.current) {
        rafId.current = requestAnimationFrame(updateTransform);
      }
    };

    container.addEventListener('mousemove', handleMouseMove, { passive: true });
    container.addEventListener('mouseenter', handleMouseEnter);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseenter', handleMouseEnter);
      container.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [maxTilt, glowColor]);

  return (
    <div
      ref={containerRef}
      className={`tilt-card-container ${className}`}
      style={{
        perspective: `${perspective}px`,
        transformStyle: 'preserve-3d',
      }}
      {...props}
    >
      <div
        ref={innerRef}
        className="tilt-card-inner"
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
      >
        {children}
        {glow && (
          <div
            ref={glowRef}
            className="tilt-card-glow"
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: 'inherit',
              pointerEvents: 'none',
              opacity: 0,
              transition: 'opacity 0.25s ease',
              zIndex: 1,
            }}
          />
        )}
      </div>
    </div>
  );
};

export default TiltCard;
