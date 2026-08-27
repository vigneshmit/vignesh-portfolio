// =========================================================================
// PORTFOLIO CENTRAL DATA FILE
// (Easily customize your details, projects, skills, and experience here)
// =========================================================================

export const personalData = {
  // [REPLACEABLE] Your Name & Titles
  name: "Vignesh", // Replace with your full name
  shortName: "Vignesh",
  role: "Senior React.js & UI Engineer",
  tagline: "Crafting modern, tactile web applications, scalable design systems, and award-winning interactive user experiences.",
  availability: "Available for full-time & high-impact contracts",
  location: "India / Remote Worldwide",
  
  // [REPLACEABLE] Contact Info & Social Links
  email: "vignesh.dev@example.com", // Replace with your email
  github: "https://github.com/vigneshmit", // Replace with your GitHub URL
  linkedin: "https://linkedin.com", // Replace with your LinkedIn URL
  twitter: "https://twitter.com",
  resumeUrl: "#contact", // Replace with your resume link or PDF
  
  // Hero rotating phrases
  heroTitles: [
    "React Applications",
    "Design Systems",
    "Interactive 3D & GSAP Motion",
    "High-Performance Frontends",
    "Tactile Micro-Interactions"
  ],

  // Bio Points for About Me
  about: {
    story: `I am a frontend engineer with a relentless obsession for detail, micro-interactions, and scalable component architecture. Over the last 5+ years, I have engineered mission-critical React applications, established unified design systems, and pushed the boundaries of what browser interfaces can feel like.`,
    philosophy: `I bridge the gap between complex engineering logic and fluid design aesthetics. For me, high quality is not just about clean code—it's about 60fps animations, intuitive accessibility, and interfaces that feel effortless to touch and use.`,
    highlights: [
      { label: "Core Focus", value: "React 18/19, Modern Architecture, UI/UX" },
      { label: "Experience", value: "5+ Years Building Production Apps" },
      { label: "Engineering", value: "Component Systems, State Mgmt & Performance" },
      { label: "Motion", value: "GSAP, Framer Motion, Lenis Smooth Scroll" }
    ]
  }
};

// ==========================================
// SKILLS DATA (Categorized)
// ==========================================
export const skillsData = {
  frontend: [
    { name: "React.js", level: "Expert", desc: "Hooks, Context, Server Components, Custom Hooks, Suspense", icon: "FaReact", color: "#61DAFB" },
    { name: "Modern JavaScript", level: "Expert", desc: "ESNext, Async/Await, Web APIs, Closures, DOM Architecture", icon: "IoLogoJavascript", color: "#F7DF1E" },
    { name: "HTML5 & Semantic Web", level: "Expert", desc: "SEO architecture, WAI-ARIA Accessibility, Microdata", icon: "FaHtml5", color: "#E34F26" },
    { name: "CSS3 & Modern SCSS", level: "Expert", desc: "CSS Variables, Flexbox/Grid, Mixins, Glassmorphism, BEM", icon: "FaSass", color: "#CC6699" },
    { name: "Next.js / Vite", level: "Advanced", desc: "SSR, SSG, Code Splitting, Bundling optimization", icon: "SiNextdotjs", color: "#FFFFFF" },
    { name: "State Management", level: "Advanced", desc: "Zustand, Redux Toolkit, React Query / TanStack", icon: "SiRedux", color: "#764ABC" }
  ],
  uiEngineering: [
    { name: "Component Architecture", level: "Expert", desc: "Atomic design, Compound Components, Render Props", icon: "LuLayers", color: "#6366F1" },
    { name: "Design Systems", level: "Expert", desc: "Tokenization, Theme Engines, Component Documentation", icon: "LuPalette", color: "#A855F7" },
    { name: "GSAP & Web Motion", level: "Expert", desc: "ScrollTrigger, Timelines, SVG Morphing, Parallax", icon: "SiGreensock", color: "#88CE02" },
    { name: "Framer Motion", level: "Expert", desc: "Layout animations, Spring physics, Gesture recognizers", icon: "SiFramer", color: "#0055FF" },
    { name: "Responsive Layouts", level: "Expert", desc: "Mobile-first, Container queries, Fluid typography", icon: "LuMonitorSmartphone", color: "#06B6D4" },
    { name: "UI/UX & Micro-Interactions", level: "Expert", desc: "Haptic feedback, Skeleton loaders, Kinetic typography", icon: "LuSparkles", color: "#F59E0B" }
  ],
  tools: [
    { name: "Git & GitHub", level: "Expert", desc: "CI/CD Workflows, Branching strategies, Code reviews", icon: "FaGitAlt", color: "#F05032" },
    { name: "Vite & Tooling", level: "Advanced", desc: "HMR, Rollup plugins, PostCSS, Asset pipelines", icon: "SiVite", color: "#646CFF" },
    { name: "VS Code & Power Tools", level: "Expert", desc: "Debugging, Linters, Snippets, Performance profilers", icon: "VscCode", color: "#007ACC" },
    { name: "Figma to Code", level: "Expert", desc: "Auto-layout translation, Design inspection, SVG optimization", icon: "FaFigma", color: "#F24E1E" },
    { name: "Chrome DevTools & Lighthouse", level: "Expert", desc: "Memory leak analysis, 100 Core Web Vitals, Rendering inspection", icon: "LuCpu", color: "#10B981" }
  ]
};

