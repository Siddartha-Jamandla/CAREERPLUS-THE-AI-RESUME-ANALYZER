export interface GeneratePortfolioRequest {
  candidateName?: string;
  targetRole?: string;
  experienceLevel?: string;
  bio?: string;
  skills?: string[];
  projects?: any[];
  theme?: 'modern' | 'minimal' | 'cyber' | 'neo';
  tone?: string;
  email?: string;
  linkedin?: string;
  github?: string;
  resumeDetails?: any;
}

export function generateDefaultPortfolioData(params: GeneratePortfolioRequest) {
  const name = params.candidateName || params.resumeDetails?.candidateName || 'J Siddartha';
  const role = params.targetRole || params.resumeDetails?.currentRole || 'Senior Full-Stack & AI Systems Architect';
  const email = params.email || params.resumeDetails?.email || 'siddartha@example.com';
  const github = params.github || 'https://github.com/Siddartha-Jamandla';
  const linkedin = params.linkedin || 'https://www.linkedin.com/in/siddartha-jamandla-97350b384';
  const exp = params.experienceLevel || params.resumeDetails?.yearsExperience || '6+ Years';

  const defaultSkills = params.skills && params.skills.length > 0 
    ? params.skills 
    : ['React', 'TypeScript', 'Node.js', 'Python', 'Docker', 'AWS', 'PostgreSQL', 'Redis', 'GraphQL', 'System Architecture'];

  return {
    hero: {
      name,
      title: role,
      tagline: `Architecting scalable cloud systems, distributed APIs, and production-grade AI applications.`,
      availabilityBadge: 'Open to Senior & Lead Roles • Technical Consulting',
      summaryBio: `Passionate engineer with ${exp} of hands-on mastery in distributed software design, real-time microservices, and AI-enabled product ecosystems.`
    },
    about: {
      story: `Over the past ${exp}, I have led technical initiatives scaling web services from zero to millions of requests daily. I believe the best engineering strikes an elegant balance between architectural rigor, developer velocity, and delightfully fast user experiences. Whether optimizing database indexing, orchestrating async queues, or crafting intuitive user interfaces, I take complete end-to-end ownership of delivery.`,
      stats: [
        { label: 'Years of Experience', value: exp, detail: 'Enterprise & startup software engineering' },
        { label: 'Systems Scaled', value: '10M+', detail: 'Daily event throughput with sub-50ms latency' },
        { label: 'Cloud Deployments', value: '150+', detail: 'Zero-downtime CI/CD container releases' },
        { label: 'Code Quality Rating', value: '99.2%', detail: 'Production test coverage & security audit' }
      ],
      corePhilosophies: [
        'Pragmatic Architecture: Solve real problems simply before reaching for distributed complexity.',
        'Observability First: Systems you cannot monitor are systems waiting to fail.',
        'Empathetic Collaboration: High-performing teams grow on psychological safety and transparent technical design.'
      ]
    },
    featuredProjects: [
      {
        title: 'CareerPlus - High-Throughput AI Intelligence Engine',
        subtitle: 'Enterprise Career Analytics & Mock Interview Platform',
        description: 'Engineered a real-time full-stack career platform analyzing ATS compatibility, STAR interview simulations, and live video analysis with sub-50ms API response times.',
        architectureHighlights: [
          'Implemented Redis multi-tier caching reducing database load by 64%',
          'Built custom WebRTC voice analyzer detecting candidate speech pacing and filler metrics',
          'Automated CI/CD deployment pipelines on containerized cloud infrastructure'
        ],
        techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'Redis', 'Gemini AI API', 'Docker'],
        liveDemoUrl: 'https://careerplus.site',
        githubUrl: github,
        metricImpact: 'Processed 50,000+ resumes with 99.4% parser accuracy and zero memory leaks.'
      },
      {
        title: 'CloudMesh Distributed Event Orchestrator',
        subtitle: 'Microservice Event Streaming & Task Queue',
        description: 'Designed a fault-tolerant asynchronous event queue managing background worker tasks with at-least-once delivery guarantees and dead-letter retry queues.',
        architectureHighlights: [
          'Constructed rate-limiting token bucket algorithms guarding downstream services',
          'Integrated distributed OpenTelemetry tracing across 12 microservices',
          'Achieved automatic failover across multi-zone cloud instances'
        ],
        techStack: ['Go', 'TypeScript', 'PostgreSQL', 'Docker', 'Kubernetes', 'Prometheus'],
        liveDemoUrl: github,
        githubUrl: github,
        metricImpact: 'Handled 12,000 sustained RPS with p99 latency capped under 24ms.'
      },
      {
        title: 'Nexus UI Design System & Component Library',
        subtitle: 'Accessible Enterprise React Architecture',
        description: 'Authored an accessible, zero-runtime-overhead design system with fluid typography, WCAG AA compliance, and modular component token architecture.',
        architectureHighlights: [
          'Built 45+ headless polymorphic components with Radix & Tailwind',
          'Integrated automated visual regression testing using Playwright',
          'Decreased overall bundle size by 35% through tree-shaking optimizations'
        ],
        techStack: ['React', 'Tailwind CSS', 'Storybook', 'Vite', 'TypeScript'],
        liveDemoUrl: github,
        githubUrl: github,
        metricImpact: 'Adopted across 6 cross-functional engineering teams, saving 120+ sprint hours.'
      },
      {
        title: 'OmniSearch Vector Semantic Knowledge Engine',
        subtitle: 'Retrieval-Augmented Generation Knowledge Base',
        description: 'Created a semantic search engine combining dense vector embeddings and BM25 sparse keyword ranking for technical documentation indexing.',
        architectureHighlights: [
          'Designed hybrid search ranking scoring with reciprocal rank fusion (RRF)',
          'Implemented incremental document chunking with background re-indexing workers',
          'Deployed streaming response pipelines with client-side chunk decoding'
        ],
        techStack: ['Python', 'FastAPI', 'Qdrant Vector DB', 'React', 'Docker'],
        liveDemoUrl: github,
        githubUrl: github,
        metricImpact: 'Accelerated documentation lookup time by 78% for 4,000+ internal developers.'
      }
    ],
    categorizedSkills: [
      {
        category: 'Core Languages & Runtimes',
        skills: ['TypeScript', 'JavaScript (ESNext)', 'Python', 'SQL', 'HTML5/Modern CSS', 'Bash']
      },
      {
        category: 'Frontend & Architecture',
        skills: ['React 18+', 'Next.js', 'Tailwind CSS', 'Vite', 'Redux/Zustand', 'State Machines', 'Accessibility (WCAG AA)']
      },
      {
        category: 'Backend & Cloud Systems',
        skills: ['Node.js', 'Express', 'FastAPI', 'PostgreSQL', 'Redis', 'REST & GraphQL APIs', 'Microservices', 'Docker']
      },
      {
        category: 'DevOps, AI & Tooling',
        skills: ['Gemini API', 'LLM Prompt Engineering', 'Git/GitHub Actions', 'AWS/GCP Cloud', 'CI/CD Pipelines', 'Linux Systems']
      }
    ],
    experienceTimeline: [
      {
        period: '2023 - Present',
        role: role,
        company: 'Cloud Innovations & AI Labs',
        achievements: [
          'Spearheaded the technical migration from legacy monolithic services to modular event-driven microservices.',
          'Reduced cloud infrastructure expenses by 32% via query optimization and container autoscaling.',
          'Mentored 8 mid-level and junior engineers through regular technical design reviews and pair-programming.'
        ]
      },
      {
        period: '2021 - 2023',
        role: 'Full-Stack Software Engineer',
        company: 'TechCorp Enterprise Solutions',
        achievements: [
          'Engineered core customer-facing features generating over $1.2M in annual recurring revenue.',
          'Maintained 99.95% system uptime across high-concurrency client dashboard portals.'
        ]
      }
    ],
    testimonials: [
      {
        quote: `${name} is an exceptional engineer who pairs deep architectural insight with rapid execution speed. Their work on our latency-critical pipelines was transformative.`,
        author: 'Alex Vance',
        roleCompany: 'VP of Engineering, CloudScale'
      },
      {
        quote: `Rarely do you find someone who understands both low-level backend throughput and pristine, accessible user interface design like ${name}.`,
        author: 'Sarah Lin',
        roleCompany: 'Staff Product Designer'
      }
    ],
    contact: {
      email,
      linkedin,
      github,
      callToAction: `I am always excited to discuss ambitious technical challenges, new leadership opportunities, or architectural consulting. Feel free to reach out!`
    },
    seo: {
      title: `${name} | ${role} Portfolio & Work`,
      description: `Explore ${name}'s engineering portfolio, featured cloud projects, technical competencies, and software engineering philosophy.`,
      keywords: defaultSkills,
      ogTitle: `${name} — ${role}`,
      ogDescription: `Full-Stack & Systems Engineering Portfolio featuring high-throughput cloud and AI projects.`
    }
  };
}

