const fs = require('fs');
const path = require('path');

const publicDir = path.resolve('public');

// High-Contrast Luxury 3D Faceted V Emblem SVG
const vLogoSvg = `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Dark Obsidian Badge Frame for Maximum Contrast on Light & Dark Backgrounds -->
  <rect width="100" height="100" rx="24" fill="#121316" />
  <rect x="1" y="1" width="98" height="98" rx="23" stroke="rgba(255, 255, 255, 0.18)" stroke-width="1.5" />

  <defs>
    <!-- Left Wing Outer Shading -->
    <linearGradient id="vFacetLeftOuter" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#CBD5E1" />
      <stop offset="50%" stop-color="#64748B" />
      <stop offset="100%" stop-color="#1E293B" />
    </linearGradient>

    <!-- Left Wing Specular Blade (Ultra-High Key Silver White) -->
    <linearGradient id="vFacetLeftInner" x1="10%" y1="0%" x2="90%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" />
      <stop offset="25%" stop-color="#F8FAFC" />
      <stop offset="60%" stop-color="#E2E8F0" />
      <stop offset="100%" stop-color="#94A3B8" />
    </linearGradient>

    <!-- Right Wing Center Facet -->
    <linearGradient id="vFacetRightMain" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" />
      <stop offset="35%" stop-color="#CBD5E1" />
      <stop offset="100%" stop-color="#475569" />
    </linearGradient>

    <!-- Right Wing Outer Facet (Graphite Dark) -->
    <linearGradient id="vFacetRightOuter" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#94A3B8" />
      <stop offset="45%" stop-color="#475569" />
      <stop offset="100%" stop-color="#0F172A" />
    </linearGradient>

    <!-- Right Wing Top Bevel Slice -->
    <linearGradient id="vFacetRightBevel" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" />
      <stop offset="100%" stop-color="#94A3B8" />
    </linearGradient>

    <!-- Ambient Shadow Under the 3D V Shape -->
    <filter id="vDepthShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000000" flood-opacity="0.6" />
    </filter>
  </defs>

  <!-- Centered Bold 3D V Monogram -->
  <g filter="url(#vDepthShadow)" transform="translate(50, 50) scale(0.82) translate(-50, -50)">
    <!-- Facet 1: Left Wing Outer Shadow Plane -->
    <path d="M21 16 L50 88 L38 56 Z" fill="url(#vFacetLeftOuter)" />

    <!-- Facet 2: Left Wing Inner Specular Spine (Reflective Blade) -->
    <path d="M21 16 L38 56 L50 88 L53 74 L40 38 Z" fill="url(#vFacetLeftInner)" />

    <!-- Facet 3: Right Wing Inner Center Plane -->
    <path d="M50 88 L53 74 L67 26 L59 30 Z" fill="url(#vFacetRightMain)" />

    <!-- Facet 4: Right Wing Main Outer Facet (Origami Prism) -->
    <path d="M53 74 L81 14 L67 26 Z" fill="url(#vFacetRightOuter)" />

    <!-- Facet 5: Right Wing Top Bevel Angle -->
    <path d="M67 26 L81 14 L77 24 Z" fill="url(#vFacetRightBevel)" />
  </g>
</svg>`;

// Write public/v-logo.svg and public/favicon.svg
fs.writeFileSync(path.join(publicDir, 'v-logo.svg'), vLogoSvg.trim());
fs.writeFileSync(path.join(publicDir, 'favicon.svg'), vLogoSvg.trim());

console.log('Saved high-contrast SVG emblem to public/favicon.svg and public/v-logo.svg!');