// Continuous Marquee Tech List
export const marqueeTechList = [
  "React.js", "JavaScript ES6+", "GSAP Animations", "Vite", "SCSS & CSS3", 
  "Design Systems", "Framer Motion", "Lenis Smooth Scroll", "UI/UX Engineering", 
  "Responsive Web", "State Management", "Git & GitHub", "Web Performance"
];

// ==========================================
// HOW I BUILD — 5-STEP DEVELOPER MINDSET
// ==========================================
export const processSteps = [
  {
    step: "01",
    title: "Understand",
    subtitle: "Discovery & Problem Definition",
    description: "Deep dive into product requirements, user psychology, accessibility standards, and business goals before writing a single line of code.",
    deliverables: ["Product Scope Mapping", "User Flow Diagrams", "Design System Audits"]
  },
  {
    step: "02",
    title: "Structure",
    subtitle: "Frontend Architecture & Modularity",
    description: "Plan the component hierarchy, data flow, state management strategy, and API interaction layers for maintainable scalability.",
    deliverables: ["Component Breakdown", "State & Props Schema", "Folder & Asset Conventions"]
  },
  {
    step: "03",
    title: "Design",
    subtitle: "Tactile & Aesthetic Prototyping",
    description: "Translate visual ideas into responsive layout tokens, consistent spacing, glassmorphic surfaces, and curated typography.",
    deliverables: ["CSS Custom Properties", "Atomic Component Tokens", "Responsive Grid Layouts"]
  },
  {
    step: "04",
    title: "Develop",
    subtitle: "High-Performance React Implementation",
    description: "Craft reusable, performant React components with zero unnecessary re-renders, clean hooks, and seamless integrations.",
    deliverables: ["React Functional Components", "Custom React Hooks", "API Integration Layer"]
  },
  {
    step: "05",
    title: "Refine",
    subtitle: "Motion, Polish & Performance Tuning",
    description: "Infuse silky GSAP animations, Lenis smooth scrolling, micro-interactions, Core Web Vitals optimization, and cross-browser QA.",
    deliverables: ["60 FPS Transitions", "Lighthouse 95+ Audit", "Cross-Device Polish"]
  }
];

