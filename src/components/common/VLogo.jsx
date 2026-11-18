import React from 'react';
import './VLogo.scss';

export const VLogo = ({ size = 26, variant = 'dark', className = '', ...props }) => {
  const isLight = variant === 'light';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`v-standalone-icon ${isLight ? 'is-light' : 'is-dark'} ${className}`}
      aria-label="Vignesh Monogram"
      {...props}
    >
      <defs>
        {isLight ? (
          <>
            {/* Light / Silver Gradients for Dark Backgrounds (e.g. Footer) */}
            <linearGradient id="vLightLeftOuter" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#CBD5E1" />
              <stop offset="50%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>

            <linearGradient id="vLightLeftInner" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="25%" stopColor="#F8FAFC" />
              <stop offset="60%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>

            <linearGradient id="vLightRightMain" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="35%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>

            <linearGradient id="vLightRightOuter" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#94A3B8" />
              <stop offset="45%" stopColor="#475569" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>

            <linearGradient id="vLightRightBevel" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>
          </>
        ) : (
          <>
            {/* Sleek Obsidian Black & Charcoal Gradients for Light Backgrounds (e.g. Navbar) */}
            <linearGradient id="vDarkLeftOuter" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3F3F46" />
              <stop offset="50%" stopColor="#27272A" />
              <stop offset="100%" stopColor="#09090B" />
            </linearGradient>

            <linearGradient id="vDarkLeftInner" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#52525B" />
              <stop offset="35%" stopColor="#27272A" />
              <stop offset="75%" stopColor="#18181B" />
              <stop offset="100%" stopColor="#09090B" />
            </linearGradient>

            <linearGradient id="vDarkRightMain" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#52525B" />
              <stop offset="40%" stopColor="#27272A" />
              <stop offset="100%" stopColor="#18181B" />
            </linearGradient>

            <linearGradient id="vDarkRightOuter" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#27272A" />
              <stop offset="50%" stopColor="#18181B" />
              <stop offset="100%" stopColor="#000000" />
            </linearGradient>

            <linearGradient id="vDarkRightBevel" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#71717A" />
              <stop offset="100%" stopColor="#3F3F46" />
            </linearGradient>
          </>
        )}
      </defs>

      {/* Pure Standalone 3D Faceted V (No enclosing box or background) */}
      <g>
        {/* Facet 1: Left Wing Outer */}
        <path
          d="M18 14 L50 92 L38 56 Z"
          fill={isLight ? 'url(#vLightLeftOuter)' : 'url(#vDarkLeftOuter)'}
          stroke={isLight ? 'rgba(255, 255, 255, 0.25)' : 'rgba(18, 19, 22, 0.35)'}
          strokeWidth="0.8"
          strokeLinejoin="round"
        />

        {/* Facet 2: Left Wing Inner Specular Spine */}
        <path
          d="M18 14 L38 56 L50 92 L53 74 L40 36 Z"
          fill={isLight ? 'url(#vLightLeftInner)' : 'url(#vDarkLeftInner)'}
          stroke={isLight ? 'rgba(255, 255, 255, 0.35)' : 'rgba(255, 255, 255, 0.15)'}
          strokeWidth="0.8"
          strokeLinejoin="round"
        />

        {/* Facet 3: Right Wing Inner Center Plane */}
        <path
          d="M50 92 L53 74 L68 26 L60 30 Z"
          fill={isLight ? 'url(#vLightRightMain)' : 'url(#vDarkRightMain)'}
          stroke={isLight ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.12)'}
          strokeWidth="0.8"
          strokeLinejoin="round"
        />

        {/* Facet 4: Right Wing Main Outer Facet */}
        <path
          d="M53 74 L82 12 L68 26 Z"
          fill={isLight ? 'url(#vLightRightOuter)' : 'url(#vDarkRightOuter)'}
          stroke={isLight ? 'rgba(255, 255, 255, 0.15)' : 'rgba(18, 19, 22, 0.3)'}
          strokeWidth="0.8"
          strokeLinejoin="round"
        />

        {/* Facet 5: Right Wing Top Bevel Angle */}
        <path
          d="M68 26 L82 12 L78 24 Z"
          fill={isLight ? 'url(#vLightRightBevel)' : 'url(#vDarkRightBevel)'}
          stroke={isLight ? 'rgba(255, 255, 255, 0.4)' : 'rgba(255, 255, 255, 0.2)'}
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
};

export default VLogo;
