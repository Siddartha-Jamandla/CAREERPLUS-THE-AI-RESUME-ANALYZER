import { GoogleGenAI, Type } from '@google/genai';

export interface PortfolioProjectIdeaItem {
  title: string;
  difficulty: string;
  estimatedHours: string;
  targetRoleValue: string;
  keySkillsDemonstrated: string[];
  techStack: string[];
  freeResourcesAndDocs: { name: string; url: string; platform: string }[];
  stepByStepRoadmap: string[];
  githubStarterTemplateUrl: string;
  resumeBulletPointsToInclude: string[];
}

/**
 * Detect the candidate primary technical domain based on target role, resume text, and detected skills.
 */
export function detectCandidateDomain(
  targetRole?: string,
  resumeText?: string,
  detectedSkills: string[] = []
): 'frontend' | 'mobile' | 'data_ai' | 'devops_cloud' | 'cybersecurity' | 'backend' | 'qa' | 'product' | 'fullstack' {
  const combined = `${targetRole || ''} ${resumeText || ''} ${detectedSkills.join(' ')}`.toLowerCase();

  if (
    combined.includes('ios') ||
    combined.includes('android') ||
    combined.includes('flutter') ||
    combined.includes('react native') ||
    combined.includes('swift') ||
    combined.includes('kotlin') ||
    combined.includes('mobile app')
  ) {
    return 'mobile';
  }

  if (
    combined.includes('data scien') ||
    combined.includes('machine learning') ||
    combined.includes('artificial intelligence') ||
    combined.includes('ai engineer') ||
    combined.includes('ml engineer') ||
    combined.includes('deep learning') ||
    combined.includes('nlp') ||
    combined.includes('computer vision') ||
    combined.includes('data analyst') ||
    combined.includes('data engineer') ||
    combined.includes('pandas') ||
    combined.includes('pytorch') ||
    combined.includes('tensorflow')
  ) {
    return 'data_ai';
  }

  if (
    combined.includes('devops') ||
    combined.includes('sre') ||
    combined.includes('site reliability') ||
    combined.includes('cloud engineer') ||
    combined.includes('infrastructure') ||
    combined.includes('kubernetes') ||
    combined.includes('terraform') ||
    combined.includes('platform engineer') ||
    combined.includes('aws cloud') ||
    combined.includes('azure')
  ) {
    return 'devops_cloud';
  }

  if (
    combined.includes('cyber') ||
    combined.includes('security') ||
    combined.includes('infosec') ||
    combined.includes('penetration test') ||
    combined.includes('soc analyst') ||
    combined.includes('vulnerability')
  ) {
    return 'cybersecurity';
  }

  if (
    combined.includes('front') ||
    combined.includes('ui/ux') ||
    combined.includes('ui engineer') ||
    combined.includes('web design') ||
    combined.includes('angular') ||
    combined.includes('vue') ||
    (combined.includes('react') && !combined.includes('backend') && !combined.includes('microservice'))
  ) {
    return 'frontend';
  }

  if (
    combined.includes('qa') ||
    combined.includes('quality assurance') ||
    combined.includes('sdet') ||
    combined.includes('automation test') ||
    combined.includes('selenium') ||
    combined.includes('cypress')
  ) {
    return 'qa';
  }

  if (
    combined.includes('product manager') ||
    combined.includes('program manager') ||
    combined.includes('scrum master') ||
    combined.includes('tech lead') ||
    combined.includes('engineering manager')
  ) {
    return 'product';
  }

  if (
    combined.includes('backend') ||
    combined.includes('back-end') ||
    combined.includes('systems engineer') ||
    combined.includes('golang') ||
    combined.includes('rust') ||
    combined.includes('java') ||
    combined.includes('spring boot') ||
    combined.includes('c++') ||
    combined.includes('database administrator')
  ) {
    return 'backend';
  }

  return 'fullstack';
}

/**
 * Generate 10 domain-specific portfolio projects tailored specifically to the user's domain and target role.
 */