// ==========================================
// WORK EXPERIENCE DATA
// ==========================================
export const experienceData = [
  {
    id: 1,
    role: "Senior React & UI Engineer",
    company: "Nexus Creative Labs", // [REPLACEABLE]
    location: "San Francisco, CA",
    period: "2023 — Present",
    badge: "Current Role",
    description: "Leading frontend engineering for high-traffic SaaS dashboards, modern client portfolios, and enterprise design system initiatives.",
    achievements: [
      "Architected a scalable UI Component Library with 60+ modular React components, cutting team feature rollout time by 40%.",
      "Spearheaded GSAP and WebGL interactive experiences for flagship client product launches, resulting in an Awwwards Site of the Day nomination.",
      "Optimized Core Web Vitals score across 12 production apps from 64 to 98 through lazy hydration and asset bundling techniques."
    ],
    technologies: ["React.js", "GSAP ScrollTrigger", "SCSS", "Vite", "Design Systems", "Framer Motion"]
  },
  {
    id: 2,
    role: "Frontend Developer & UI Specialist",
    company: "Aura Fintech Platform", // [REPLACEABLE]
    location: "Austin, TX (Remote)",
    period: "2021 — 2023",
    badge: "Full-Time",
    description: "Developed real-time financial analytics dashboards, interactive charting widgets, and accessible account management interfaces.",
    achievements: [
      "Engineered real-time data visualization components processing 10k+ live crypto/equity data points with zero frame drops.",
      "Built multi-theme system (Dark Obsidian, Solarized, High Contrast) with zero-runtime CSS variables.",
      "Collaborated closely with Product and UX teams to implement comprehensive A/B testing interfaces."
    ],
    technologies: ["React.js", "JavaScript ESNext", "Chart.js", "Tailored SCSS", "REST APIs", "Zustand"]
  },
  {
    id: 3,
    role: "UI/UX Frontend Developer",
    company: "PixelCraft Digital Agency", // [REPLACEABLE]
    location: "New York, NY",
    period: "2019 — 2021",
    badge: "Full-Time",
    description: "Built custom interactive websites and eCommerce storefronts for high-profile lifestyle brands and tech startups.",
    achievements: [
      "Delivered 18+ custom interactive web applications with 100% on-time milestone fulfillment.",
      "Introduced modern responsive CSS grid and smooth scrolling frameworks, elevating agency standard deliverables."
    ],
    technologies: ["JavaScript", "React.js", "CSS Animations", "HTML5", "Git", "Figma"]
  }
];

