// =========================================================================
// EDITORIAL PORTFOLIO CENTRAL DATA FILE
// Curated for high-craft editorial aesthetic matching reference design
// =========================================================================

export const personalData = {
  name: "Vignesh",
  brandName: "VIGNESH",
  role: "Senior Frontend & UI Engineer",
  headline: "Digital engineering for high-performing product teams",
  subheadline: "Crafting scalable web architectures, design systems, and fluid interactive interfaces for the next generation of builders.",
  availability: "Available for high-impact contracts & select full-time roles",
  location: "India • Remote Worldwide",
  
  // Contact & Socials
  email: "vignesh.dev@example.com",
  github: "https://github.com/vigneshmit",
  linkedin: "https://linkedin.com/in/vignesh-dev",
  twitter: "https://twitter.com/vignesh_ui",
  
  // Unsplash Editorial Images (Curated high-res imagery)
  images: {
    heroTeam: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop", // Modern collaborative tech team
    engineerPortrait: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop", // Focused portrait
    engineerAtWork: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop", // Developer with laptop
    architecturalCta: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000&auto=format&fit=crop", // Monochrome modern architectural landmark
    workspace: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1200&auto=format&fit=crop"
  }
};

// Hero Key Metrics Bar
export const heroStats = [
  { value: "99.8%", label: "Uptime & Reliability", sub: "Enterprise standard" },
  { value: "5+ Years", label: "Production Experience", sub: "Modern frontend" },
  { value: "35+", label: "Products Shipped", sub: "Across SaaS & Web3" },
  { value: "100k+", label: "Daily Active Users", sub: "Impacted globally" }
];

// Philosophy / Value Propositions ("Designed for the next generation of builders...")
export const philosophyPillars = [
  {
    id: "01",
    title: "Rigorous Frontend Architecture",
    description: "Component hierarchy, type safety, deterministic state flows, and modular structure that scales seamlessly without technical debt.",
    badge: "Architecture"
  },
  {
    id: "02",
    title: "Tactile Motion & 60 FPS Micro-Interactions",
    description: "Every layout transition, cursor magnet, and scroll sequence is engineered for silky smoothness with GSAP and hardware acceleration.",
    badge: "Craft"
  },
  {
    id: "03",
    title: "Design Systems & Token Engine",
    description: "Bridging the gap between Figma design tokens and production React components with strict accessibility and zero style drift.",
    badge: "Design Systems"
  },
  {
    id: "04",
    title: "Sub-Second Performance & Core Web Vitals",
    description: "Aggressive bundle optimization, intelligent asset preloading, and 98+ Lighthouse scores across real-world mobile and desktop devices.",
    badge: "Performance"
  }
];

// Tailored Competencies Breakdown (Left checklist, Right portrait)
export const competenciesData = {
  kicker: "Tailored Architecture",
  title: "Best-in-class engineering for high-growth tech products",
  subtitle: "Whether modernizing legacy frontends or building zero-to-one SaaS platforms, I bring senior execution and design sensibility to every sprint.",
  portraitImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop",
  points: [
    {
      title: "Scalable React & Next.js Core",
      detail: "Clean functional component patterns, custom reusable hooks, server-side streaming, and rock-solid state machines."
    },
    {
      title: "Interactive Web & Motion Physics",
      detail: "GSAP ScrollTrigger, Lenis smooth scrolling, canvas data visualizations, and gesture-driven mobile experiences."
    },
    {
      title: "Enterprise Component Libraries",
      detail: "Universal tokenized styling with SCSS and Tailwind, WCAG AAA accessibility compliance, and interactive Storybook documentation."
    },
    {
      title: "Performance Audits & Refactoring",
      detail: "Eliminating costly re-renders, profiling memory leaks, and boosting Core Web Vitals to the top 1% percentile."
    }
  ]
};

// Engagement Models & Service Bento Cards (Warm Sand cards)
export const engagementTiers = [
  {
    id: "tier-1",
    tag: "Core Engagement",
    title: "Full-Stack UI & Web Application",
    highlight: "SaaS & Consumer Web",
    description: "Complete frontend lifecycle from Figma translation to production deployment, state architecture, and API integration.",
    features: [
      "Modular React / Next.js architecture",
      "Interactive data charts & dashboard telemetry",
      "Mobile-first responsive fluid layouts",
      "60 FPS micro-animations & transitions",
      "Comprehensive test coverage & documentation"
    ],
    ctaText: "Inquire for Scope"
  },
  {
    id: "tier-2",
    tag: "Strategic Engagement",
    title: "Design Systems & Architecture Consulting",
    highlight: "Scale & Enterprise",
    description: "Standardizing your company's UI ecosystem with shared component primitives, theme engines, and team developer experience.",
    features: [
      "Custom multi-theme design token engine",
      "50+ accessible React component primitives",
      "Figma to code sync workflows",
      "Performance optimization & Lighthouse 98+ audit",
      "Bi-weekly architectural mentorship & code reviews"
    ],
    ctaText: "Discuss Architecture"
  }
];