export function generateDomainTailoredProjectIdeas(
  targetRole: string = 'Software Professional',
  detectedSkills: string[] = [],
  missingSkills: string[] = []
): PortfolioProjectIdeaItem[] {
  const domain = detectCandidateDomain(targetRole, '', detectedSkills);
  const primaryRole = targetRole || 'Software Engineer';

  const skill1 = detectedSkills[0] || 'Modern Architecture';
  const skill2 = detectedSkills[1] || 'State Management';
  const gapSkill = missingSkills[0] || 'Production Performance Optimization';

  if (domain === 'frontend') {
    return [
      {
        title: `Enterprise Component Design System & Accessible UI Library`,
        difficulty: 'Intermediate',
        estimatedHours: '18-25 Hours',
        targetRoleValue: `Demonstrates mastery of scalable UI architecture, WCAG 2.1 AA accessibility compliance, and design tokens crucial for senior frontend roles.`,
        keySkillsDemonstrated: ['Component Architecture', 'TypeScript', 'Storybook', 'WCAG 2.1 AA Accessibility', 'Automated Visual Regression Testing'],
        techStack: ['React / Next.js', 'TypeScript', 'Storybook', 'Tailwind CSS', 'Radix UI', 'Jest & Testing Library'],
        freeResourcesAndDocs: [
          { name: 'Storybook Official Component Docs', url: 'https://storybook.js.org/docs', platform: 'Official Storybook' },
          { name: 'W3C Web Accessibility Guidelines', url: 'https://www.w3.org/WAI/standards-guidelines/wcag/', platform: 'W3C WAI' },
          { name: 'Radix UI Accessible Primitives', url: 'https://www.radix-ui.com/primitives/docs/overview/introduction', platform: 'Radix Docs' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Configure Vite + TypeScript monorepo with automated Storybook component documentation and token hierarchy.',
          'Phase 2: Build accessible headless components (modal, combobox, datatable, tooltip) with full keyboard navigation & ARIA attributes.',
          'Phase 3: Integrate Tailwind CSS design token variants using class-variance-authority (CVA) and dark mode switching.',
          'Phase 4: Publish npm package bundle with automated Playwright visual regression tests in GitHub Actions.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/design-system-starter',
        resumeBulletPointsToInclude: [
          `Engineered enterprise design system library with 25+ reusable components adhering to WCAG AA compliance, reducing UI engineering cycle times by 35%.`,
          `Configured automated Storybook documentation and Playwright visual testing pipeline, eliminating 98% of cross-browser UI regressions.`
        ]
      },
      {
        title: `High-Performance Real-Time Financial & Analytics Dashboard`,
        difficulty: 'Advanced',
        estimatedHours: '25-35 Hours',
        targetRoleValue: `Showcases real-time data streaming handling, virtualized rendering for 100k+ rows, and state synchronization for high-scale frontend apps.`,
        keySkillsDemonstrated: ['Real-Time WebSockets', 'Virtual DOM Optimization', 'Canvas / WebGL Charts', 'State Synchronization', 'Performance Profiling'],
        techStack: ['Next.js (App Router)', 'TypeScript', 'TanStack Virtual', 'ECharts / D3.js', 'Socket.io', 'Zustand'],
        freeResourcesAndDocs: [
          { name: 'TanStack Virtual Performance Guide', url: 'https://tanstack.com/virtual/latest', platform: 'TanStack Docs' },
          { name: 'Apache ECharts Official Tutorials', url: 'https://echarts.apache.org/en/tutorial.html', platform: 'Apache Foundation' },
          { name: 'Web.dev Core Web Vitals Optimization', url: 'https://web.dev/explore/metrics', platform: 'Google Web.dev' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Setup Next.js App Router with server-side rendering and streaming hydration boundaries for high initial load score.',
          'Phase 2: Integrate WebSocket feed streaming 500+ tick updates/second into normalized Zustand client store.',
          'Phase 3: Implement virtual scrolling with TanStack Virtual to smoothly render 50,000 live data points at 60 FPS without memory leaks.',
          'Phase 4: Conduct Chrome DevTools performance profiling, minimizing reflows and keeping Total Blocking Time (TBT) below 50ms.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/react-dashboard-template',
        resumeBulletPointsToInclude: [
          `Developed high-throughput analytics dashboard rendering 50,000+ streaming data rows at 60 FPS utilizing TanStack Virtual and Web Workers.`,
          `Optimized Web Vitals across complex interactive chart views, decreasing LCP by 40% and maintaining sub-50ms interaction response times.`
        ]
      },
      {
        title: `Multi-Tenant Headless E-Commerce Experience with Edge Caching`,
        difficulty: 'Advanced',
        estimatedHours: '20-30 Hours',
        targetRoleValue: `Demonstrates full-lifecycle production frontend architecture, incremental static regeneration (ISR), and internationalization.`,
        keySkillsDemonstrated: ['Next.js SSR & ISR', 'Edge Middleware', 'Stripe Integration', 'Cart State Management', 'SEO & OpenGraph Dynamic Cards'],
        techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Stripe API', 'Zustand', 'Vercel Edge Middleware'],
        freeResourcesAndDocs: [
          { name: 'Next.js App Router Documentation', url: 'https://nextjs.org/docs', platform: 'Next.js Docs' },
          { name: 'Stripe Checkout Developer Guide', url: 'https://stripe.com/docs/payments/checkout', platform: 'Stripe' },
          { name: 'Tailwind CSS Best Practices', url: 'https://tailwindcss.com/docs', platform: 'Tailwind' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Construct headless product catalog using Next.js ISR for instantaneous page loads with sub-100ms TTFB.',
          'Phase 2: Implement persistent cart state with optimistic UI updates and local-storage synchronization.',
          'Phase 3: Integrate secure server-side Stripe Checkout session generation and webhook payment confirmation.',
          'Phase 4: Add Edge Middleware geolocation routing and dynamic OpenGraph image generation via Satori.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/ecommerce-template',
        resumeBulletPointsToInclude: [
          `Architected headless e-commerce frontend utilizing Next.js ISR, delivering sub-150ms TTFB and perfect 100/100 Lighthouse Performance rating.`,
          `Integrated Stripe webhook lifecycle and optimistic cart updates, improving checkout conversion and reducing drop-offs by 22%.`
        ]
      },
      {
        title: `Real-Time Collaborative Markdown & Diagramming Studio`,
        difficulty: 'Advanced',
        estimatedHours: '25-35 Hours',
        targetRoleValue: `Proves capability with modern distributed frontend state, Conflict-Free Replicated Data Types (CRDTs), and multi-user sync.`,
        keySkillsDemonstrated: ['CRDTs (Yjs)', 'WebSockets', 'Rich Text Editor Architecture', 'Mermaid.js Rendering', 'Offline-First Sync'],
        techStack: ['React', 'TypeScript', 'Yjs', 'TipTap / ProseMirror', 'WebSockets', 'IndexedDB'],
        freeResourcesAndDocs: [
          { name: 'Yjs CRDT Official Guide', url: 'https://docs.yjs.dev/', platform: 'Yjs' },
          { name: 'TipTap Headless Editor Docs', url: 'https://tiptap.dev/docs/editor/introduction', platform: 'TipTap' },
          { name: 'IndexedDB API Guide (MDN)', url: 'https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API', platform: 'MDN Web Docs' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Build TipTap rich text markdown editor with dynamic markdown parser and syntax highlighting.',
          'Phase 2: Integrate Yjs CRDT provider with WebSocket backend for real-time multiplayer cursor tracking and simultaneous editing.',
          'Phase 3: Implement local persistence with IndexedDB provider to enable full offline editing with conflict-free auto-sync.',
          'Phase 4: Add live Mermaid.js diagram and flowchart rendering with instantaneous SVG export capabilities.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/collaborative-editor',
        resumeBulletPointsToInclude: [
          `Constructed real-time multiplayer documentation editor using Yjs CRDTs and WebSockets supporting 20+ concurrent active editors with zero collisions.`,
          `Implemented IndexedDB offline-first synchronization engine, enabling seamless editing without network connection and automatic background replay.`
        ]
      },
      {
        title: `Interactive WebGL 3D Data Visualizer & Spatial Product Showcase`,
        difficulty: 'Intermediate',
        estimatedHours: '20-28 Hours',
        targetRoleValue: `Demonstrates cutting-edge Three.js/React Three Fiber 3D graphical engineering, shader pipelines, and interactive camera controls.`,
        keySkillsDemonstrated: ['Three.js', 'React Three Fiber (R3F)', 'GLSL Custom Shaders', '3D Asset Optimization', 'Interactive Raycasting'],
        techStack: ['React Three Fiber', 'Drei', 'Three.js', 'TypeScript', 'Tailwind CSS', 'Vite'],
        freeResourcesAndDocs: [
          { name: 'React Three Fiber Documentation', url: 'https://docs.pmnd.rs/react-three-fiber/getting-started/introduction', platform: 'Pmndrs' },
          { name: 'Three.js Official Manual', url: 'https://threejs.org/manual/', platform: 'Three.js' },
          { name: 'The Book of Shaders', url: 'https://thebookofshaders.com/', platform: 'Book of Shaders' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Setup React Three Fiber canvas with orbit controls, realistic PBR ambient lighting, and shadow cascades.',
          'Phase 2: Load compressed glTF/GLB models using Draco decompression for minimal bandwidth consumption.',
          'Phase 3: Implement custom interactive raycasting hotspots with dynamic camera pan transitions to product feature points.',
          'Phase 4: Build custom GLSL ripple water/wave surface shader with dynamic frame-rate throttler for mobile devices.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/threejs-starter',
        resumeBulletPointsToInclude: [
          `Built interactive 3D spatial web showcase with Three.js/R3F using Draco compression, reducing 3D model asset payloads by 75%.`,
          `Programmed custom GLSL shaders and smooth camera raycasting, delivering responsive 60 FPS interactive experience across desktop and mobile.`
        ]
      },
      {
        title: `Progressive Web App (PWA) Offline Note-Taking & Task Engine`,
        difficulty: 'Intermediate',
        estimatedHours: '15-22 Hours',
        targetRoleValue: `Highlights deep knowledge of service workers, caching strategies, background synchronization, and native device capabilities.`,
        keySkillsDemonstrated: ['Service Workers', 'PWA Manifest', 'IndexedDB', 'Cache API', 'Background Sync'],
        techStack: ['Vite', 'React', 'Workbox', 'TypeScript', 'IndexedDB (idb)', 'Tailwind CSS'],
        freeResourcesAndDocs: [
          { name: 'Google Workbox PWA Guides', url: 'https://developer.chrome.com/docs/workbox/', platform: 'Chrome for Developers' },
          { name: 'MDN Progressive Web Apps Documentation', url: 'https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps', platform: 'MDN Web Docs' },
          { name: 'web.dev PWA Best Practices', url: 'https://web.dev/explore/progressive-web-apps', platform: 'Google Web.dev' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Configure web app manifest, app icons, theme colors, and install prompts.',
          'Phase 2: Implement Workbox service worker caching strategies (CacheFirst for static assets, NetworkFirst for API data).',
          'Phase 3: Setup local client database with idb library to support offline creation, filtering, and tag searching.',
          'Phase 4: Implement Background Sync API to automatically flush pending server updates when internet connectivity returns.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/pwa-template',
        resumeBulletPointsToInclude: [
          `Developed 100% offline-capable Progressive Web App using Workbox and IndexedDB with 100% Lighthouse PWA compliance score.`,
          `Configured automated background synchronization queues, ensuring zero data loss during network disruptions and intermittent connections.`
        ]
      },
      {
        title: `Developer Documentation Platform with Search Grounding & Code Playground`,
        difficulty: 'Intermediate',
        estimatedHours: '16-24 Hours',
        targetRoleValue: `Demonstrates static-site generation, client-side full-text search indexing, and embedded code editor integration.`,
        keySkillsDemonstrated: ['Static Generation', 'Full-Text Search (FlexSearch)', 'Monaco Editor Integration', 'AST Markdown Parsing', 'Dark Mode Theming'],
        techStack: ['Next.js / Astro', 'TypeScript', 'FlexSearch', 'Monaco Editor', 'Tailwind CSS', 'MDX'],
        freeResourcesAndDocs: [
          { name: 'MDX Documentation & Plugins', url: 'https://mdxjs.com/docs/', platform: 'MDX Official' },
          { name: 'FlexSearch Full-Text Search Guide', url: 'https://github.com/nextapps-de/flexsearch', platform: 'FlexSearch' },
          { name: 'Monaco Editor Developer Reference', url: 'https://microsoft.github.io/monaco-editor/', platform: 'Microsoft Monaco' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Construct MDX documentation pipeline with auto-generated table of contents and heading anchor links.',
          'Phase 2: Build client-side full-text search index using FlexSearch with sub-5ms fuzzy search autocomplete overlay.',
          'Phase 3: Embed interactive Monaco code runner with live preview sandbox and one-click code copy button.',
          'Phase 4: Optimize bundle size with dynamic imports, reducing initial JavaScript chunk size by 45%.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/docs-template',
        resumeBulletPointsToInclude: [
          `Created developer documentation hub featuring sub-5ms client-side search indexing across 500+ documentation pages using FlexSearch.`,
          `Integrated embedded Monaco editor live sandbox, allowing developers to execute sample API calls directly within documentation.`
        ]
      },
      {
        title: `Comprehensive Frontend Performance Profiler & Core Web Vitals Monitor`,
        difficulty: 'Advanced',
        estimatedHours: '20-30 Hours',
        targetRoleValue: `Demonstrates advanced performance engineering, PerformanceObserver browser APIs, and telemetry reporting vital for Senior Frontend positions.`,
        keySkillsDemonstrated: ['PerformanceObserver API', 'Core Web Vitals (LCP, INP, CLS)', 'Long Task Attribution', 'Memory Profiling', 'Telemetry Dashboard'],
        techStack: ['TypeScript', 'React', 'web-vitals library', 'Chart.js', 'Tailwind CSS', 'IndexedDB'],
        freeResourcesAndDocs: [
          { name: 'Web-vitals JavaScript Library', url: 'https://github.com/GoogleChrome/web-vitals', platform: 'Chrome Dev' },
          { name: 'Interaction to Next Paint (INP) Deep Dive', url: 'https://web.dev/articles/inp', platform: 'Google Web.dev' },
          { name: 'MDN PerformanceObserver API Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/API/PerformanceObserver', platform: 'MDN Web Docs' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Hook into PerformanceObserver APIs to capture real-time LCP, INP, CLS, and Long Tasks (>50ms).',
          'Phase 2: Implement element attribution tracking to pinpoint the exact DOM nodes causing layout shifts or render delays.',
          'Phase 3: Build local telemetry visualizer showing flame graphs and time-to-interactive waterfall timelines.',
          'Phase 4: Package monitor as a zero-dependency npm micro-library with negligible (<2KB gzipped) runtime overhead.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/web-vitals',
        resumeBulletPointsToInclude: [
          `Engineered client-side Web Vitals telemetry tool capturing INP, LCP, and CLS metrics with sub-2KB gzipped library bundle footprint.`,
          `Identified and eliminated main-thread blocking tasks (>50ms) using web workers, decreasing Interaction to Next Paint (INP) by 48%.`
        ]
      },
      {
        title: `Dynamic Form Builder & Schema-Driven Validation Engine`,
        difficulty: 'Intermediate',
        estimatedHours: '16-22 Hours',
        targetRoleValue: `Shows mastery of complex React form state management, recursive tree rendering, and runtime schema validation with Zod.`,
        keySkillsDemonstrated: ['React Hook Form', 'Zod Runtime Validation', 'Drag-and-Drop (dnd-kit)', 'Recursive Component Rendering', 'Dynamic JSON Schemas'],
        techStack: ['React', 'TypeScript', 'React Hook Form', 'Zod', '@dnd-kit/core', 'Tailwind CSS'],
        freeResourcesAndDocs: [
          { name: 'React Hook Form Official Docs', url: 'https://react-hook-form.com/get-started', platform: 'RHF' },
          { name: 'Zod TypeScript Schema Validation', url: 'https://zod.dev/', platform: 'Zod' },
          { name: 'dnd-kit Drag and Drop Toolkit', url: 'https://dndkit.com/', platform: 'dnd-kit' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Design JSON form schema definition standard supporting text, select, file upload, nested field arrays, and conditional rules.',
          'Phase 2: Build drag-and-drop canvas using dnd-kit for visual form layout assembly and reordering.',
          'Phase 3: Integrate React Hook Form with dynamic Zod resolver for instant per-field validation and error messaging.',
          'Phase 4: Implement JSON import/export and live test submission preview with mock backend responses.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/form-builder',
        resumeBulletPointsToInclude: [
          `Architected drag-and-drop visual form builder generating dynamic Zod validation schemas and handling 100+ conditional fields without lag.`,
          `Implemented React Hook Form integration that cut unnecessary component re-renders by 70% across deeply nested dynamic form arrays.`
        ]
      },
      {
        title: `Micro-Frontend Shell & Module Federation Enterprise Portal`,
        difficulty: 'Advanced',
        estimatedHours: '25-35 Hours',
        targetRoleValue: `Showcases enterprise-grade frontend architecture, Webpack/Vite Module Federation, and shared state across independent deployable apps.`,
        keySkillsDemonstrated: ['Module Federation', 'Micro-Frontends', 'Cross-App State Sharing', 'Independent Deployment', 'Shared Design Tokens'],
        techStack: ['Vite / Webpack 5', 'Module Federation', 'TypeScript', 'React', 'Tailwind CSS', 'Custom Events'],
        freeResourcesAndDocs: [
          { name: 'Module Federation Official Concepts', url: 'https://module-federation.io/', platform: 'Module Federation Docs' },
          { name: 'Martin Fowler Micro Frontends Architecture', url: 'https://martinfowler.com/articles/micro-frontends.html', platform: 'Martin Fowler' },
          { name: 'Vite Plugin Federation Guide', url: 'https://github.com/originjs/vite-plugin-federation', platform: 'GitHub' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Setup container shell application and two independently hosted micro-apps (Auth and Analytics widgets).',
          'Phase 2: Configure Module Federation remotes and shared singleton dependencies (React, Zustand, Tailwind).',
          'Phase 3: Implement cross-micro-frontend event bus with TypeScript type-safe event broadcasting and auth token sharing.',
          'Phase 4: Implement resilient fallback boundaries ensuring host shell remains functional if a remote micro-app fails to load.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/microfrontends',
        resumeBulletPointsToInclude: [
          `Architected enterprise micro-frontend platform leveraging Module Federation, enabling 3 independent engineering squads to deploy without lockstep releases.`,
          `Implemented resilient remote component boundaries and shared singleton state bus, eliminating duplicate dependency loading and saving 350KB payload.`
        ]
      }
    ];
  }

  if (domain === 'mobile') {
    return [
      {
        title: `Offline-First Personal Finance & Expense Tracker with SQLite & Biometrics`,
        difficulty: 'Intermediate',
        estimatedHours: '20-30 Hours',
        targetRoleValue: `Demonstrates native database persistence, biometric security authentication, and offline synchronization needed for mobile apps.`,
        keySkillsDemonstrated: ['Local Database (SQLite)', 'Biometric Authentication', 'State Management', 'Interactive Charts', 'Secure Storage'],
        techStack: ['React Native / Flutter', 'SQLite / Drift', 'Biometrics API', 'Victory Native / FL Chart', 'TypeScript / Dart'],
        freeResourcesAndDocs: [
          { name: 'React Native Local Storage & SQLite', url: 'https://reactnative.dev/docs/security', platform: 'React Native Docs' },
          { name: 'Flutter Drift Database Architecture', url: 'https://drift.simonbinder.eu/', platform: 'Drift Docs' },
          { name: 'OWASP Mobile Security Testing Guide', url: 'https://mas.owasp.org/', platform: 'OWASP MAS' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Design normalized SQLite database schema with encrypted SQLCipher storage for financial records.',
          'Phase 2: Implement FaceID / Fingerprint biometric authentication gating access to sensitive transactions.',
          'Phase 3: Build reactive expense categorizer with live spending charts and monthly budget forecasts.',
          'Phase 4: Setup automated CSV export and background encrypted cloud backup routine.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/react-native-template',
        resumeBulletPointsToInclude: [
          `Built offline-first mobile financial ledger app using encrypted SQLite and FaceID authentication, supporting sub-20ms transaction logging.`,
          `Integrated responsive chart analytics and local background backup scheduler, maintaining 60 FPS across both iOS and Android platforms.`
        ]
      },
      {
        title: `Real-Time Geolocation Delivery & Fleet Tracking App with WebSockets`,
        difficulty: 'Advanced',
        estimatedHours: '25-35 Hours',
        targetRoleValue: `Shows proficiency with device GPS hardware, background location tracking permissions, map rendering, and battery-efficient location polling.`,
        keySkillsDemonstrated: ['Background Geolocation', 'Mapbox / Google Maps SDK', 'WebSocket Stream', 'Battery Optimization', 'Push Notifications'],
        techStack: ['Flutter / React Native', 'Mapbox SDK', 'Socket.io', 'FCM Push Notifications', 'Node.js / Express'],
        freeResourcesAndDocs: [
          { name: 'Mapbox Mobile SDK Developer Guides', url: 'https://docs.mapbox.com/', platform: 'Mapbox Docs' },
          { name: 'Firebase Cloud Messaging (FCM) Docs', url: 'https://firebase.google.com/docs/cloud-messaging', platform: 'Firebase' },
          { name: 'Android Background Location Best Practices', url: 'https://developer.android.com/about/versions/11/privacy/location', platform: 'Android Developers' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Setup Mapbox mobile SDK with customized map styles, polyline routing, and marker animations.',
          'Phase 2: Implement battery-friendly background location telemetry that adjusts GPS sampling frequency based on device accelerometer.',
          'Phase 3: Connect live WebSocket stream showing real-time courier movement with smooth interpolation.',
          'Phase 4: Implement FCM push notifications triggered by geofence boundary entry and delivery arrivals.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/geolocation-app',
        resumeBulletPointsToInclude: [
          `Engineered real-time delivery tracking app using Mapbox and WebSockets with battery-adaptive GPS tracking, reducing battery drain by 42%.`,
          `Configured geofencing engine and FCM automated push notifications triggering within 1 second of delivery threshold arrival.`
        ]
      },
      {
        title: `High-Performance Audio Streaming & Podcast Player with Background Audio`,
        difficulty: 'Intermediate',
        estimatedHours: '18-26 Hours',
        targetRoleValue: `Highlights native media services integration, lockscreen lock audio controls, and audio stream caching.`,
        keySkillsDemonstrated: ['Background Audio Service', 'Lockscreen Media Controls', 'Audio Streaming & Caching', 'State Management', 'RSS Feed Parser'],
        techStack: ['React Native Track Player / just_audio', 'TypeScript / Dart', 'SQLite', 'Zustand / Riverpod'],
        freeResourcesAndDocs: [
          { name: 'React Native Track Player Guide', url: 'https://rntp.dev/docs/', platform: 'RNTP Docs' },
          { name: 'Apple Human Interface Guidelines: Audio', url: 'https://developer.apple.com/design/human-interface-guidelines/audio', platform: 'Apple' },
          { name: 'Flutter just_audio Library', url: 'https://pub.dev/packages/just_audio', platform: 'Flutter Pub' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Configure background audio service lifecycle handling OS playback interruptions and phone calls.',
          'Phase 2: Connect native iOS Control Center and Android Media Notification controls for playback scrubbing.',
          'Phase 3: Implement chunked audio caching to permit instant offline playback of downloaded episodes.',
          'Phase 4: Build audio waveform visualizer and custom playback speed controller (0.5x - 2.5x).'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/audio-player-app',
        resumeBulletPointsToInclude: [
          `Built production-ready podcast player handling background audio streams, lockscreen controls, and offline episode caching.`,
          `Optimized memory allocation during long audio playback sessions, preventing background process terminations by the mobile OS.`
        ]
      },
      {
        title: `Mobile E-Commerce Marketplace with Apple Pay, Google Pay & Camera Scanner`,
        difficulty: 'Advanced',
        estimatedHours: '24-34 Hours',
        targetRoleValue: `Demonstrates mobile payment native integration, device camera barcode scanning, and multi-step checkout optimization.`,
        keySkillsDemonstrated: ['Apple Pay & Google Pay', 'Stripe Mobile SDK', 'Camera Barcode Scanning', 'Deep Linking', 'Optimistic UI'],
        techStack: ['React Native / Flutter', 'Stripe Mobile SDK', 'CameraX / VisionCamera', 'TypeScript', 'Redux Toolkit / Bloc'],
        freeResourcesAndDocs: [
          { name: 'Stripe React Native SDK Integration', url: 'https://stripe.com/docs/payments/accept-a-payment?platform=react-native', platform: 'Stripe Docs' },
          { name: 'React Native Vision Camera Guide', url: 'https://react-native-vision-camera.com/', platform: 'VisionCamera' },
          { name: 'Universal Links & Deep Linking Guide', url: 'https://reactnative.dev/docs/linking', platform: 'React Native Docs' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Implement native Stripe PaymentSheet supporting Apple Pay, Google Pay, and saved credit cards.',
          'Phase 2: Integrate high-speed camera barcode/QR scanner using hardware-accelerated computer vision frame processors.',
          'Phase 3: Setup Universal Links and deep linking for shared product links with seamless app handoff.',
          'Phase 4: Implement optimistic offline cart syncing with automatic server reconciliation.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/mobile-ecommerce',
        resumeBulletPointsToInclude: [
          `Integrated native Apple Pay and Google Pay flows via Stripe SDK, reducing mobile checkout completion steps from 5 to 1 tap.`,
          `Implemented VisionCamera real-time barcode scanning module recognizing barcodes in <150ms with 99.4% detection accuracy.`
        ]
      },
      {
        title: `Cross-Platform Social Feed with Infinite Scroll & Image Compression Pipeline`,
        difficulty: 'Intermediate',
        estimatedHours: '16-24 Hours',
        targetRoleValue: `Demonstrates smooth 60 FPS list scrolling on mobile devices, image caching, and client-side media compression before upload.`,
        keySkillsDemonstrated: ['FlashList / ListView Optimization', 'Image Compression & Caching', 'Infinite Scrolling', 'Optimistic Likes', 'Skeleton Loaders'],
        techStack: ['React Native (Shopify FlashList)', 'FastImage / CachedNetworkImage', 'TypeScript', 'Tailwind / NativeWind'],
        freeResourcesAndDocs: [
          { name: 'Shopify FlashList Performance Guide', url: 'https://shopify.github.io/flash-list/', platform: 'Shopify Engineering' },
          { name: 'React Native Image Optimization', url: 'https://reactnative.dev/docs/images', platform: 'React Native Docs' },
          { name: 'Mobile App UX Performance Benchmarks', url: 'https://material.io/design', platform: 'Material Design' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Replace default ScrollView/FlatList with Shopify FlashList for recycling views with zero memory overhead.',
          'Phase 2: Implement client-side image downscaling and WebP compression before uploading to cloud storage.',
          'Phase 3: Add optimistic reaction updates, double-tap heart animations, and offline comment drafting.',
          'Phase 4: Profile GPU rendering using Xcode Instruments and Android Studio GPU Profiler ensuring rock-solid 60 FPS.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/social-feed-app',
        resumeBulletPointsToInclude: [
          `Engineered high-performance social feed utilizing Shopify FlashList, maintaining constant 60 FPS scroll performance over 10,000+ items.`,
          `Implemented client-side WebP image compression reducing upload payload size by 68% and boosting upload success rates on cellular networks.`
        ]
      },
      {
        title: `Health & Fitness Activity Tracker with Apple HealthKit & Google Health Connect`,
        difficulty: 'Advanced',
        estimatedHours: '22-30 Hours',
        targetRoleValue: `Highlights native OS health sensor integration, privacy permission management, and interactive metrics visualization.`,
        keySkillsDemonstrated: ['Apple HealthKit API', 'Google Health Connect', 'Sensor Integration', 'Privacy & Permissions', 'Data Analytics'],
        techStack: ['Flutter / React Native', 'HealthKit / Health Connect SDK', 'FL Chart', 'SQLite', 'TypeScript / Dart'],
        freeResourcesAndDocs: [
          { name: 'Apple HealthKit Developer Documentation', url: 'https://developer.apple.com/healthkit/', platform: 'Apple Developer' },
          { name: 'Android Health Connect Guides', url: 'https://developer.android.com/health-and-fitness/guides/health-connect', platform: 'Android Developers' },
          { name: 'Mobile Data Privacy Standards', url: 'https://developer.apple.com/app-store/user-privacy-and-data-use/', platform: 'Apple' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Configure OS health permissions and background entitlement capabilities for step and heart-rate tracking.',
          'Phase 2: Query historical workout steps and active energy calories using HealthKit and Health Connect APIs.',
          'Phase 3: Render weekly activity progress rings and statistical bar charts showing daily target completions.',
          'Phase 4: Implement local push notifications celebrating personal workout records and step milestones.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/fitness-app',
        resumeBulletPointsToInclude: [
          `Integrated Apple HealthKit and Android Health Connect to aggregate daily activity, steps, and heart-rate telemetry into unified dashboards.`,
          `Engineered battery-efficient background step query worker compliant with strict iOS and Android background execution policies.`
        ]
      },
      {
        title: `AI Copilot Chat Assistant with Streaming Responses & Voice Input`,
        difficulty: 'Intermediate',
        estimatedHours: '16-24 Hours',
        targetRoleValue: `Shows capability integrating modern LLMs on mobile with SSE token streaming, audio transcription, and smooth keyboard avoidance.`,
        keySkillsDemonstrated: ['Server-Sent Events (SSE)', 'Speech-to-Text Voice Input', 'Keyboard Handling', 'Markdown Mobile Rendering', 'Local Chat History'],
        techStack: ['React Native / Flutter', 'OpenAI / Gemini API', 'Whisper API / Native Speech', 'SQLite', 'TypeScript'],
        freeResourcesAndDocs: [
          { name: 'React Native KeyboardAvoidingView Guide', url: 'https://reactnative.dev/docs/keyboardavoidingview', platform: 'React Native' },
          { name: 'Server-Sent Events on Mobile', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events', platform: 'MDN' },
          { name: 'Gemini Mobile API Reference', url: 'https://ai.google.dev/docs', platform: 'Google AI' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Setup conversational chat interface with smooth auto-scroll to bottom and keyboard avoidance.',
          'Phase 2: Connect streaming API using Server-Sent Events to render generated tokens in real-time.',
          'Phase 3: Integrate microphone voice recording with Whisper speech-to-text API for hands-free prompt input.',
          'Phase 4: Persist chat threads in SQLite with search across past conversation messages.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/ai-chat-app',
        resumeBulletPointsToInclude: [
          `Built mobile AI conversational assistant rendering real-time streaming LLM tokens with 0 latency perception and voice transcription.`,
          `Designed custom auto-scrolling message list with keyboard avoidance logic preventing UI stutter on iOS and Android devices.`
        ]
      },
      {
        title: `Automated Mobile CI/CD Pipeline & Fastlane Build Automation`,
        difficulty: 'Advanced',
        estimatedHours: '18-26 Hours',
        targetRoleValue: `Demonstrates mobile DevOps maturity, code signing, TestFlight deployment, and Play Store automated releases.`,
        keySkillsDemonstrated: ['Fastlane', 'GitHub Actions', 'iOS Provisioning Profiles', 'Android Keystore Signing', 'Automated Test Runners'],
        techStack: ['Fastlane', 'GitHub Actions', 'Ruby', 'Jest / Detox', 'App Store Connect API'],
        freeResourcesAndDocs: [
          { name: 'Fastlane Official Documentation', url: 'https://docs.fastlane.tools/', platform: 'Fastlane' },
          { name: 'GitHub Actions for Mobile Development', url: 'https://github.com/actions', platform: 'GitHub' },
          { name: 'Google Play Developer API Releases', url: 'https://developers.google.com/android-publisher', platform: 'Google Developers' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Setup Fastlane Match for encrypted iOS certificates and provisioning profile sharing via private Git repository.',
          'Phase 2: Configure Android keystore signing and Gradle release bundle generation (.aab).',
          'Phase 3: Build GitHub Actions workflow to run unit tests and Detox end-to-end tests on pull requests.',
          'Phase 4: Automate automatic release deployments to TestFlight internal groups and Google Play Internal Testing tracks.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/fastlane',
        resumeBulletPointsToInclude: [
          `Architected complete mobile CI/CD release pipeline using Fastlane and GitHub Actions, slashing release deployment time from 2 hours to 10 minutes.`,
          `Automated iOS Match provisioning and Android release keystore signing, eliminating code signing errors across developer workstations.`
        ]
      },
      {
        title: `Bluetooth Low Energy (BLE) IoT Device Companion App`,
        difficulty: 'Advanced',
        estimatedHours: '24-34 Hours',
        targetRoleValue: `Demonstrates specialized hardware integration, GATT service discovery, and binary packet parsing.`,
        keySkillsDemonstrated: ['Bluetooth Low Energy (BLE)', 'GATT Services & Characteristics', 'Binary Protocol Parsing', 'Connection State Machine', 'Background Reconnect'],
        techStack: ['React Native Ble Manager / flutter_blue_plus', 'TypeScript / Dart', 'RxJS', 'Tailwind CSS'],
        freeResourcesAndDocs: [
          { name: 'Bluetooth SIG Core Specification Guides', url: 'https://www.bluetooth.com/specifications/specs/', platform: 'Bluetooth SIG' },
          { name: 'React Native BLE Manager GitHub', url: 'https://github.com/innoveit/react-native-ble-manager', platform: 'GitHub' },
          { name: 'Android BLE Connection Best Practices', url: 'https://developer.android.com/guide/topics/connectivity/bluetooth/ble-overview', platform: 'Android Developers' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Request runtime Bluetooth scan and connect permissions across iOS and Android 12+.',
          'Phase 2: Implement BLE scanning with RSSI signal filtering and auto-connect to paired peripheral devices.',
          'Phase 3: Subscribe to GATT notifications and decode incoming binary byte arrays into telemetry variables.',
          'Phase 4: Build state machine with exponential backoff reconnect logic for unexpected Bluetooth disconnections.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/ble-app',
        resumeBulletPointsToInclude: [
          `Constructed Bluetooth Low Energy companion app communicating with peripheral hardware at 50Hz via custom GATT characteristic notifications.`,
          `Engineered resilient state machine handling packet parsing and automatic background reconnection during RF signal interruptions.`
        ]
      },
      {
        title: `Cross-Platform Design System & Micro-Interaction Component Kit`,
        difficulty: 'Intermediate',
        estimatedHours: '16-22 Hours',
        targetRoleValue: `Demonstrates polish, reusability, smooth 60 FPS gesture-driven animations, and design token consistency across platforms.`,
        keySkillsDemonstrated: ['React Native Reanimated', 'Gesture Handler', 'Design Tokens', 'Dark Mode Theming', 'Component Publishing'],
        techStack: ['React Native Reanimated 3', 'Gesture Handler', 'TypeScript', 'Storybook Mobile', 'Tailwind / NativeWind'],
        freeResourcesAndDocs: [
          { name: 'React Native Reanimated Documentation', url: 'https://docs.swmansion.com/react-native-reanimated/', platform: 'Software Mansion' },
          { name: 'React Native Gesture Handler Guide', url: 'https://docs.swmansion.com/react-native-gesture-handler/', platform: 'Software Mansion' },
          { name: 'Mobile Interaction Design Guidelines', url: 'https://material.io/design/interaction', platform: 'Material Design' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Build gesture-driven bottom sheet modal with smooth spring physics and dismiss gestures.',
          'Phase 2: Implement swipeable list cards with haptic feedback vibrations and customizable background actions.',
          'Phase 3: Setup dynamic theme provider supporting system dark mode and custom accessibility contrast modes.',
          'Phase 4: Document all components in on-device Storybook with interactive props inspector.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/react-native-ui',
        resumeBulletPointsToInclude: [
          `Engineered gesture-driven mobile UI component library using Reanimated 3 with hardware-accelerated 60 FPS physics animations.`,
          `Integrated responsive design tokens and haptic feedback triggers, elevating user engagement and perceived application responsiveness.`
        ]
      }
    ];
  }

  if (domain === 'data_ai') {
    return [
      {
        title: `Production Retrieval-Augmented Generation (RAG) & Semantic Search Engine`,
        difficulty: 'Advanced',
        estimatedHours: '25-35 Hours',
        targetRoleValue: `Demonstrates modern Generative AI engineering, vector databases, chunking strategies, and hallucination evaluation.`,
        keySkillsDemonstrated: ['RAG Pipeline', 'Vector Database (Pinecone/Milvus)', 'Embedding Generation', 'Semantic Re-Ranking', 'Evaluation (RAGAS)'],
        techStack: ['Python', 'FastAPI', 'LangChain / LlamaIndex', 'Pinecone', 'OpenAI / Gemini Embeddings', 'Docker'],
        freeResourcesAndDocs: [
          { name: 'LangChain RAG Architecture Tutorials', url: 'https://python.langchain.com/docs/tutorials/rag/', platform: 'LangChain' },
          { name: 'Pinecone Vector Search Mastery', url: 'https://docs.pinecone.io/guides/get-started/overview', platform: 'Pinecone Docs' },
          { name: 'RAGAS Hallucination Evaluation Framework', url: 'https://docs.ragas.io/', platform: 'Ragas' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Build document ingestion pipeline with semantic chunking and metadata enrichment.',
          'Phase 2: Generate high-dimensional embeddings and store in Pinecone vector index with HNSW indexing.',
          'Phase 3: Implement hybrid search combining dense vector similarity with sparse BM25 keyword matching and Cohere re-ranking.',
          'Phase 4: Benchmark retrieval fidelity using RAGAS, achieving >92% answer relevancy and context precision.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/rag-system',
        resumeBulletPointsToInclude: [
          `Architected enterprise RAG intelligence system utilizing LangChain and Pinecone vector search over 250,000+ unstructured documents.`,
          `Implemented hybrid dense/sparse retrieval and cross-encoder re-ranking, improving answer accuracy from 74% to 94% on domain benchmarks.`
        ]
      },
      {
        title: `End-to-End Real-Time Fraud & Anomaly Detection Pipeline with Kafka & ML`,
        difficulty: 'Advanced',
        estimatedHours: '28-38 Hours',
        targetRoleValue: `Demonstrates high-scale streaming data pipelines, real-time feature engineering, and model inference at sub-20ms latency.`,
        keySkillsDemonstrated: ['Kafka Streaming', 'Feature Store', 'XGBoost / LightGBM', 'Sub-20ms Model Inference', 'Model Drift Monitoring'],
        techStack: ['Python', 'Apache Kafka', 'XGBoost', 'Redis (Feature Store)', 'FastAPI', 'Docker Compose'],
        freeResourcesAndDocs: [
          { name: 'Apache Kafka Quickstart & Streams', url: 'https://kafka.apache.org/documentation/streams/', platform: 'Apache Foundation' },
          { name: 'XGBoost Python Documentation', url: 'https://xgboost.readthedocs.io/', platform: 'DMLC' },
          { name: 'Evidently AI Model Monitoring Guide', url: 'https://docs.evidentlyai.com/', platform: 'Evidently AI' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Setup Apache Kafka cluster streaming 10,000 synthetic financial transaction events per minute.',
          'Phase 2: Extract real-time features (transaction velocity, device anomaly score) and cache in Redis with TTLs.',
          'Phase 3: Train and calibrate an XGBoost classifier handling class imbalance with SMOTE and focal loss.',
          'Phase 4: Deploy FastAPI inference microservice with Prometheus telemetry measuring prediction latency and feature drift.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/fraud-detection',
        resumeBulletPointsToInclude: [
          `Developed real-time fraud detection pipeline processing 10,000 transactions/sec through Kafka and XGBoost with sub-25ms inference latency.`,
          `Achieved 0.94 ROC-AUC on imbalanced transaction data while maintaining low false-positive rate (<1.2%) via probability threshold calibration.`
        ]
      },
      {
        title: `Computer Vision Object Detection & Video Analytics Service with YOLO`,
        difficulty: 'Advanced',
        estimatedHours: '24-34 Hours',
        targetRoleValue: `Shows computer vision expertise, real-time video stream processing, and GPU acceleration with TensorRT.`,
        keySkillsDemonstrated: ['Computer Vision', 'YOLOv8 / YOLOv11', 'OpenCV', 'TensorRT Optimization', 'RTSP Stream Processing'],
        techStack: ['Python', 'PyTorch', 'Ultralytics YOLO', 'OpenCV', 'FastAPI', 'NVIDIA CUDA'],
        freeResourcesAndDocs: [
          { name: 'Ultralytics YOLOv8 Documentation', url: 'https://docs.ultralytics.com/', platform: 'Ultralytics' },
          { name: 'OpenCV Computer Vision Library Docs', url: 'https://docs.opencv.org/', platform: 'OpenCV' },
          { name: 'PyTorch Official Model Tutorials', url: 'https://pytorch.org/tutorials/', platform: 'PyTorch' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Fine-tune YOLO object detection model on custom labeled image dataset using PyTorch.',
          'Phase 2: Implement multi-threaded RTSP camera stream reader with OpenCV and frame drop prevention.',
          'Phase 3: Export model weights to TensorRT engine for 3x GPU inference speedup.',
          'Phase 4: Expose WebSocket API broadcasting real-time bounding boxes, track IDs, and occupancy alerts.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/computer-vision',
        resumeBulletPointsToInclude: [
          `Fine-tuned and deployed YOLO object detection model processing 60 FPS multi-camera video streams with TensorRT acceleration.`,
          `Engineered real-time tracking pipeline with OpenCV and WebSockets achieving 91.5% mAP@0.5 on custom edge inspection datasets.`
        ]
      },
      {
        title: `Automated Data Engineering ETL Pipeline with Apache Airflow & Snowflake`,
        difficulty: 'Advanced',
        estimatedHours: '22-32 Hours',
        targetRoleValue: `Highlights production data pipeline orchestration, dbt transformations, data quality testing, and cloud data warehouse schema design.`,
        keySkillsDemonstrated: ['Apache Airflow', 'dbt (data build tool)', 'Data Warehouse (Snowflake/BigQuery)', 'Data Quality (Great Expectations)', 'SQL Optimization'],
        techStack: ['Python', 'Apache Airflow', 'dbt Core', 'PostgreSQL / Snowflake', 'Docker', 'Great Expectations'],
        freeResourcesAndDocs: [
          { name: 'Apache Airflow Official Documentation', url: 'https://airflow.apache.org/docs/', platform: 'Apache Airflow' },
          { name: 'dbt Core Best Practices & Guides', url: 'https://docs.getdbt.com/', platform: 'dbt Labs' },
          { name: 'Great Expectations Data Validation', url: 'https://docs.greatexpectations.io/', platform: 'Great Expectations' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Write modular Airflow DAGs with retry policies, backfilling, and SLA alert Slack webhooks.',
          'Phase 2: Ingest raw REST API and transactional data into staging bronze layer tables.',
          'Phase 3: Execute dbt SQL transformation models building dimensional Kimball star schemas (facts & dimensions).',
          'Phase 4: Enforce automated data quality assertions with Great Expectations before publishing to analytics layer.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/airflow-dags',
        resumeBulletPointsToInclude: [
          `Architected automated data platform with Apache Airflow and dbt processing 50M+ daily records into normalized star schemas.`,
          `Configured Great Expectations automated data tests, catching 100% of upstream schema anomalies and ensuring zero data corruption in reporting.`
        ]
      },
      {
        title: `Interactive Customer Analytics & Business Intelligence Dashboard with Streamlit`,
        difficulty: 'Intermediate',
        estimatedHours: '16-24 Hours',
        targetRoleValue: `Demonstrates customer segmentation, cohort retention analysis, and rapid analytical prototyping.`,
        keySkillsDemonstrated: ['Cohort Analysis', 'RFM Segmentation', 'K-Means Clustering', 'Interactive Plotly Dashboards', 'Streamlit'],
        techStack: ['Python', 'Streamlit', 'Pandas', 'Scikit-Learn', 'Plotly', 'SQLAlchemy'],
        freeResourcesAndDocs: [
          { name: 'Streamlit Official App Gallery & Docs', url: 'https://docs.streamlit.io/', platform: 'Streamlit' },
          { name: 'Plotly Python Interactive Graphing', url: 'https://plotly.com/python/', platform: 'Plotly' },
          { name: 'Scikit-Learn Clustering Documentation', url: 'https://scikit-learn.org/stable/modules/clustering.html', platform: 'Scikit-Learn' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Compute RFM (Recency, Frequency, Monetary) metrics across historical customer transaction records.',
          'Phase 2: Apply K-Means clustering algorithm with optimal silhouette score selection to identify behavioral customer cohorts.',
          'Phase 3: Build interactive cohort retention heatmaps and revenue forecasting sliders using Plotly.',
          'Phase 4: Deploy Streamlit web application with cached SQL queries and CSV data export buttons.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/streamlit-dashboard',
        resumeBulletPointsToInclude: [
          `Built interactive customer intelligence dashboard with Streamlit and Plotly analyzing 200,000+ customer transaction records.`,
          `Implemented K-Means clustering segmentation identifying top customer lifetime value cohorts that drove a 18% lift in targeted retention campaigns.`
        ]
      },
      {
        title: `Predictive Customer Churn Model with Explainable AI (SHAP & LIME)`,
        difficulty: 'Intermediate',
        estimatedHours: '18-26 Hours',
        targetRoleValue: `Highlights machine learning rigor, feature importance analysis, model interpretability, and business impact translation.`,
        keySkillsDemonstrated: ['Classification Algorithms', 'Feature Engineering', 'SHAP (Shapley Values)', 'Cross-Validation', 'Model Deployment'],
        techStack: ['Python', 'Scikit-Learn', 'SHAP', 'LightGBM', 'FastAPI', 'Pandas'],
        freeResourcesAndDocs: [
          { name: 'SHAP (SHapley Additive exPlanations) Docs', url: 'https://shap.readthedocs.io/en/latest/', platform: 'SHAP' },
          { name: 'LightGBM Machine Learning Guide', url: 'https://lightgbm.readthedocs.io/', platform: 'Microsoft LightGBM' },
          { name: 'Kaggle Machine Learning Courses', url: 'https://www.kaggle.com/learn', platform: 'Kaggle' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Perform exploratory data analysis (EDA) identifying collinear features and missing data distributions.',
          'Phase 2: Train LightGBM gradient boosted trees with Bayesian hyperparameter optimization (Optuna).',
          'Phase 3: Compute SHAP summary plots and individual waterfall explanations to reveal key drivers of customer churn.',
          'Phase 4: Deploy model as REST API returning both binary churn probability and top 3 personalized risk factors.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/churn-prediction',
        resumeBulletPointsToInclude: [
          `Trained LightGBM churn prediction model delivering 0.89 ROC-AUC and saving an estimated $350K in preventable customer cancellations.`,
          `Integrated SHAP explainability framework providing customer success managers with interpretable top churn risk factors for every account.`
        ]
      },
      {
        title: `Multi-Agent Autonomous Research & Content Synthesis System`,
        difficulty: 'Advanced',
        estimatedHours: '25-35 Hours',
        targetRoleValue: `Demonstrates cutting-edge AI Agent architectures, tool-use, self-reflection, and structured multi-agent coordination.`,
        keySkillsDemonstrated: ['Multi-Agent Systems', 'Tool Calling', 'LangGraph / CrewAI', 'Memory Persistence', 'Output Validation'],
        techStack: ['Python', 'LangGraph / CrewAI', 'Gemini / OpenAI API', 'Tavily Search API', 'FastAPI'],
        freeResourcesAndDocs: [
          { name: 'LangGraph Multi-Agent Architecture Guide', url: 'https://langchain-ai.github.io/langgraph/', platform: 'LangGraph' },
          { name: 'CrewAI Multi-Agent Framework Documentation', url: 'https://docs.crewai.com/', platform: 'CrewAI' },
          { name: 'Google AI Gemini Function Calling Docs', url: 'https://ai.google.dev/docs/function_calling', platform: 'Google AI' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Define specialized autonomous agents (Researcher, Fact-Checker, Writer, Editor) with individual system prompts.',
          'Phase 2: Equip agents with tools (web search, Wikipedia query, document scraper, calculation engine).',
          'Phase 3: Design state graph with conditional routing and human-in-the-loop review checkpoints.',
          'Phase 4: Implement memory persistence across agent dialogue turns to support multi-step iterative research.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/ai-agents',
        resumeBulletPointsToInclude: [
          `Developed collaborative multi-agent research platform using LangGraph orchestrating 4 specialized LLM agents with automated tool-use.`,
          `Implemented automated reflection and fact-checking feedback loops, reducing factual hallucinations in generated technical reports by 85%.`
        ]
      },
      {
        title: `High-Throughput Time-Series Financial & Demand Forecasting Engine`,
        difficulty: 'Advanced',
        estimatedHours: '22-30 Hours',
        targetRoleValue: `Shows time-series decomposition, autoregressive modeling, deep learning for temporal data, and backtesting frameworks.`,
        keySkillsDemonstrated: ['Time-Series Forecasting', 'Prophet / NeuralProphet', 'ARIMA / SARIMAX', 'Backtesting Walk-Forward', 'Seasonality Decomposition'],
        techStack: ['Python', 'Statsmodels', 'Prophet', 'PyTorch', 'Pandas', 'Plotly'],
        freeResourcesAndDocs: [
          { name: 'Facebook Prophet Time-Series Guide', url: 'https://facebook.github.io/prophet/', platform: 'Meta Open Source' },
          { name: 'Forecasting: Principles and Practice (Hyndman)', url: 'https://otexts.com/fpp3/', platform: 'OTexts' },
          { name: 'Statsmodels Time Series Analysis', url: 'https://www.statsmodels.org/stable/tsa.html', platform: 'Statsmodels' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Decompose time series into trend, seasonal harmonics, and residual white noise using STL decomposition.',
          'Phase 2: Implement walk-forward backtesting cross-validation preventing future data leakage.',
          'Phase 3: Train and compare ARIMA, Prophet, and Temporal Fusion Transformer models on multi-step horizons.',
          'Phase 4: Expose automated prediction intervals (80% and 95% confidence bands) via FastAPI endpoint.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/time-series-forecasting',
        resumeBulletPointsToInclude: [
          `Engineered demand forecasting engine leveraging Prophet and ensemble time-series models with rolling walk-forward backtesting.`,
          `Reduced mean absolute percentage error (MAPE) by 24% compared to baseline moving averages, preventing overstocking inventory waste.`
        ]
      },
      {
        title: `Automated ML Model Deployment (MLOps) & CI/CD Pipeline with MLflow`,
        difficulty: 'Advanced',
        estimatedHours: '24-34 Hours',
        targetRoleValue: `Demonstrates MLOps best practices: experiment tracking, model registry, automated testing, and containerized deployment.`,
        keySkillsDemonstrated: ['MLOps Lifecycle', 'MLflow Tracking & Registry', 'Model Packaging (Docker)', 'CI/CD Automated Testing', 'Drift Monitoring'],
        techStack: ['Python', 'MLflow', 'Docker', 'GitHub Actions', 'FastAPI', 'AWS / GCP'],
        freeResourcesAndDocs: [
          { name: 'MLflow Official Documentation & Tutorials', url: 'https://mlflow.org/docs/latest/index.html', platform: 'MLflow' },
          { name: 'Google Cloud MLOps Architecture Whitepaper', url: 'https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning', platform: 'Google Cloud' },
          { name: 'Evidently AI Production Monitoring', url: 'https://www.evidentlyai.com/', platform: 'Evidently' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Setup centralized MLflow server for logging experiment hyperparameter runs and artifact metric curves.',
          'Phase 2: Promote best performing models through Staging and Production stages in the MLflow Model Registry.',
          'Phase 3: Build GitHub Actions workflow that executes model unit tests and builds optimized Docker container images.',
          'Phase 4: Deploy containerized inference service with health checks and automated model fallback mechanisms.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/mlops',
        resumeBulletPointsToInclude: [
          `Established end-to-end MLOps pipeline using MLflow and Docker, automating model experiment tracking and zero-downtime production deployments.`,
          `Configured automated regression testing in GitHub Actions, ensuring new model checkpoints improve benchmark F1-scores prior to container build.`
        ]
      },
      {
        title: `Intelligent NLP Resume & Job Description Keyword Matcher`,
        difficulty: 'Intermediate',
        estimatedHours: '16-24 Hours',
        targetRoleValue: `Directly showcases domain relevance: text extraction, BERT transformer embeddings, and cosine similarity matching.`,
        keySkillsDemonstrated: ['Natural Language Processing (NLP)', 'Sentence-Transformers', 'spaCy Named Entity Recognition', 'Cosine Similarity', 'FastAPI'],
        techStack: ['Python', 'spaCy', 'Sentence-Transformers (HuggingFace)', 'FastAPI', 'Pandas', 'React'],
        freeResourcesAndDocs: [
          { name: 'Hugging Face Sentence-Transformers Guide', url: 'https://sbert.net/', platform: 'Hugging Face' },
          { name: 'spaCy NLP Architecture Tutorials', url: 'https://spacy.io/usage', platform: 'Explosion AI' },
          { name: 'FastAPI Web Framework Documentation', url: 'https://fastapi.tiangolo.com/', platform: 'FastAPI' }
        ],
        stepByStepRoadmap: [
          'Phase 1: Extract text and structural sections from PDF/DOCX resumes using pdfplumber and python-docx.',
          'Phase 2: Use spaCy NER pipeline to identify candidate programming languages, frameworks, and job titles.',
          'Phase 3: Generate semantic embeddings using Sentence-BERT to compute semantic match scores against job postings.',
          'Phase 4: Expose REST API highlighting missing keywords and recommending tailored bullet point adjustments.'
        ],
        githubStarterTemplateUrl: 'https://github.com/topics/nlp-resume',
        resumeBulletPointsToInclude: [
          `Built NLP semantic resume parsing and scoring system using spaCy and Sentence-BERT computing skill match scores with 95% accuracy.`,
          `Engineered keyword extraction pipeline identifying missing domain requirements and suggesting context-aware bullet rewrites.`
        ]
      }
    ];
  }

  // Default Full-Stack / Backend / Systems
  return [
    {
      title: `Distributed Microservices & Redis In-Memory Caching Platform`,
      difficulty: 'Advanced',
      estimatedHours: '20-30 Hours',
      targetRoleValue: `Demonstrates high-scale distributed backend engineering, memory caching strategies, and sub-50ms API throughput directly relevant to senior engineering hiring managers.`,
      keySkillsDemonstrated: ['System Architecture', 'Microservices', 'Redis Caching', 'Docker', 'PostgreSQL'],
      techStack: [skill1, 'Node.js / Express', 'Redis', 'Docker', 'PostgreSQL', gapSkill],
      freeResourcesAndDocs: [
        { name: 'Node.js Official Best Practices', url: 'https://nodejs.org/en/docs/', platform: 'Official Docs' },
        { name: 'freeCodeCamp Microservices Certification', url: 'https://www.freecodecamp.org/learn/back-end-development-and-apis/', platform: 'freeCodeCamp' },
        { name: 'Redis Caching Architecture Guide', url: 'https://redis.io/docs/latest/develop/use/', platform: 'Redis Docs' }
      ],
      stepByStepRoadmap: [
        'Phase 1: Design RESTful schemas, database models, and entity-relationship diagrams.',
        'Phase 2: Implement Redis write-through & read-through caching for sub-50ms queries.',
        'Phase 3: Containerize multi-container services with Docker Compose and healthchecks.',
        'Phase 4: Setup GitHub Actions CI/CD with automated unit tests and linting.'
      ],
      githubStarterTemplateUrl: 'https://github.com/topics/fullstack-starter-template',
      resumeBulletPointsToInclude: [
        `Architected scalable microservices platform in Node.js/TypeScript handling 15,000+ API requests/min with sub-50ms latency.`,
        `Integrated Redis cache-aside layer cutting p95 database query response times by 68% under simulated load spikes.`
      ]
    },
    {
      title: `Real-Time AI Agent & LLM RAG Intelligence Platform`,
      difficulty: 'Advanced',
      estimatedHours: '25-35 Hours',
      targetRoleValue: `Proves modern Generative AI engineering, vector embeddings, streaming responses, and contextual LLM tool-calling capability for ${primaryRole}.`,
      keySkillsDemonstrated: ['Generative AI', 'Vector Databases', 'RAG Architecture', 'SSE Streaming', 'API Design'],
      techStack: [skill1, skill2, 'Vector Database (Pinecone/Milvus)', 'Gemini / OpenAI API', 'Tailwind CSS', gapSkill],
      freeResourcesAndDocs: [
        { name: 'Google AI Gemini Developer Documentation', url: 'https://ai.google.dev/gemini-api/docs', platform: 'Google AI' },
        { name: 'Pinecone Vector Search Tutorials', url: 'https://docs.pinecone.io/guides/get-started/overview', platform: 'Pinecone' },
        { name: 'MDN Server-Sent Events Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events', platform: 'MDN Web Docs' }
      ],
      stepByStepRoadmap: [
        'Phase 1: Setup document parser and semantic chunking pipeline for PDF/Markdown ingestion.',
        'Phase 2: Generate vector embeddings and configure similarity search indexes.',
        'Phase 3: Build contextual prompt builder and streaming completions with Server-Sent Events.',
        'Phase 4: Implement token usage rate-limiter, guardrails, and automated citation highlights.'
      ],
      githubStarterTemplateUrl: 'https://github.com/topics/rag-template',
      resumeBulletPointsToInclude: [
        `Built production RAG system orchestrating LLM tool-calling across 10,000+ indexed documentation pages with sub-1.2s token streaming.`,
        `Engineered cosine-similarity retrieval pipeline achieving 94% citation accuracy and zero unauthorized context leakage.`
      ]
    },
    {
      title: `Cloud Infrastructure Automation & Production Observability Pipeline`,
      difficulty: 'Intermediate',
      estimatedHours: '15-25 Hours',
      targetRoleValue: `Demonstrates cloud maturity, Infrastructure as Code, zero-downtime automated deployments, and APM tracing.`,
      keySkillsDemonstrated: ['DevOps & CI/CD', 'Docker & Containerization', 'OpenTelemetry', 'Prometheus & Grafana', 'Cloud Deployment'],
      techStack: ['Docker', 'GitHub Actions', 'Prometheus', 'Grafana', 'OpenTelemetry', skill1],
      freeResourcesAndDocs: [
        { name: 'Docker Containerization Guide', url: 'https://docs.docker.com/get-started/', platform: 'Docker Docs' },
        { name: 'OpenTelemetry Observability Standard', url: 'https://opentelemetry.io/docs/', platform: 'CNCF' },
        { name: 'Grafana Dashboard Tutorials', url: 'https://grafana.com/tutorials/', platform: 'Grafana Labs' }
      ],
      stepByStepRoadmap: [
        'Phase 1: Author multi-stage Dockerfiles optimizing image size under 120MB.',
        'Phase 2: Instrument OpenTelemetry spans and trace context propagation across services.',
        'Phase 3: Deploy Prometheus telemetry scraper and design Grafana SLA dashboards.',
        'Phase 4: Construct GitHub Actions workflow for zero-downtime automated deployment.'
      ],
      githubStarterTemplateUrl: 'https://github.com/topics/devops-starter',
      resumeBulletPointsToInclude: [
        `Constructed end-to-end CI/CD observability pipeline with GitHub Actions, OpenTelemetry, and Grafana reducing MTTR by 45%.`,
        `Optimized multi-stage container builds from 1.2GB to 98MB, accelerating deployment pipeline execution speeds by 3.5x.`
      ]
    },
    {
      title: `Multi-Tenant Enterprise SaaS Platform with RBAC & Stripe Billing`,
      difficulty: 'Advanced',
      estimatedHours: '30-40 Hours',
      targetRoleValue: `Demonstrates enterprise SaaS capabilities: multi-tenant data isolation, role-based access control (RBAC), and subscription webhooks.`,
      keySkillsDemonstrated: ['Multi-Tenancy', 'RBAC Security', 'Stripe Billing Webhooks', 'SQL Isolation', 'Audit Logging'],
      techStack: [skill1, 'Next.js / React', 'PostgreSQL', 'Stripe API', 'Tailwind CSS', gapSkill],
      freeResourcesAndDocs: [
        { name: 'Stripe Subscriptions Developer Guide', url: 'https://stripe.com/docs/billing/subscriptions/overview', platform: 'Stripe' },
        { name: 'PostgreSQL Row-Level Security (RLS)', url: 'https://www.postgresql.org/docs/current/ddl-rowsecurity.html', platform: 'PostgreSQL' },
        { name: 'OWASP Access Control Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Access_Control_Cheat_Sheet.html', platform: 'OWASP' }
      ],
      stepByStepRoadmap: [
        'Phase 1: Design tenant-isolated PostgreSQL schema using tenant_id row-level security (RLS).',
        'Phase 2: Build granular role-based authorization middleware (Owner, Admin, Member, Viewer).',
        'Phase 3: Implement Stripe customer portal, tiered subscriptions, and webhook event listeners.',
        'Phase 4: Create audit log timeline capturing every privilege change and data modification.'
      ],
      githubStarterTemplateUrl: 'https://github.com/topics/saas-starter',
      resumeBulletPointsToInclude: [
        `Architected multi-tenant SaaS application supporting 5 distinct RBAC roles with PostgreSQL Row-Level Security tenant isolation.`,
        `Engineered webhook-driven Stripe billing integration handling subscription upgrades, prorations, and automated dunning workflows.`
      ]
    },
    {
      title: `High-Throughput Financial Order Book & Real-Time WebSocket Engine`,
      difficulty: 'Advanced',
      estimatedHours: '25-35 Hours',
      targetRoleValue: `Shows concurrent systems mastery, low-latency state synchronization, lockless queues, and WebSocket clustering.`,
      keySkillsDemonstrated: ['Concurrency & WebSockets', 'Event-Driven Systems', 'Order Matching Algorithm', 'Latency Optimization', 'Memory Management'],
      techStack: [skill1, 'WebSockets', 'Redis Streams', 'PostgreSQL', 'TypeScript', gapSkill],
      freeResourcesAndDocs: [
        { name: 'WebSockets API Specification (MDN)', url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API', platform: 'MDN Web Docs' },
        { name: 'High-Performance Trading System Design', url: 'https://github.com/topics/matching-engine', platform: 'Open Source' },
        { name: 'Redis Streams Architecture', url: 'https://redis.io/docs/latest/develop/data-types/streams/', platform: 'Redis' }
      ],
      stepByStepRoadmap: [
        'Phase 1: Program in-memory limit order book with price-time priority matching logic.',
        'Phase 2: Setup clustered WebSocket gateway with heartbeat keepalives and reconnection replay.',
        'Phase 3: Connect Redis Streams for durable transaction logging and event sourcing.',
        'Phase 4: Run load tests with 20,000 simulated orders/sec, validating zero race conditions.'
      ],
      githubStarterTemplateUrl: 'https://github.com/topics/trading-engine',
      resumeBulletPointsToInclude: [
        `Developed real-time order matching engine in TypeScript processing 15,000 match ops/sec with sub-10ms WebSocket broadcast latency.`,
        `Implemented event-sourced ledger using Redis Streams and PostgreSQL, guaranteeing deterministic replay and zero transaction loss.`
      ]
    },
    {
      title: `Automated DevSecOps Vulnerability Scanner & Container Auditor`,
      difficulty: 'Intermediate',
      estimatedHours: '15-22 Hours',
      targetRoleValue: `Highlights application security mindset, automated dependency auditing, container scanning, and CI/CD policy gates.`,
      keySkillsDemonstrated: ['Application Security', 'DevSecOps', 'CVE Vulnerability Scanning', 'Static Analysis (SAST)', 'CI/CD Policy Enforcement'],
      techStack: ['Trivy', 'GitHub Actions', 'Node.js', 'Docker', 'OWASP ZAP', skill1],
      freeResourcesAndDocs: [
        { name: 'Aqua Security Trivy Docs', url: 'https://aquasecurity.github.io/trivy/', platform: 'Aqua Security' },
        { name: 'OWASP Top 10 Web Application Risks', url: 'https://owasp.org/www-project-top-ten/', platform: 'OWASP' },
        { name: 'GitHub Security Advisories API', url: 'https://docs.github.com/en/rest/security-advisories', platform: 'GitHub' }
      ],
      stepByStepRoadmap: [
        'Phase 1: Build CLI tool querying GitHub Advisory Database and OSV.dev for package vulnerabilities.',
        'Phase 2: Integrate Trivy container image scanning into automated GitHub Actions pull request checks.',
        'Phase 3: Implement policy gate that blocks PR merges when Critical/High CVEs with known exploits exist.',
        'Phase 4: Generate executive HTML & JSON compliance vulnerability reports.'
      ],
      githubStarterTemplateUrl: 'https://github.com/topics/security-tools',
      resumeBulletPointsToInclude: [
        `Built automated DevSecOps scanning action with Trivy and GitHub Actions, stopping 100% of high-severity CVE deployments.`,
        `Generated automated software bill of materials (SBOM) and security audit reports compliant with modern enterprise security standards.`
      ]
    },
    {
      title: `Real-Time Collaborative Multi-User Canvas with CRDT Synchronization`,
      difficulty: 'Advanced',
      estimatedHours: '25-35 Hours',
      targetRoleValue: `Proves expertise with complex client-server synchronization, Conflict-Free Replicated Data Types (CRDTs), and canvas rendering.`,
      keySkillsDemonstrated: ['CRDTs (Yjs)', 'Canvas / SVG Graphics', 'WebSockets', 'Offline-First Data', 'Conflict Resolution'],
      techStack: ['React', 'TypeScript', 'Yjs', 'HTML5 Canvas', 'WebSockets', 'Tailwind CSS'],
      freeResourcesAndDocs: [
        { name: 'Yjs CRDT Framework Guides', url: 'https://docs.yjs.dev/', platform: 'Yjs' },
        { name: 'HTML5 Canvas Deep Dive', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API', platform: 'MDN Web Docs' },
        { name: 'Collaborative Systems Architecture', url: 'https://martin.kleppmann.com/', platform: 'Martin Kleppmann' }
      ],
      stepByStepRoadmap: [
        'Phase 1: Build interactive HTML5 Canvas with pan, zoom, freehand drawing, and shape manipulation.',
        'Phase 2: Integrate Yjs CRDT shared types to synchronise shape coordinates without merge conflicts.',
        'Phase 3: Add real-time user cursor presence indicators and selection state highlights.',
        'Phase 4: Implement local IndexedDB offline store with automatic replay upon network reconnection.'
      ],
      githubStarterTemplateUrl: 'https://github.com/topics/whiteboard-app',
      resumeBulletPointsToInclude: [
        `Constructed real-time multiplayer whiteboard platform using Yjs CRDTs and WebSockets supporting 30+ concurrent drawing users without collisions.`,
        `Optimized canvas re-rendering pipeline with dirty rectangle batching, sustaining consistent 60 FPS drawing response under high load.`
      ]
    },
    {
      title: `High-Performance Edge Image Processing & CDN Asset Delivery Service`,
      difficulty: 'Intermediate',
      estimatedHours: '16-24 Hours',
      targetRoleValue: `Demonstrates distributed edge computing, dynamic asset manipulation with Sharp, and CDN caching architecture.`,
      keySkillsDemonstrated: ['Edge Functions', 'Image Processing', 'HTTP Cache-Control Headers', 'Object Storage (S3)', 'Benchmarking'],
      techStack: ['TypeScript', 'Sharp', 'Node.js', 'AWS S3 / Cloudflare R2', 'Docker', gapSkill],
      freeResourcesAndDocs: [
        { name: 'Sharp High-Performance Image Processing', url: 'https://sharp.pixelplumbing.com/', platform: 'Sharp Docs' },
        { name: 'Cloudflare Workers & R2 Documentation', url: 'https://developers.cloudflare.com/workers/', platform: 'Cloudflare' },
        { name: 'HTTP Caching Guide (MDN)', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching', platform: 'MDN Web Docs' }
      ],
      stepByStepRoadmap: [
        'Phase 1: Build dynamic image resizing and WebP/AVIF format transcoding API using Sharp.',
        'Phase 2: Configure immutable Cache-Control headers, ETags, and browser cache validation.',
        'Phase 3: Connect S3-compatible cloud storage bucket for origin asset retrieval and processed storage.',
        'Phase 4: Benchmark TTFB (Time to First Byte) under load, achieving sub-40ms cached edge delivery.'
      ],
      githubStarterTemplateUrl: 'https://github.com/topics/image-service',
      resumeBulletPointsToInclude: [
        `Engineered on-the-fly image optimization microservice converting uploads to modern WebP/AVIF formats, saving 62% in CDN egress bandwidth.`,
        `Configured edge caching headers and immutable asset hashing, delivering sub-40ms image payload latencies worldwide.`
      ]
    },
    {
      title: `Intelligent Job Application Tracker & ATS Extension Sync Hub`,
      difficulty: 'Intermediate',
      estimatedHours: '18-26 Hours',
      targetRoleValue: `Directly demonstrates full-lifecycle engineering for job search tooling, browser extensions, background sync, and metrics reporting.`,
      keySkillsDemonstrated: ['Full-Stack Engineering', 'Chrome Extension Architecture', 'REST APIs', 'Data Visualization', 'Authentication'],
      techStack: [skill1, 'React', 'Node.js / Express', 'PostgreSQL', 'Tailwind CSS', gapSkill],
      freeResourcesAndDocs: [
        { name: 'Chrome Extensions Developer Documentation', url: 'https://developer.chrome.com/docs/extensions/', platform: 'Google Chrome' },
        { name: 'PostgreSQL Relational Schema Design', url: 'https://www.postgresql.org/docs/current/tutorial.html', platform: 'PostgreSQL' },
        { name: 'Tailwind CSS UI Component Patterns', url: 'https://tailwindcss.com/docs/installation', platform: 'Tailwind' }
      ],
      stepByStepRoadmap: [
        'Phase 1: Build Chrome extension popup and content script extracting job title, company, and JD from LinkedIn/Indeed.',
        'Phase 2: Create backend REST API with JWT authentication and interview pipeline stage management.',
        'Phase 3: Build interactive Kanban board UI with drag-and-drop status transitions (Applied, Interviewing, Offer).',
        'Phase 4: Generate interview conversion analytics and automated rejection rate metrics.'
      ],
      githubStarterTemplateUrl: 'https://github.com/topics/job-tracker',
      resumeBulletPointsToInclude: [
        `Built full-stack job application tracker with paired Chrome extension extracting job data from major job boards with one click.`,
        `Designed Kanban management dashboard with drag-and-drop status stages and interview conversion funnel analytics.`
      ]
    },
    {
      title: `Zero-Trust Identity Provider & OAuth 2.0 / OpenID Authentication Server`,
      difficulty: 'Advanced',
      estimatedHours: '25-35 Hours',
      targetRoleValue: `Demonstrates security protocols mastery (OAuth 2.0, PKCE, OIDC, JWT signing), cryptographic token rotation, and identity management.`,
      keySkillsDemonstrated: ['OAuth 2.0 & OpenID Connect', 'JWT Cryptographic Signing', 'PKCE Flow Security', 'Session Management', 'Rate Limiting'],
      techStack: ['Node.js / TypeScript', 'RS256 Cryptography', 'Redis', 'PostgreSQL', 'Docker', gapSkill],
      freeResourcesAndDocs: [
        { name: 'OAuth 2.0 Simplified by Aaron Parecki', url: 'https://www.oauth.com/', platform: 'OAuth.com' },
        { name: 'RFC 7636: Proof Key for Code Exchange (PKCE)', url: 'https://datatracker.ietf.org/doc/html/rfc7636', platform: 'IETF' },
        { name: 'Auth0 Identity Architecture Articles', url: 'https://auth0.com/intro-to-iam', platform: 'Auth0' }
      ],
      stepByStepRoadmap: [
        'Phase 1: Generate RS256 RSA public/private keypairs for cryptographic JWT signing and JWKS endpoint exposure.',
        'Phase 2: Implement OAuth 2.0 Authorization Code grant with PKCE (Proof Key for Code Exchange).',
        'Phase 3: Build sliding-window refresh token rotation mechanism with revocation lists in Redis.',
        'Phase 4: Implement brute-force login rate limiting and automated suspicious IP lockout notifications.'
      ],
      githubStarterTemplateUrl: 'https://github.com/topics/oauth2-server',
      resumeBulletPointsToInclude: [
        `Architected standalone OAuth 2.0 and OIDC authorization server supporting PKCE flow and RS256 token signing.`,
        `Implemented automatic refresh token rotation and Redis revocation lists, eliminating replay attack risks and passing security audits.`
      ]
    }
  ];
}

/**
 * Dedicated AI call to generate remaining tailored portfolio projects specifically for the candidate's resume & target role.
 */
export async function generateTailoredPortfolioProjects(
  ai: GoogleGenAI,
  params: {
    targetRole: string;
    detectedSkills: string[];
    missingSkills: string[];
    industry?: string;
    experienceLevel?: string;
    existingTitles?: string[];
    neededCount: number;
  }
): Promise<PortfolioProjectIdeaItem[]> {
  try {
    const existingTitlesStr = (params.existingTitles || []).filter(Boolean).join(', ');
    const count = Math.max(1, Math.min(10, params.neededCount || 10));

    const prompt = `You are an Elite Technical Hiring Manager and Staff Engineering Career Strategist.
The candidate is applying for the role: "${params.targetRole}"
Industry/Domain: "${params.industry || 'Technology'}"
Candidate detected skills from resume: ${(params.detectedSkills || []).slice(0, 15).join(', ') || params.targetRole}
Identified missing critical skills to bridge: ${(params.missingSkills || []).slice(0, 10).join(', ') || 'Modern scalable architecture, production best practices'}
${existingTitlesStr ? `Existing projects already generated (do NOT duplicate these titles): ${existingTitlesStr}` : ''}

Generate EXACTLY ${count} distinct, production-grade, resume-enhancing portfolio project ideas tailored SPECIFICALLY to this candidate's target role ("${params.targetRole}") and technologies.
Every single project must:
1. Directly bridge their missing skill gaps and prove competence in their target domain.
2. Provide concrete, realistic step-by-step roadmap phases.
3. List accurate modern tech stacks.
4. Provide genuine documentation links.
5. Provide quantified Google XYZ format resume bullet points that candidates can copy directly onto their resume.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            projects: {
              type: Type.ARRAY,
              description: `Exactly ${count} high-impact portfolio projects tailored to candidate`,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  difficulty: { type: Type.STRING, description: 'Beginner, Intermediate, or Advanced' },
                  estimatedHours: { type: Type.STRING },
                  targetRoleValue: { type: Type.STRING, description: 'Why this impresses hiring managers for target role' },
                  keySkillsDemonstrated: { type: Type.ARRAY, items: { type: Type.STRING } },
                  techStack: { type: Type.ARRAY, items: { type: Type.STRING } },
                  freeResourcesAndDocs: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        name: { type: Type.STRING },
                        url: { type: Type.STRING },
                        platform: { type: Type.STRING }
                      },
                      required: ['name', 'url', 'platform']
                    }
                  },
                  stepByStepRoadmap: { type: Type.ARRAY, items: { type: Type.STRING } },
                  githubStarterTemplateUrl: { type: Type.STRING },
                  resumeBulletPointsToInclude: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ['title', 'difficulty', 'estimatedHours', 'targetRoleValue', 'keySkillsDemonstrated', 'techStack', 'freeResourcesAndDocs', 'stepByStepRoadmap', 'githubStarterTemplateUrl', 'resumeBulletPointsToInclude']
              }
            }
          },
          required: ['projects']
        },
        temperature: 0.2
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    if (Array.isArray(parsed.projects) && parsed.projects.length > 0) {
      return parsed.projects;
    }
    return [];
  } catch (err) {
    console.warn('Dedicated tailored portfolio project generation error:', err);
    return [];
  }
}
