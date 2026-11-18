import React, { useState, useEffect, useRef } from 'react';

export const AnimatedCounter = ({ value = '0', duration = 1600 }) => {
  const strVal = String(value);
  const match = strVal.match(/^([^0-9.]*)([0-9.]+)(.*)$/);
  
  const [displayValue, setDisplayValue] = useState(() => 
    match ? `${match[1] || ''}0${match[3] || ''}` : strVal
  );
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    if (!match) return;

    const prefix = match[1] || '';
    const numericPart = parseFloat(match[2]);
    const suffix = match[3] || '';
    const isDecimal = match[2].includes('.');
    const decimalPlaces = isDecimal ? match[2].split('.')[1].length : 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          let startTimestamp = null;

          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const elapsed = timestamp - startTimestamp;
            const progress = Math.min(elapsed / duration, 1);

            const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            const currentNumber = ease * numericPart;

            setDisplayValue(
              `${prefix}${isDecimal ? currentNumber.toFixed(decimalPlaces) : Math.floor(currentNumber)}${suffix}`
            );

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setDisplayValue(strVal);
            }
          };

          requestAnimationFrame(step);
        }
      },
      { threshold: 0.1 }
    );

    const currentEl = elementRef.current;
    if (currentEl) {
      observer.observe(currentEl);
    }

    return () => {
      if (currentEl) {
        observer.unobserve(currentEl);
      }
    };
  }, [value, duration, hasAnimated, match, strVal]);

  return (
    <span ref={elementRef} className="animated-counter-val font-mono">
      {displayValue}
    </span>
  );
};

export default AnimatedCounter;
