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

function escapeHtml(str: any): string {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function groupSkillsHonest(skills: string[]): Array<{ category: string; skills: string[] }> {
  const clean = Array.from(new Set((skills || []).map((s) => String(s || '').trim()).filter(Boolean)));
  if (clean.length === 0) return [];
  const groups: Record<string, string[]> = {
    'Languages & Databases': [],
    'Frontend & UI': [],
    'Backend & Cloud': [],
    'Tools & Other Skills': [],
  };
  for (const s of clean) {
    const l = s.toLowerCase();
    if (/^(python|javascript|typescript|java|c\+\+|c#|c|go|rust|php|ruby|sql|postgresql|mysql|sqlite|mongodb|redis|bash)$/.test(l)) {
      groups['Languages & Databases'].push(s);
    } else if (/^(html|css|react|next\.js|vue\.js|angular|tailwind|bootstrap|redux|sass|figma)/.test(l)) {
      groups['Frontend & UI'].push(s);
    } else if (/^(node\.js|express|django|flask|fastapi|spring|rest|graphql|docker|kubernetes|aws|gcp|azure|ci\/cd|terraform)/.test(l)) {
      groups['Backend & Cloud'].push(s);
    } else {
      groups['Tools & Other Skills'].push(s);
    }
  }
  return Object.entries(groups)
    .filter(([, list]) => list.length > 0)
    .map(([category, list]) => ({ category, skills: list }));
}

export function generateDefaultPortfolioData(params: GeneratePortfolioRequest) {
  const ext = params.resumeDetails || {};
  const name = String(params.candidateName || ext.candidateName || 'Candidate Name').trim();
  const role = String(params.targetRole || ext.currentRole || '').trim() || 'Add Your Target Role';
  const email = String(params.email || ext.email || '').trim();
  const github = String(params.github || ext.github || '').trim();
  const linkedin = String(params.linkedin || ext.linkedin || '').trim();
  const exp = String(params.experienceLevel || ext.yearsExperience || '').trim();

  const rawSkills: string[] = Array.isArray(params.skills) && params.skills.length > 0
    ? params.skills
    : (Array.isArray(ext.detectedSkills) ? ext.detectedSkills : []);
  const uniqueSkills = Array.from(new Set(rawSkills.map((s) => String(s || '').trim()).filter(Boolean)));

  // Only include projects actually supplied by the user (never invent fake projects/metrics)
  const suppliedProjects = Array.isArray(params.projects)
    ? params.projects.filter((p) => p && p.title && String(p.title).trim())
    : [];

  const summaryBio = String(params.bio || ext.summaryBio || '').trim() ||
    (uniqueSkills.length > 0
      ? `${role} skilled in ${uniqueSkills.slice(0, 6).join(', ')}. Review and personalize this summary before publishing.`
      : `Add a short summary about your background, skills, and goals.`);

  const stats: Array<{ label: string; value: string; detail: string }> = [];
  if (exp) {
    stats.push({ label: 'Experience Level', value: exp, detail: 'From your resume/profile' });
  }
  if (uniqueSkills.length > 0) {
    stats.push({ label: 'Verified Skills Listed', value: String(uniqueSkills.length), detail: 'Extracted from your resume' });
  }
  if (suppliedProjects.length > 0) {
    stats.push({ label: 'Projects Listed', value: String(suppliedProjects.length), detail: 'Added by you' });
  }

  return {
    hero: {
      name,
      title: role,
      tagline: uniqueSkills.length > 0
        ? `Building with ${uniqueSkills.slice(0, 5).join(', ')}.`
        : 'Add a brief tagline describing what you build and what roles you are targeting.',
      availabilityBadge: 'Open to Opportunities',
      summaryBio,
    },
    about: {
      story: summaryBio,
      stats,
      corePhilosophies: [],
    },
    featuredProjects: suppliedProjects.map((p: any) => ({
      title: String(p.title || '').trim(),
      subtitle: String(p.subtitle || '').trim(),
      description: String(p.description || '').trim(),
      architectureHighlights: Array.isArray(p.architectureHighlights) ? p.architectureHighlights.filter(Boolean) : [],
      techStack: Array.isArray(p.techStack) ? p.techStack.filter(Boolean) : [],
      liveDemoUrl: String(p.liveDemoUrl || '').trim(),
      githubUrl: String(p.githubUrl || '').trim(),
      metricImpact: String(p.metricImpact || '').trim(),
    })),
    categorizedSkills: groupSkillsHonest(uniqueSkills),
    experienceTimeline: [],
    testimonials: [],
    contact: {
      email,
      linkedin,
      github,
      callToAction: 'Interested in collaborating or discussing opportunities? Feel free to get in touch.',
    },
    seo: {
      title: `${name} | ${role} Portfolio`,
      description: summaryBio.slice(0, 155),
      keywords: uniqueSkills,
      ogTitle: `${name} — ${role}`,
      ogDescription: summaryBio.slice(0, 155),
    },
  };
}

export function generateStandaloneHtml(inputData: any, theme: string = 'modern'): string {
  const data = {
    hero: {
      name: String(inputData?.hero?.name || 'Candidate Name').trim(),
      title: String(inputData?.hero?.title || '').trim(),
      availabilityBadge: String(inputData?.hero?.availabilityBadge || 'Open to Opportunities').trim(),
      tagline: String(inputData?.hero?.tagline || '').trim(),
      summaryBio: String(inputData?.hero?.summaryBio || '').trim(),
    },
    about: {
      story: String(inputData?.about?.story || '').trim(),
      stats: Array.isArray(inputData?.about?.stats) ? inputData.about.stats.filter((s: any) => s && s.label && s.value) : [],
      corePhilosophies: Array.isArray(inputData?.about?.corePhilosophies) ? inputData.about.corePhilosophies.filter(Boolean) : [],
    },
    featuredProjects: Array.isArray(inputData?.featuredProjects)
      ? inputData.featuredProjects.filter((p: any) => p && p.title)
      : [],
    categorizedSkills: Array.isArray(inputData?.categorizedSkills)
      ? inputData.categorizedSkills.filter((c: any) => c && c.category && Array.isArray(c.skills) && c.skills.length > 0)
      : [],
    experienceTimeline: Array.isArray(inputData?.experienceTimeline)
      ? inputData.experienceTimeline.filter((item: any) => item && (item.role || item.company))
      : [],
    testimonials: Array.isArray(inputData?.testimonials)
      ? inputData.testimonials.filter((t: any) => t && t.quote && t.author)
      : [],
    contact: {
      email: String(inputData?.contact?.email || '').trim(),
      linkedin: String(inputData?.contact?.linkedin || '').trim(),
      github: String(inputData?.contact?.github || '').trim(),
      callToAction: String(inputData?.contact?.callToAction || 'Feel free to reach out to discuss opportunities or collaborations.').trim(),
    },
    seo: {
      title: String(inputData?.seo?.title || `${inputData?.hero?.name || 'Candidate'} | Portfolio`).trim(),
      description: String(inputData?.seo?.description || inputData?.hero?.summaryBio || '').trim(),
      keywords: Array.isArray(inputData?.seo?.keywords) ? inputData.seo.keywords.filter(Boolean) : [],
      ogTitle: String(inputData?.seo?.ogTitle || inputData?.hero?.name || 'Portfolio').trim(),
      ogDescription: String(inputData?.seo?.ogDescription || inputData?.hero?.summaryBio || '').trim(),
    },
  };

  const isDark = theme === 'cyber' || theme === 'dark';
  const isNeo = theme === 'neo';
  const isMinimal = theme === 'minimal';

  const bodyBg = isDark ? 'bg-slate-950 text-slate-100' : isNeo ? 'bg-amber-50 text-slate-900' : isMinimal ? 'bg-neutral-50 text-neutral-900' : 'bg-slate-50 text-slate-900';
  const cardBg = isDark ? 'bg-slate-900 border-slate-800 text-slate-100' : isNeo ? 'bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]' : isMinimal ? 'bg-white border-neutral-200' : 'bg-white border-slate-200 shadow-sm';
  const accentColor = isDark ? 'text-cyan-400' : isNeo ? 'text-blue-600' : isMinimal ? 'text-neutral-800' : 'text-blue-600';
  const accentBtn = isDark ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black' : isNeo ? 'bg-blue-600 hover:bg-blue-700 text-white font-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : isMinimal ? 'bg-neutral-900 hover:bg-neutral-800 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md';

  const hasContactLinks = Boolean(data.contact.email || data.contact.github || data.contact.linkedin);

  return `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(data.seo.title)}</title>
  <meta name="description" content="${escapeHtml(data.seo.description)}">
  <meta property="og:title" content="${escapeHtml(data.seo.ogTitle)}">
  <meta property="og:description" content="${escapeHtml(data.seo.ogDescription)}">
  <meta name="keywords" content="${escapeHtml(data.seo.keywords.join(', '))}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="${bodyBg} font-sans antialiased min-h-screen">

  <header class="sticky top-0 z-50 backdrop-blur-md ${isDark ? 'bg-slate-950/85 border-b border-slate-800' : 'bg-white/85 border-b border-slate-200'}">
    <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
      <a href="#" class="text-xl font-black tracking-tight ${accentColor}">
        ${escapeHtml(data.hero.name)}
      </a>
      <nav class="hidden md:flex items-center space-x-8 text-sm font-bold">
        ${data.about.story ? '<a href="#about" class="hover:opacity-80">About</a>' : ''}
        ${data.featuredProjects.length > 0 ? '<a href="#projects" class="hover:opacity-80">Projects</a>' : ''}
        ${data.categorizedSkills.length > 0 ? '<a href="#skills" class="hover:opacity-80">Skills</a>' : ''}
        ${data.experienceTimeline.length > 0 ? '<a href="#experience" class="hover:opacity-80">Experience</a>' : ''}
        <a href="#contact" class="hover:opacity-80">Contact</a>
      </nav>
      <a href="#contact" class="px-4 py-2 rounded-xl text-xs font-black transition-all ${accentBtn}">
        Get in Touch
      </a>
    </div>
  </header>

  <main class="max-w-6xl mx-auto px-6 py-12 md:py-20 space-y-20">
    <section class="space-y-6 pt-4 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-12">
      <div class="space-y-5 max-w-2xl">
        <div class="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold ${isDark ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'bg-emerald-100 text-emerald-800 border border-emerald-200'}">
          <span>${escapeHtml(data.hero.availabilityBadge)}</span>
        </div>
        <h1 class="text-4xl sm:text-6xl font-black tracking-tight leading-tight">
          Hi, I'm <span class="${accentColor}">${escapeHtml(data.hero.name)}</span>
        </h1>
        ${data.hero.title ? `<p class="text-xl sm:text-2xl font-bold ${isDark ? 'text-slate-300' : 'text-slate-700'}">${escapeHtml(data.hero.title)}</p>` : ''}
        ${data.hero.tagline ? `<p class="text-base leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}">${escapeHtml(data.hero.tagline)}</p>` : ''}
        <div class="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
          ${data.featuredProjects.length > 0 ? `<a href="#projects" class="px-6 py-3 rounded-xl text-sm font-black transition-all ${accentBtn}">View Projects</a>` : ''}
          ${data.contact.github ? `<a href="${escapeHtml(data.contact.github)}" target="_blank" rel="noreferrer" class="px-6 py-3 rounded-xl text-sm font-bold transition-all ${isDark ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-900'}">GitHub</a>` : ''}
          ${data.contact.linkedin ? `<a href="${escapeHtml(data.contact.linkedin)}" target="_blank" rel="noreferrer" class="px-6 py-3 rounded-xl text-sm font-bold transition-all ${isDark ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-900'}">LinkedIn</a>` : ''}
        </div>
      </div>

      ${(data.contact.email || data.about.stats.length > 0) ? `
      <div class="w-full md:w-80 p-6 rounded-3xl border ${cardBg} space-y-4">
        ${data.contact.email ? `<h3 class="text-xs font-black uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}">Direct Contact</h3><p class="text-sm font-bold break-all">${escapeHtml(data.contact.email)}</p>` : ''}
        ${data.about.stats.length > 0 ? `
        <div class="${data.contact.email ? `pt-2 border-t ${isDark ? 'border-slate-800' : 'border-slate-100'}` : ''} space-y-3">
          ${data.about.stats.slice(0, 3).map((s: any) => `
            <div>
              <div class="text-2xl font-black ${accentColor}">${escapeHtml(s.value)}</div>
              <div class="text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}">${escapeHtml(s.label)}</div>
            </div>
          `).join('')}
        </div>` : ''}
      </div>` : ''}
    </section>

    ${data.about.story ? `
    <section id="about" class="space-y-6 scroll-mt-24">
      <div class="space-y-2">
        <h2 class="text-xs font-black uppercase tracking-wider ${accentColor}">About</h2>
        <h3 class="text-3xl font-black tracking-tight">Background &amp; Focus</h3>
      </div>
      <div class="p-6 md:p-8 rounded-3xl border ${cardBg} space-y-4 text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}">
        <p>${escapeHtml(data.about.story)}</p>
        ${data.about.corePhilosophies.length > 0 ? `
          <ul class="space-y-2 pt-2">
            ${data.about.corePhilosophies.map((p: string) => `<li class="flex items-start space-x-2 text-sm"><span class="${accentColor} font-bold">✦</span><span>${escapeHtml(p)}</span></li>`).join('')}
          </ul>
        ` : ''}
      </div>
    </section>` : ''}

    ${data.featuredProjects.length > 0 ? `
    <section id="projects" class="space-y-8 scroll-mt-24">
      <div class="space-y-2">
        <h2 class="text-xs font-black uppercase tracking-wider ${accentColor}">Projects</h2>
        <h3 class="text-3xl font-black tracking-tight">Selected Work</h3>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        ${data.featuredProjects.map((project: any) => `
          <div class="p-6 md:p-8 rounded-3xl border ${cardBg} flex flex-col justify-between space-y-6">
            <div class="space-y-3">
              <h4 class="text-xl font-black tracking-tight">${escapeHtml(project.title)}</h4>
              ${project.subtitle ? `<p class="text-xs font-bold ${accentColor}">${escapeHtml(project.subtitle)}</p>` : ''}
              ${project.description ? `<p class="text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}">${escapeHtml(project.description)}</p>` : ''}
              ${project.metricImpact ? `<div class="p-3 rounded-xl ${isDark ? 'bg-cyan-950/40 border border-cyan-800 text-cyan-300' : 'bg-blue-50 border border-blue-200 text-blue-900'} text-xs font-bold"><strong>Impact:</strong> ${escapeHtml(project.metricImpact)}</div>` : ''}
              ${(project.architectureHighlights && project.architectureHighlights.length > 0) ? `
                <ul class="space-y-1.5 pt-2 text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}">
                  ${project.architectureHighlights.map((h: string) => `<li class="flex items-start space-x-1.5"><span class="${accentColor}">•</span><span>${escapeHtml(h)}</span></li>`).join('')}
                </ul>` : ''}
            </div>
            <div class="space-y-4 pt-4 border-t ${isDark ? 'border-slate-800' : 'border-slate-100'}">
              ${(project.techStack && project.techStack.length > 0) ? `
                <div class="flex flex-wrap gap-1.5">
                  ${project.techStack.map((tech: string) => `<span class="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-lg ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-800'}">${escapeHtml(tech)}</span>`).join('')}
                </div>` : ''}
              <div class="flex items-center space-x-3 pt-2">
                ${project.liveDemoUrl ? `<a href="${escapeHtml(project.liveDemoUrl)}" target="_blank" rel="noreferrer" class="text-xs font-black ${accentColor} hover:underline">Live Demo →</a>` : ''}
                ${project.githubUrl ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noreferrer" class="text-xs font-bold ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'}">Source Code</a>` : ''}
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>` : ''}

    ${data.categorizedSkills.length > 0 ? `
    <section id="skills" class="space-y-8 scroll-mt-24">
      <div class="space-y-2">
        <h2 class="text-xs font-black uppercase tracking-wider ${accentColor}">Skills</h2>
        <h3 class="text-3xl font-black tracking-tight">Technical Skills</h3>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        ${data.categorizedSkills.map((cat: any) => `
          <div class="p-6 rounded-3xl border ${cardBg} space-y-4">
            <h4 class="text-xs font-black uppercase tracking-wider ${accentColor}">${escapeHtml(cat.category)}</h4>
            <div class="flex flex-wrap gap-2">
              ${(cat.skills || []).map((sk: string) => `<span class="px-3 py-1.5 rounded-xl text-xs font-bold ${isDark ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-800'}">${escapeHtml(sk)}</span>`).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </section>` : ''}

    ${data.experienceTimeline.length > 0 ? `
    <section id="experience" class="space-y-8 scroll-mt-24">
      <div class="space-y-2">
        <h2 class="text-xs font-black uppercase tracking-wider ${accentColor}">Experience</h2>
        <h3 class="text-3xl font-black tracking-tight">Experience &amp; Roles</h3>
      </div>
      <div class="space-y-6">
        ${data.experienceTimeline.map((item: any) => `
          <div class="p-6 md:p-8 rounded-3xl border ${cardBg} space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 class="text-lg font-black">${escapeHtml(item.role)}</h4>
                <p class="text-sm font-bold ${accentColor}">${escapeHtml(item.company)}</p>
              </div>
              ${item.period ? `<span class="text-xs font-mono font-bold px-3 py-1 rounded-full ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'} w-fit">${escapeHtml(item.period)}</span>` : ''}
            </div>
            ${(item.achievements && item.achievements.length > 0) ? `
              <ul class="space-y-2 text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}">
                ${item.achievements.map((ach: string) => `<li class="flex items-start space-x-2"><span class="${accentColor} mt-1">▸</span><span>${escapeHtml(ach)}</span></li>`).join('')}
              </ul>` : ''}
          </div>
        `).join('')}
      </div>
    </section>` : ''}

    ${data.testimonials.length > 0 ? `
    <section class="space-y-8">
      <div class="space-y-2">
        <h2 class="text-xs font-black uppercase tracking-wider ${accentColor}">Testimonials</h2>
        <h3 class="text-3xl font-black tracking-tight">Recommendations</h3>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        ${data.testimonials.map((t: any) => `
          <div class="p-6 md:p-8 rounded-3xl border ${cardBg} space-y-4">
            <p class="text-sm italic leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}">"${escapeHtml(t.quote)}"</p>
            <div class="pt-2 border-t ${isDark ? 'border-slate-800' : 'border-slate-100'}">
              <div class="text-sm font-black">${escapeHtml(t.author)}</div>
              ${t.roleCompany ? `<div class="text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}">${escapeHtml(t.roleCompany)}</div>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </section>` : ''}

    <section id="contact" class="p-8 md:p-12 rounded-3xl border ${isDark ? 'bg-gradient-to-r from-slate-900 to-indigo-950 border-slate-800' : 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white border-blue-500'} text-center space-y-6">
      <h3 class="text-3xl sm:text-4xl font-black tracking-tight text-white">Let's Connect</h3>
      <p class="max-w-2xl mx-auto text-sm sm:text-base ${isDark ? 'text-slate-300' : 'text-blue-100'} leading-relaxed">${escapeHtml(data.contact.callToAction)}</p>
      ${hasContactLinks ? `
      <div class="flex flex-wrap items-center justify-center gap-4 pt-4">
        ${data.contact.email ? `<a href="mailto:${escapeHtml(data.contact.email)}" class="px-8 py-3.5 rounded-2xl text-sm font-black transition-all ${isDark ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950' : 'bg-white hover:bg-slate-100 text-blue-900 shadow-lg'}">Email: ${escapeHtml(data.contact.email)}</a>` : ''}
        ${data.contact.linkedin ? `<a href="${escapeHtml(data.contact.linkedin)}" target="_blank" rel="noreferrer" class="px-6 py-3.5 rounded-2xl text-sm font-bold transition-all ${isDark ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-blue-800/80 hover:bg-blue-800 text-white'}">LinkedIn</a>` : ''}
        ${data.contact.github ? `<a href="${escapeHtml(data.contact.github)}" target="_blank" rel="noreferrer" class="px-6 py-3.5 rounded-2xl text-sm font-bold transition-all ${isDark ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-blue-800/80 hover:bg-blue-800 text-white'}">GitHub</a>` : ''}
      </div>` : ''}
    </section>
  </main>

  <footer class="py-8 border-t ${isDark ? 'border-slate-800 text-slate-500' : 'border-slate-200 text-slate-600'} text-center text-xs">
    <div class="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p>© ${new Date().getFullYear()} ${escapeHtml(data.hero.name)}.</p>
      <p class="text-[11px] opacity-75">Built with CareerPlus+ AI Resume Analyzer</p>
    </div>
  </footer>

</body>
</html>`;
}