// ==========================================
// FEATURED PROJECTS DATA
// ==========================================
export const projectsData = [
  {
    id: "project-1",
    title: "OmniFlow — Intelligent Cloud Studio",
    tagline: "Next-gen workflow automation platform with live node graph & analytics",
    category: "Web Application",
    featured: true,
    description: "A futuristic SaaS interface built for distributed engineering teams. Features a custom canvas workflow editor, live telemetry metrics, glassmorphic control panels, and fluid drag-and-drop interactions.",
    metrics: "40% faster workflow creation • 60 FPS Canvas Rendering",
    tags: ["React.js", "GSAP", "Canvas API", "SCSS", "Zustand"],
    liveUrl: "https://example.com/demo1",
    githubUrl: "https://github.com",
    previewColor: "#6366f1",
    accentGrad: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
    highlights: [
      "Interactive Node Connection Graph with real-time state visualization",
      "Dark Obsidian glassmorphic UI with zero layout shifts",
      "Dynamic data export & snapshot history manager"
    ]
  },
  {
    id: "project-2",
    title: "Vortex — Generative Audio & Synth Lab",
    tagline: "Interactive Web Audio synthesizer and visual spectrum analyzer",
    category: "Creative UI",
    featured: true,
    description: "An in-browser sound synthesizer and acoustic visualizer. Users can modulate sound waves, configure audio filters in real-time, and watch dynamic 3D-styled reactive waveforms rendered with buttery smoothness.",
    metrics: "Sub-5ms Audio Latency • 100% Client-side Web Audio",
    tags: ["React.js", "Web Audio API", "Framer Motion", "SCSS Modules", "Vite"],
    liveUrl: "https://example.com/demo2",
    githubUrl: "https://github.com",
    previewColor: "#06b6d4",
    accentGrad: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)",
    highlights: [
      "Real-time Fourier transform (FFT) spectrum visualizer",
      "Custom tactile rotary knobs & animated slider controls",
      "Preset sound bank with local storage persistence"
    ]
  },
  {
    id: "project-3",
    title: "Krypton — Decentralized Vault & Asset Terminal",
    tagline: "High-density crypto telemetry terminal with live order book and charts",
    category: "Fintech UI",
    featured: true,
    description: "A Bloomberg-inspired financial dashboard built for modern traders. Features lightning-fast WebSocket data streaming, depth charts, multi-pane customizable workspaces, and instant transaction simulators.",
    metrics: "10,000+ Realtime Updates/sec • 99.9% Frame Stability",
    tags: ["React.js", "WebSockets", "Data Visualization", "Modular SCSS"],
    liveUrl: "https://example.com/demo3",
    githubUrl: "https://github.com",
    previewColor: "#10b981",
    accentGrad: "linear-gradient(135deg, #10b981 0%, #06b6d4 100%)",
    highlights: [
      "Ultra responsive multi-grid split workspace layout",
      "Animated depth-of-market ticker and price alert triggers",
      "Keyboard shortcut commander for pro trading workflows"
    ]
  },
  {
    id: "project-4",
    title: "Aura — Unified Design System & Component Kit",
    tagline: "Multi-theme UI library with 70+ accessible React components",
    category: "Design System",
    featured: true,
    description: "A production-grade design system and interactive component playground used across 6 enterprise products. Includes dark/light tokens, strict WCAG AAA contrast compliance, and full keyboard navigation support.",
    metrics: "70+ React Components • 100% WCAG AAA Compliant",
    tags: ["React.js", "Design Tokens", "Accessibility", "SCSS Architecture"],
    liveUrl: "https://example.com/demo4",
    githubUrl: "https://github.com",
    previewColor: "#ec4899",
    accentGrad: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)",
    highlights: [
      "Dynamic CSS variable token engine with instant runtime switching",
      "Zero-dependency accessible modal, dropdown, and popover primitives",
      "Automated interactive documentation and code snippet generator"
    ]
  }
];

// ==========================================
// IMPACT STATS
// ==========================================
export const statsData = [
  { value: 5, suffix: "+", label: "Years Experience", detail: "Building modern web apps" },
  { value: 35, suffix: "+", label: "Projects Shipped", detail: "From concept to production" },
  { value: 80, suffix: "+", label: "Reusable Components", detail: "Engineered in design systems" },
  { value: 99, suffix: "%", label: "Client & Team Satisfaction", detail: "Consistent 5-star deliverables" }
];

// ==========================================
// TESTIMONIALS / COLLABORATION
// ==========================================
export const testimonialsData = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "VP of Product",
    company: "CloudScale HQ",
    avatar: "SJ",
    content: "Alex possesses the rare combination of deep architectural React knowledge and impeccable design sense. The animations and UI polish delivered on our flagship dashboard stunned our investors.",
    rating: 5
  },
  {
    id: 2,
    name: "David Chen",
    role: "Lead Frontend Architect",
    company: "Apex Digital Labs",
    avatar: "DC",
    content: "Working with Alex was a breath of fresh air. The component structure was clean, maintainable, and the 60fps GSAP transitions made our product feel like an Apple-level experience.",
    rating: 5
  },
  {
    id: 3,
    name: "Elena Rostova",
    role: "Head of Design",
    company: "Kinetic Studio",
    avatar: "ER",
    content: "Alex doesn't just implement designs; he elevates them. Every micro-interaction, hover state, and layout transition was executed with extreme care and craft.",
    rating: 5
  }
];