// Project Showcase ("Meet the products you'll work with")
export const featuredProjects = [
  {
    id: "proj-1",
    title: "OmniFlow Cloud",
    category: "Workflow Automation SaaS",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    description: "A collaborative visual canvas for distributed engineering workflows with real-time node graph manipulation.",
    stats: "40% faster team pipelines",
    tags: ["React 19", "GSAP", "Canvas API", "SCSS"],
    liveUrl: "https://github.com/vigneshmit",
    client: "Nexus Labs",
    role: "Lead Frontend Architect"
  },
  {
    id: "proj-2",
    title: "Krypton Telemetry",
    category: "Institutional Fintech",
    image: "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?q=80&w=800&auto=format&fit=crop",
    description: "Ultra high-density financial terminal streaming 10,000+ live tick data updates with sub-millisecond chart renders.",
    stats: "Sub-5ms telemetry latency",
    tags: ["React", "WebSockets", "DataViz", "Zustand"],
    liveUrl: "https://github.com/vigneshmit",
    client: "Aura Capital",
    role: "Senior UI Engineer"
  },
  {
    id: "proj-3",
    title: "Aura Design System",
    category: "Enterprise Component Kit",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop",
    description: "Multi-brand theme engine with 70+ WCAG AAA compliant React primitives powering 6 production products.",
    stats: "70+ Reusable Primitives",
    tags: ["Design Tokens", "React", "TypeScript", "SCSS"],
    liveUrl: "https://github.com/vigneshmit",
    client: "PixelCraft",
    role: "Design System Lead"
  }
];

// Tech Stack Ecosystem Grid
export const techStackEcosystem = [
  { name: "React.js", category: "Core Framework", level: "Senior", iconName: "FaReact" },
  { name: "TypeScript", category: "Type Safety", level: "Advanced", iconName: "SiTypescript" },
  { name: "Next.js", category: "SSR & Fullstack", level: "Advanced", iconName: "SiNextdotjs" },
  { name: "GSAP & Motion", category: "Web Animation", level: "Specialist", iconName: "SiGreensock" },
  { name: "SCSS & Tailwind", category: "Styling Architecture", level: "Expert", iconName: "FaSass" },
  { name: "Figma to Code", category: "Design Handoff", level: "Mastery", iconName: "FaFigma" },
  { name: "Redux / Zustand", category: "State Management", level: "Expert", iconName: "SiRedux" },
  { name: "Vite Tooling", category: "Bundling & DX", level: "Expert", iconName: "SiVite" }
];

// Spotlight Case Studies (Interactive UI previews in Dark/Light modes)
export const caseStudiesSpotlight = [
  {
    id: "cs-1",
    title: "Engineered for institutional scale and real-time reliability",
    tagline: "Live telemetry dashboard with sub-second data streaming",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop",
    metricValue: "99.98%",
    metricLabel: "Uptime across 12M monthly transactions",
    description: "How we revamped the core execution interface to deliver instantaneous order placements, live candle charts, and custom keyboard shortcuts."
  },
  {
    id: "cs-2",
    title: "A bespoke design system powering 6 distributed engineering teams",
    tagline: "Atomic component primitives with automated tokens",
    image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=1000&auto=format&fit=crop",
    metricValue: "45%",
    metricLabel: "Reduction in sprint development cycles",
    description: "Building an enterprise design token architecture that bridged product design in Figma with zero-drift React components in production."
  }
];

// Testimonials (Quotes & Leadership reviews)
export const testimonialsData = [
  {
    id: 1,
    quote: "Vignesh brings a rare, exceptional blend of high-level architectural thinking and obsessive pixel perfection. The interactive interfaces he built elevated our product into an Apple-grade experience.",
    author: "Sarah Jenkins",
    role: "VP of Product, CloudScale HQ",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop",
    rating: 5
  },
  {
    id: 2,
    quote: "Working with Vignesh was effortless. He delivers clean, maintainable code with buttery 60fps animations that our users constantly praise. A true craftsman.",
    author: "David Chen",
    role: "Lead Frontend Architect, Apex Digital",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    rating: 5
  }
];

// FAQ & Disclosures Accordion
export const faqDisclosures = [
  {
    question: "What is your primary tech stack and engineering focus?",
    answer: "My primary specialization is React 18/19, TypeScript, Next.js, and modern SCSS/Tailwind styling architecture. I specialize in building scalable design systems, rich web applications, and high-performance interactive interfaces with GSAP motion physics."
  },
  {
    question: "How do you approach collaboration with existing teams?",
    answer: "I integrate directly into your sprint workflow via Git/GitHub, participate in design reviews, collaborate with product managers, and write self-documenting, modular components with clear Storybook/TypeScript definitions."
  },
  {
    question: "What is your typical project timeline and delivery structure?",
    answer: "Small to medium feature builds and landing platforms typically take 2-4 weeks. Enterprise component libraries and full-scale SaaS frontend builds range from 6 to 12 weeks with weekly demo milestones and staging environments."
  },
  {
    question: "Are your interfaces accessible and optimized for Core Web Vitals?",
    answer: "Yes, 100%. Every interface is built with semantic HTML5, WAI-ARIA standards (WCAG AAA compliant), responsive container queries, and undergoes rigorous Lighthouse audits to achieve 95+ scores across all metrics."
  }
];

// Footer Navigation & Social Links
export const footerLinks = {
  navigation: [
    { label: "Overview", href: "#hero" },
    { label: "Philosophy", href: "#philosophy" },
    { label: "Capabilities", href: "#competencies" },
    { label: "Engagement", href: "#engagement" },
    { label: "Work", href: "#projects" },
    { label: "FAQ", href: "#faq" }
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/vigneshmit" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Twitter / X", href: "https://twitter.com" },
    { label: "Email", href: "mailto:vignesh.dev@example.com" }
  ],
  disclaimer: "Designed and engineered with an obsessive focus on craft, performance, and accessibility. All rights reserved."
};