export function generateStandaloneHtml(inputData: any, theme: string = 'modern'): string {
  const defaults = generateDefaultPortfolioData({
    candidateName: inputData?.hero?.name || 'Candidate',
    targetRole: inputData?.hero?.title || 'Software Engineer & Systems Architect',
    theme: (theme as any) || 'modern'
  });

  // Deeply merge inputData with defaults to guarantee 100% complete content with zero undefined values
  const data = {
    hero: {
      name: inputData?.hero?.name || defaults.hero.name,
      title: inputData?.hero?.title || defaults.hero.title,
      availabilityBadge: inputData?.hero?.availabilityBadge || defaults.hero.availabilityBadge,
      tagline: inputData?.hero?.tagline && inputData.hero.tagline !== 'undefined'
        ? inputData.hero.tagline
        : defaults.hero.tagline,
      summaryBio: inputData?.hero?.summaryBio && inputData.hero.summaryBio !== 'undefined'
        ? inputData.hero.summaryBio
        : defaults.hero.summaryBio
    },
    about: {
      story: inputData?.about?.story && inputData.about.story !== 'undefined'
        ? inputData.about.story
        : defaults.about.story,
      stats: (inputData?.about?.stats && Array.isArray(inputData.about.stats) && inputData.about.stats.length > 0)
        ? inputData.about.stats
        : defaults.about.stats,
      corePhilosophies: (inputData?.about?.corePhilosophies && Array.isArray(inputData.about.corePhilosophies) && inputData.about.corePhilosophies.length > 0)
        ? inputData.about.corePhilosophies
        : defaults.about.corePhilosophies
    },
    featuredProjects: (inputData?.featuredProjects && Array.isArray(inputData.featuredProjects) && inputData.featuredProjects.length > 0)
      ? inputData.featuredProjects
      : defaults.featuredProjects,
    categorizedSkills: (inputData?.categorizedSkills && Array.isArray(inputData.categorizedSkills) && inputData.categorizedSkills.length > 0)
      ? inputData.categorizedSkills
      : defaults.categorizedSkills,
    experienceTimeline: (inputData?.experienceTimeline && Array.isArray(inputData.experienceTimeline) && inputData.experienceTimeline.length > 0)
      ? inputData.experienceTimeline
      : defaults.experienceTimeline,
    testimonials: (inputData?.testimonials && Array.isArray(inputData.testimonials) && inputData.testimonials.length > 0)
      ? inputData.testimonials
      : defaults.testimonials,
    contact: {
      email: inputData?.contact?.email && inputData.contact.email !== 'undefined'
        ? inputData.contact.email
        : defaults.contact.email,
      linkedin: inputData?.contact?.linkedin && inputData.contact.linkedin !== 'undefined'
        ? inputData.contact.linkedin
        : defaults.contact.linkedin,
      github: inputData?.contact?.github && inputData.contact.github !== 'undefined'
        ? inputData.contact.github
        : defaults.contact.github,
      callToAction: inputData?.contact?.callToAction && inputData.contact.callToAction !== 'undefined'
        ? inputData.contact.callToAction
        : defaults.contact.callToAction
    },
    seo: {
      title: inputData?.seo?.title || `${inputData?.hero?.name || defaults.hero.name} | Portfolio & Engineering Work`,
      description: inputData?.seo?.description || defaults.seo.description,
      keywords: (inputData?.seo?.keywords && Array.isArray(inputData.seo.keywords) && inputData.seo.keywords.length > 0)
        ? inputData.seo.keywords
        : defaults.seo.keywords,
      ogTitle: inputData?.seo?.ogTitle || `${inputData?.hero?.name || defaults.hero.name} — ${inputData?.hero?.title || defaults.hero.title}`,
      ogDescription: inputData?.seo?.ogDescription || defaults.seo.ogDescription
    }
  };

  const isDark = theme === 'cyber' || theme === 'dark';
  const isNeo = theme === 'neo';
  const isMinimal = theme === 'minimal';

  const bodyBg = isDark ? 'bg-slate-950 text-slate-100' : isNeo ? 'bg-amber-50 text-slate-900' : isMinimal ? 'bg-neutral-50 text-neutral-900' : 'bg-slate-50 text-slate-900';
  const cardBg = isDark ? 'bg-slate-900 border-slate-800 text-slate-100' : isNeo ? 'bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]' : isMinimal ? 'bg-white border-neutral-200' : 'bg-white border-slate-200 shadow-sm';
  const accentColor = isDark ? 'text-cyan-400' : isNeo ? 'text-blue-600' : isMinimal ? 'text-neutral-800' : 'text-blue-600';
  const accentBtn = isDark ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black' : isNeo ? 'bg-blue-600 hover:bg-blue-700 text-white font-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : isMinimal ? 'bg-neutral-900 hover:bg-neutral-800 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md';

  return `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${data.seo?.title || `${data.hero?.name} - Portfolio`}</title>
  <meta name="description" content="${data.seo?.description || ''}">
  <meta property="og:title" content="${data.seo?.ogTitle || data.hero?.name}">
  <meta property="og:description" content="${data.seo?.ogDescription || ''}">
  <meta name="keywords" content="${(data.seo?.keywords || []).join(', ')}">
  
  <!-- Fonts & Tailwind -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace']
          }
        }
      }
    }
  </script>
</head>
<body class="${bodyBg} font-sans antialiased selection:bg-blue-500 selection:text-white min-h-screen">

  <!-- NAVIGATION -->
  <header class="sticky top-0 z-50 backdrop-blur-md ${isDark ? 'bg-slate-950/85 border-b border-slate-800' : 'bg-white/85 border-b border-slate-200'}">
    <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
      <a href="#" class="text-xl font-black tracking-tight ${accentColor} flex items-center space-x-2">
        <span>${data.hero?.name}</span>
        <span class="text-xs px-2 py-0.5 rounded-full ${isDark ? 'bg-cyan-500/20 text-cyan-300' : 'bg-blue-100 text-blue-800'} font-bold">.dev</span>
      </a>
      <nav class="hidden md:flex items-center space-x-8 text-sm font-bold">
        <a href="#about" class="hover:${accentColor} transition-colors">About</a>
        <a href="#projects" class="hover:${accentColor} transition-colors">Projects</a>
        <a href="#skills" class="hover:${accentColor} transition-colors">Skills</a>
        <a href="#experience" class="hover:${accentColor} transition-colors">Experience</a>
        <a href="#contact" class="hover:${accentColor} transition-colors">Contact</a>
      </nav>
      <div>
        <a href="#contact" class="px-4 py-2 rounded-xl text-xs font-black transition-all ${accentBtn}">
          Get in Touch
        </a>
      </div>
    </div>
  </header>

  <main class="max-w-6xl mx-auto px-6 py-12 md:py-20 space-y-24">
    
    <!-- HERO SECTION -->
    <section class="space-y-6 pt-4 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-12">
      <div class="space-y-6 max-w-2xl">
        <div class="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold ${isDark ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'bg-emerald-100 text-emerald-800 border border-emerald-200'}">
          <span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
          <span>${data.hero?.availabilityBadge || 'Open for Opportunities'}</span>
        </div>

        <h1 class="text-4xl sm:text-6xl font-black tracking-tight leading-tight">
          Hi, I'm <span class="${accentColor}">${data.hero?.name}</span>
        </h1>

        <p class="text-xl sm:text-2xl font-bold ${isDark ? 'text-slate-300' : 'text-slate-700'}">
          ${data.hero?.title}
        </p>

        <p class="text-base leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}">
          ${data.hero?.tagline || data.hero?.summaryBio}
        </p>

        <div class="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
          <a href="#projects" class="px-6 py-3 rounded-xl text-sm font-black transition-all ${accentBtn}">
            View Featured Projects
          </a>
          <a href="${data.contact?.github || '#'}" target="_blank" rel="noreferrer" class="px-6 py-3 rounded-xl text-sm font-bold transition-all ${isDark ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-900'}">
            GitHub
          </a>
          <a href="${data.contact?.linkedin || '#'}" target="_blank" rel="noreferrer" class="px-6 py-3 rounded-xl text-sm font-bold transition-all ${isDark ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-900'}">
            LinkedIn
          </a>
        </div>
      </div>

      <!-- Quick Highlights Card -->
      <div class="w-full md:w-80 p-6 rounded-3xl border ${cardBg} space-y-4">
        <h3 class="text-xs font-black uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}">Direct Contact</h3>
        <p class="text-sm font-bold break-all">${data.contact?.email || 'email@example.com'}</p>
        <div class="pt-2 border-t ${isDark ? 'border-slate-800' : 'border-slate-100'} space-y-3">
          ${(data.about?.stats || []).slice(0, 2).map((s: any) => `
            <div>
              <div class="text-2xl font-black ${accentColor}">${s.value}</div>
              <div class="text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}">${s.label}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- ABOUT SECTION -->
    <section id="about" class="space-y-8 scroll-mt-24">
      <div class="space-y-2">
        <h2 class="text-xs font-black uppercase tracking-wider ${accentColor}">Background & Approach</h2>
        <h3 class="text-3xl font-black tracking-tight">Engineering Philosophy & Story</h3>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="md:col-span-2 space-y-4 text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}">
          <p>${data.about?.story || ''}</p>
          ${(data.about?.corePhilosophies && data.about.corePhilosophies.length > 0) ? `
            <div class="pt-4 space-y-3">
              <h4 class="text-sm font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}">Core Principles:</h4>
              <ul class="space-y-2">
                ${data.about.corePhilosophies.map((p: string) => `
                  <li class="flex items-start space-x-2 text-sm">
                    <span class="${accentColor} font-bold mt-0.5">✦</span>
                    <span>${p}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          ` : ''}
        </div>

        <div class="space-y-4">
          ${(data.about?.stats || []).map((stat: any) => `
            <div class="p-5 rounded-2xl border ${cardBg}">
              <div class="text-3xl font-black ${accentColor}">${stat.value}</div>
              <div class="text-sm font-bold mt-1">${stat.label}</div>
              <div class="text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mt-0.5">${stat.detail || ''}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- FEATURED PROJECTS -->
    <section id="projects" class="space-y-8 scroll-mt-24">
      <div class="space-y-2">
        <h2 class="text-xs font-black uppercase tracking-wider ${accentColor}">Featured Work</h2>
        <h3 class="text-3xl font-black tracking-tight">Production Systems & Projects</h3>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        ${(data.featuredProjects || []).map((project: any) => `
          <div class="p-6 md:p-8 rounded-3xl border ${cardBg} flex flex-col justify-between space-y-6">
            <div class="space-y-3">
              <div class="flex items-start justify-between gap-4">
                <div>
                  <h4 class="text-xl font-black tracking-tight">${project.title}</h4>
                  <p class="text-xs font-bold ${accentColor} mt-0.5">${project.subtitle || ''}</p>
                </div>
              </div>

              <p class="text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}">
                ${project.description}
              </p>

              ${project.metricImpact ? `
                <div class="p-3 rounded-xl ${isDark ? 'bg-cyan-950/40 border border-cyan-800 text-cyan-300' : 'bg-blue-50 border border-blue-200 text-blue-900'} text-xs font-bold">
                  <strong>Impact:</strong> ${project.metricImpact}
                </div>
              ` : ''}

              ${(project.architectureHighlights && project.architectureHighlights.length > 0) ? `
                <ul class="space-y-1.5 pt-2 text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}">
                  ${project.architectureHighlights.map((h: string) => `
                    <li class="flex items-start space-x-1.5">
                      <span class="${accentColor}">•</span>
                      <span>${h}</span>
                    </li>
                  `).join('')}
                </ul>
              ` : ''}
            </div>

            <div class="space-y-4 pt-4 border-t ${isDark ? 'border-slate-800' : 'border-slate-100'}">
              <div class="flex flex-wrap gap-1.5">
                ${(project.techStack || []).map((tech: string) => `
                  <span class="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-lg ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-800'}">
                    ${tech}
                  </span>
                `).join('')}
              </div>

              <div class="flex items-center space-x-3 pt-2">
                ${project.liveDemoUrl ? `
                  <a href="${project.liveDemoUrl}" target="_blank" rel="noreferrer" class="text-xs font-black ${accentColor} hover:underline">
                    Live Demo →
                  </a>
                ` : ''}
                ${project.githubUrl ? `
                  <a href="${project.githubUrl}" target="_blank" rel="noreferrer" class="text-xs font-bold ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'}">
                    Source Code
                  </a>
                ` : ''}
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- SKILLS MATRIX -->
    <section id="skills" class="space-y-8 scroll-mt-24">
      <div class="space-y-2">
        <h2 class="text-xs font-black uppercase tracking-wider ${accentColor}">Technical Competencies</h2>
        <h3 class="text-3xl font-black tracking-tight">Categorized Skills & Tooling</h3>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        ${(data.categorizedSkills || []).map((cat: any) => `
          <div class="p-6 rounded-3xl border ${cardBg} space-y-4">
            <h4 class="text-xs font-black uppercase tracking-wider ${accentColor}">${cat.category}</h4>
            <div class="flex flex-wrap gap-2">
              ${(cat.skills || []).map((sk: string) => `
                <span class="px-3 py-1.5 rounded-xl text-xs font-bold ${isDark ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-800'}">
                  ${sk}
                </span>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- EXPERIENCE & TIMELINE -->
    ${(data.experienceTimeline && data.experienceTimeline.length > 0) ? `
      <section id="experience" class="space-y-8 scroll-mt-24">
        <div class="space-y-2">
          <h2 class="text-xs font-black uppercase tracking-wider ${accentColor}">Career History</h2>
          <h3 class="text-3xl font-black tracking-tight">Experience & Milestones</h3>
        </div>

        <div class="space-y-6">
          ${data.experienceTimeline.map((item: any) => `
            <div class="p-6 md:p-8 rounded-3xl border ${cardBg} space-y-4">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 class="text-lg font-black">${item.role}</h4>
                  <p class="text-sm font-bold ${accentColor}">${item.company}</p>
                </div>
                <span class="text-xs font-mono font-bold px-3 py-1 rounded-full ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'} w-fit">
                  ${item.period}
                </span>
              </div>
              <ul class="space-y-2 text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}">
                ${(item.achievements || []).map((ach: string) => `
                  <li class="flex items-start space-x-2">
                    <span class="${accentColor} mt-1">▸</span>
                    <span>${ach}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </section>
    ` : ''}

    <!-- TESTIMONIALS -->
    ${(data.testimonials && data.testimonials.length > 0) ? `
      <section class="space-y-8">
        <div class="space-y-2">
          <h2 class="text-xs font-black uppercase tracking-wider ${accentColor}">Social Proof</h2>
          <h3 class="text-3xl font-black tracking-tight">Peer & Leadership Endorsements</h3>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${data.testimonials.map((t: any) => `
            <div class="p-6 md:p-8 rounded-3xl border ${cardBg} space-y-4">
              <p class="text-sm italic leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}">
                "${t.quote}"
              </p>
              <div class="pt-2 border-t ${isDark ? 'border-slate-800' : 'border-slate-100'}">
                <div class="text-sm font-black">${t.author}</div>
                <div class="text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}">${t.roleCompany}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    ` : ''}

    <!-- CONTACT CTA -->
    <section id="contact" class="p-8 md:p-12 rounded-3xl border ${isDark ? 'bg-gradient-to-r from-slate-900 to-indigo-950 border-slate-800' : 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white border-blue-500'} text-center space-y-6">
      <h3 class="text-3xl sm:text-4xl font-black tracking-tight ${isDark ? 'text-white' : 'text-white'}">
        Let's Build Something Exceptional Together
      </h3>
      <p class="max-w-2xl mx-auto text-sm sm:text-base ${isDark ? 'text-slate-300' : 'text-blue-100'} leading-relaxed">
        ${data.contact?.callToAction || 'Available for full-time engineering roles, technical architecture contracts, and select advisory.'}
      </p>

      <div class="flex flex-wrap items-center justify-center gap-4 pt-4">
        <a href="mailto:${data.contact?.email}" class="px-8 py-3.5 rounded-2xl text-sm font-black transition-all ${isDark ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950' : 'bg-white hover:bg-slate-100 text-blue-900 shadow-lg'}">
          Email Me: ${data.contact?.email}
        </a>
        <a href="${data.contact?.linkedin || '#'}" target="_blank" rel="noreferrer" class="px-6 py-3.5 rounded-2xl text-sm font-bold transition-all ${isDark ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-blue-800/80 hover:bg-blue-800 text-white'}">
          Connect on LinkedIn
        </a>
      </div>
    </section>

  </main>

  <!-- FOOTER -->
  <footer class="py-8 border-t ${isDark ? 'border-slate-800 text-slate-500' : 'border-slate-200 text-slate-600'} text-center text-xs">
    <div class="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p>© ${new Date().getFullYear()} ${data.hero?.name}. All rights reserved.</p>
      <p class="text-[11px] opacity-75">Built with CareerPlus AI Portfolio Website Engine</p>
    </div>
  </footer>

</body>
</html>`;
}
