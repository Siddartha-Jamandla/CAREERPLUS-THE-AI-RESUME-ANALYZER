import React, { useState, useEffect } from 'react';
import {
  Globe,
  Layout,
  Sparkles,
  Download,
  ExternalLink,
  Copy,
  Check,
  Eye,
  Code,
  Share2,
  FileText,
  User,
  Briefcase,
  FolderGit2,
  Award,
  Terminal,
  Palette,
  Smartphone,
  Tablet,
  Monitor,
  CheckCircle2,
  Search,
  Settings,
  RefreshCw,
  Edit3,
  Mail,
  Linkedin,
  Github,
  ChevronRight,
  Sliders,
  AlertCircle,
  Zap,
  ArrowUpRight,
  QrCode,
  Send,
  MessageSquare
} from 'lucide-react';
import { ResumeAnalysisResult, UserProfile, AiGeneratedPortfolio } from '../types';

interface PortfolioGeneratorProps {
  analysisData?: ResumeAnalysisResult | null;
  currentUser?: UserProfile | null;
  targetRole?: string;
  onNavigateBack?: () => void;
}

export const PortfolioGenerator: React.FC<PortfolioGeneratorProps> = ({
  analysisData,
  currentUser,
  targetRole,
  onNavigateBack
}) => {
  // Candidate identity derivation strictly from analyzed resume first, then current user (no hardcoded owner data)
  const hasResumeCandidate = Boolean(analysisData?.extractedDetails?.candidateName?.trim());
  const resolvedName = analysisData?.extractedDetails?.candidateName?.trim() || currentUser?.name?.trim() || 'Your Name';
  const resolvedRole = targetRole?.trim() || analysisData?.extractedDetails?.currentRole?.trim() || currentUser?.targetRole?.trim() || 'Your Target Role';
  const resolvedEmail = hasResumeCandidate
    ? (analysisData?.extractedDetails?.email || '')
    : (analysisData?.extractedDetails?.email || currentUser?.email || '');
  const resolvedGithub = hasResumeCandidate
    ? (analysisData?.extractedDetails?.github || '')
    : (analysisData?.extractedDetails?.github || currentUser?.githubUrl || '');
  const resolvedLinkedin = hasResumeCandidate
    ? (analysisData?.extractedDetails?.linkedin || '')
    : (analysisData?.extractedDetails?.linkedin || currentUser?.linkedinUrl || '');
  const resolvedExp = analysisData?.extractedDetails?.yearsExperience || currentUser?.yearsOfExperience || '';
  const resolvedSkills: string[] = Array.from(
    new Set<string>(
      ((analysisData?.extractedDetails?.detectedSkills || currentUser?.skills || []) as unknown[])
        .map((s) => String(s || '').trim())
        .filter(Boolean)
    )
  );

  const buildHonestInitialPortfolio = (): AiGeneratedPortfolio => {
    const bioText = analysisData?.extractedDetails?.summaryBio || currentUser?.bio || '';
    const stats = [];
    if (resolvedExp) stats.push({ label: 'Experience Level', value: resolvedExp, detail: 'From your resume/profile' });
    if (resolvedSkills.length > 0) stats.push({ label: 'Skills Listed', value: String(resolvedSkills.length), detail: 'Extracted from your resume' });
    const groupedSkills = (() => {
      if (resolvedSkills.length === 0) return [];
      const groups: Record<string, string[]> = {
        'Languages & Databases': [],
        'Frontend & UI': [],
        'Backend & Cloud': [],
        'Tools & Other Skills': [],
      };
      for (const s of resolvedSkills) {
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
        .map(([category, skills]) => ({ category, skills }));
    })();

    return {
      hero: {
        name: resolvedName || 'Your Name',
        title: resolvedRole || 'Your Target Role',
        tagline: resolvedSkills.length > 0
          ? `Building projects with ${resolvedSkills.slice(0, 5).join(', ')}.`
          : 'Add a short tagline describing your focus and goals.',
        availabilityBadge: 'Open to Opportunities',
        summaryBio: bioText || 'Add your real summary bio here. Only include facts and achievements that are true.'
      },
      about: {
        story: bioText || '',
        stats,
        corePhilosophies: []
      },
      featuredProjects: [],
      categorizedSkills: groupedSkills,
      experienceTimeline: [],
      testimonials: [],
      contact: {
        email: resolvedEmail,
        linkedin: resolvedLinkedin,
        github: resolvedGithub,
        callToAction: 'Feel free to reach out to discuss opportunities or collaborations.'
      },
      seo: {
        title: `${resolvedName || 'Candidate'} | ${resolvedRole || 'Developer'} Portfolio`,
        description: bioText || `Portfolio for ${resolvedName || 'Candidate'}.`,
        keywords: resolvedSkills,
        ogTitle: `${resolvedName || 'Candidate'} — ${resolvedRole || 'Portfolio'}`,
        ogDescription: bioText || `Portfolio for ${resolvedName || 'Candidate'}.`
      }
    };
  };

  const defaultSlug = (resolvedName || 'my-portfolio')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'my-portfolio';

  const [activeTheme, setActiveTheme] = useState<'modern' | 'minimal' | 'neo' | 'cyber'>('modern');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [activeTab, setActiveTab] = useState<'preview' | 'edit' | 'seo' | 'code' | 'deploy'>('preview');
  const [hasReviewedContent, setHasReviewedContent] = useState<boolean>(false);

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationStep, setGenerationStep] = useState<string>('');
  const [statusNotice, setStatusNotice] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Live Cloud Deployment & URL Sharing State
  const [deployedSlug, setDeployedSlug] = useState<string>(defaultSlug);
  const [customSlugInput, setCustomSlugInput] = useState<string>(defaultSlug);
  const [isDeploying, setIsDeploying] = useState<boolean>(false);
  const [isDeployed, setIsDeployed] = useState<boolean>(false);
  const [deployedFullUrl, setDeployedFullUrl] = useState<string>('');
  const [viewCount, setViewCount] = useState<number>(0);
  const [showQrCode, setShowQrCode] = useState<boolean>(false);

  // Focus and tone customization options
  const [selectedFocus, setSelectedFocus] = useState<string>(resolvedRole || 'Software Development');
  const [selectedTone, setSelectedTone] = useState<string>('clear-and-honest');
  const [customBioPrompt, setCustomBioPrompt] = useState<string>(
    analysisData?.extractedDetails?.summaryBio || currentUser?.bio || ''
  );

  // Initial portfolio data model derived strictly from candidate data
  const [portfolio, setPortfolio] = useState<AiGeneratedPortfolio>(() => buildHonestInitialPortfolio());

  // Re-sync portfolio whenever analyzed resume data or user profile changes
  useEffect(() => {
    const updated = buildHonestInitialPortfolio();
    setPortfolio(updated);
    setHasReviewedContent(false);
    setCustomSlugInput(defaultSlug);
    setDeployedSlug(defaultSlug);
  }, [
    analysisData?.extractedDetails?.candidateName,
    analysisData?.extractedDetails?.email,
    analysisData?.extractedDetails?.currentRole,
    currentUser?.name,
    currentUser?.email,
    currentUser?.targetRole,
    targetRole
  ]);

  // AI Portfolio Generation Handler
  const handleGeneratePortfolioWithAi = async () => {
    setIsGenerating(true);
    setGenerationStep('Analyzing candidate profile & engineering achievements...');
    setStatusNotice(null);

    try {
      const timer1 = setTimeout(() => setGenerationStep('Synthesizing production projects & architectural highlights...'), 1200);
      const timer2 = setTimeout(() => setGenerationStep('Formulating technical skills matrix & SEO meta tags...'), 2400);
      const timer3 = setTimeout(() => setGenerationStep('Compiling self-contained, responsive web portfolio...'), 3600);

      const response = await fetch('/api/generate-portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          candidateName: portfolio.hero.name,
          targetRole: portfolio.hero.title,
          experienceLevel: resolvedExp,
          bio: customBioPrompt,
          skills: portfolio.categorizedSkills.flatMap(c => c.skills),
          projects: portfolio.featuredProjects,
          theme: activeTheme,
          tone: selectedTone,
          email: portfolio.contact.email,
          linkedin: portfolio.contact.linkedin,
          github: portfolio.contact.github,
          resumeDetails: analysisData?.extractedDetails
        })
      });

      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);

      if (!response.ok) {
        throw new Error('Server returned an error generating portfolio.');
      }

      const data: AiGeneratedPortfolio = await response.json();
      setPortfolio(data);
      setStatusNotice({
        type: 'success',
        message: 'AI Portfolio Website successfully generated! Review the live preview below or export the code.'
      });
    } catch (err: any) {
      console.error('Error generating portfolio:', err);
      setStatusNotice({
        type: 'error',
        message: err.message || 'Unable to connect to AI generation engine. Default portfolio loaded.'
      });
    } finally {
      setIsGenerating(false);
      setGenerationStep('');
    }
  };

  // Standalone HTML code calculation
  const getCompiledHtml = (): string => {
    if (portfolio.standaloneHtml) return portfolio.standaloneHtml;
    // Fallback basic template if standaloneHtml is not present
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${portfolio.seo.title}</title>
  <meta name="description" content="${portfolio.seo.description}">
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-900 text-white p-8">
  <h1 class="text-4xl font-bold">${portfolio.hero.name}</h1>
  <p class="text-xl text-blue-400 mt-2">${portfolio.hero.title}</p>
  <p class="mt-4 text-slate-300">${portfolio.hero.tagline}</p>
</body>
</html>`;
  };

  // Check if user's portfolio was already deployed
  useEffect(() => {
    const slugToCheck = defaultSlug;
    if (slugToCheck) {
      fetch(`/api/portfolio-status/${slugToCheck}`)
        .then(res => res.ok ? res.json() : null)
        .then(data => {
          if (data && data.success) {
            setIsDeployed(true);
            setDeployedSlug(data.slug);
            setCustomSlugInput(data.slug);
            setDeployedFullUrl(data.fullUrl || `${window.location.origin}/p/${data.slug}`);
            setViewCount(data.viewCount || 0);
          }
        })
        .catch(() => {});
    }
  }, [defaultSlug]);

  const getLiveUrl = (): string => {
    if (deployedFullUrl) return deployedFullUrl;
    const slug = deployedSlug || defaultSlug;
    return `${window.location.origin}/p/${slug}`;
  };

  // Deploy / Publish Portfolio to live URL (blocked until user confirms review)
  const handleDeployPortfolio = async () => {
    if (!hasReviewedContent) {
      setActiveTab('deploy');
      setStatusNotice({
        type: 'error',
        message: 'Please review your portfolio content and check the confirmation box before deploying.'
      });
      return;
    }
    setIsDeploying(true);
    setStatusNotice(null);
    try {
      const htmlContent = getCompiledHtml();
      const targetSlug = customSlugInput.trim() || deployedSlug || defaultSlug;
      const response = await fetch('/api/deploy-portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          portfolioData: portfolio,
          html: htmlContent,
          customSlug: targetSlug,
          candidateName: portfolio.hero.name,
          targetRole: portfolio.hero.title,
          theme: activeTheme,
          userEmail: currentUser?.email
        })
      });

      if (!response.ok) {
        throw new Error('Failed to deploy portfolio to public URL.');
      }

      const data = await response.json();
      setDeployedSlug(data.slug);
      setCustomSlugInput(data.slug);
      setDeployedFullUrl(data.fullUrl || `${window.location.origin}/p/${data.slug}`);
      setViewCount(data.viewCount || 0);
      setIsDeployed(true);
      setStatusNotice({
        type: 'success',
        message: `🚀 Live portfolio deployed! Anyone on the web can now visit your personal site at ${data.fullUrl || `${window.location.origin}/p/${data.slug}`}`
      });
    } catch (err: any) {
      console.error('Error deploying portfolio:', err);
      setStatusNotice({
        type: 'error',
        message: err.message || 'Error deploying portfolio website.'
      });
    } finally {
      setIsDeploying(false);
    }
  };

  // Social Share Handlers
  const handleShareLinkedIn = () => {
    const liveUrl = getLiveUrl();
    const text = `I'm thrilled to share my live software engineering & architecture portfolio: ${liveUrl}\n\nBuilt with modern systems design and deployed with CareerPlus+ AI Resume Analyzer.`;
    window.open(`https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleShareTwitter = () => {
    const liveUrl = getLiveUrl();
    const text = `Check out my new developer portfolio and technical projects: ${liveUrl}`;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleShareWhatsApp = () => {
    const liveUrl = getLiveUrl();
    const text = `Hi, take a look at my portfolio website: ${liveUrl}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleShareEmail = () => {
    const liveUrl = getLiveUrl();
    const subject = `${portfolio.hero.name} — Technical Portfolio & Architecture Projects`;
    const body = `Hi,\n\nI would love to share my portfolio website highlighting my technical projects, architecture experience, and background:\n\n${liveUrl}\n\nBest regards,\n${portfolio.hero.name}`;
    window.open(`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank');
  };

  // Download Standalone HTML index.html
  const handleDownloadHtml = () => {
    try {
      const htmlContent = getCompiledHtml();
      const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `index.html`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setStatusNotice({
        type: 'success',
        message: 'Downloaded standalone index.html! Ready to upload to GitHub Pages, Netlify, or Vercel with zero build step.'
      });
    } catch (e: any) {
      setStatusNotice({ type: 'error', message: 'Failed to trigger file download.' });
    }
  };

  // Open in New Window
  const handleOpenLiveTab = () => {
    const liveUrl = getLiveUrl();
    window.open(liveUrl, '_blank');
    if (!isDeployed) {
      handleDeployPortfolio();
    }
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // Dynamic preview styling
  const isCyber = activeTheme === 'cyber';
  const isNeo = activeTheme === 'neo';
  const isMinimal = activeTheme === 'minimal';

  const previewFrameBg = isCyber
    ? 'bg-slate-950 text-slate-100'
    : isNeo
    ? 'bg-amber-50 text-slate-950 font-sans'
    : isMinimal
    ? 'bg-neutral-50 text-neutral-900 font-serif'
    : 'bg-white text-slate-900 font-sans';

  const previewAccentColor = isCyber
    ? 'text-cyan-400'
    : isNeo
    ? 'text-blue-600'
    : isMinimal
    ? 'text-neutral-800'
    : 'text-blue-600';

  const previewCardBg = isCyber
    ? 'bg-slate-900/90 border-slate-800'
    : isNeo
    ? 'bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
    : isMinimal
    ? 'bg-white border-neutral-200'
    : 'bg-slate-50 border-slate-200';

  const previewWidthClass = previewDevice === 'mobile'
    ? 'max-w-sm mx-auto'
    : previewDevice === 'tablet'
    ? 'max-w-2xl mx-auto'
    : 'w-full';

  return (
    <div className="space-y-6 pb-12">
      
      {/* TOP BANNER HERO */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-blue-800/40">
        <div className="absolute right-0 top-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-500/20 rounded-full border border-blue-400/30 text-blue-300 text-xs font-black uppercase tracking-wider">
              <Globe className="w-3.5 h-3.5 text-blue-400" />
              <span>AI Portfolio Website Engine</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Instant AI Developer Portfolio & Personal Site
            </h1>
            <p className="text-blue-200 text-xs sm:text-sm max-w-2xl font-medium leading-relaxed">
              Generate, customize, and deploy a self-contained, responsive tech portfolio website tailored for{' '}
              <strong className="text-white underline decoration-blue-400 underline-offset-2">
                {resolvedName}
              </strong>
              {hasResumeCandidate ? (
                <span className="ml-2 px-2 py-0.5 rounded-full bg-emerald-500/30 text-emerald-300 text-[11px] font-bold">
                  ✓ Resume Synced
                </span>
              ) : currentUser ? (
                <span className="ml-2 px-2 py-0.5 rounded-full bg-emerald-500/30 text-emerald-300 text-[11px] font-bold">
                  ✓ Profile Synced
                </span>
              ) : null}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleDeployPortfolio}
              disabled={isDeploying || !hasReviewedContent}
              title={!hasReviewedContent ? 'Review content and confirm accuracy in the Deploy tab first' : 'Deploy portfolio'}
              className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-5 py-3 rounded-2xl text-xs sm:text-sm shadow-lg shadow-emerald-600/30 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Share2 className={`w-4 h-4 ${isDeploying ? 'animate-spin' : 'text-emerald-200'}`} />
              <span>{isDeploying ? 'Deploying to Cloud...' : isDeployed ? 'Update Deployed Site' : 'Deploy & Get Live URL'}</span>
            </button>

            <button
              onClick={handleGeneratePortfolioWithAi}
              disabled={isGenerating}
              className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-extrabold px-4 py-3 rounded-2xl text-xs sm:text-sm shadow-lg shadow-blue-500/25 transition-all cursor-pointer disabled:opacity-50"
            >
              <Sparkles className={`w-4 h-4 ${isGenerating ? 'animate-spin' : 'text-amber-300'}`} />
              <span>{isGenerating ? 'Synthesizing...' : 'Generate with AI'}</span>
            </button>

            <button
              onClick={handleDownloadHtml}
              className="flex items-center space-x-2 bg-white hover:bg-slate-100 text-slate-900 font-extrabold px-4 py-3 rounded-2xl text-xs sm:text-sm shadow-md transition-all cursor-pointer"
            >
              <Download className="w-4 h-4 text-blue-600" />
              <span>Download HTML</span>
            </button>
          </div>
        </div>
      </div>

      {/* STATUS NOTICES */}
      {statusNotice && (
        <div className={`p-4 rounded-2xl border flex items-center justify-between text-xs font-bold animate-in fade-in duration-200 ${
          statusNotice.type === 'success'
            ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border-emerald-300 dark:border-emerald-800'
            : 'bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 border-rose-300 dark:border-rose-800'
        }`}>
          <div className="flex items-center space-x-2">
            {statusNotice.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{statusNotice.message}</span>
          </div>
          <button
            onClick={() => setStatusNotice(null)}
            className="text-[11px] underline opacity-75 hover:opacity-100 cursor-pointer ml-4"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* AI GENERATION PROGRESS OVERLAY */}
      {isGenerating && (
        <div className="p-6 bg-blue-50 dark:bg-slate-900 border border-blue-200 dark:border-slate-800 rounded-3xl flex items-center space-x-4 shadow-sm animate-pulse">
          <RefreshCw className="w-6 h-6 text-blue-600 animate-spin shrink-0" />
          <div className="space-y-1">
            <h4 className="text-sm font-black text-slate-900 dark:text-white">AI Portfolio Architect at Work</h4>
            <p className="text-xs text-blue-700 dark:text-blue-400 font-bold">{generationStep || 'Processing architecture data...'}</p>
          </div>
        </div>
      )}

      {/* CONTROL & VIEW BAR */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-wrap items-center justify-between gap-4">
        
        {/* Sub-tab Navigation */}
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('preview')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeTab === 'preview'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Live Interactive Preview</span>
          </button>
          <button
            onClick={() => setActiveTab('deploy')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeTab === 'deploy'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Deploy & Share URL</span>
            {isDeployed && (
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse ml-1 inline-block"></span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('edit')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeTab === 'edit'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Customize Content</span>
          </button>
          <button
            onClick={() => setActiveTab('seo')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeTab === 'seo'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>SEO & Social Cards</span>
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeTab === 'code'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            <span>Export Code</span>
          </button>
        </div>

        {/* Theme & Device Switchers for Preview */}
        {activeTab === 'preview' && (
          <div className="flex flex-wrap items-center gap-3">
            {/* Theme Selector */}
            <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-bold">
              <span className="text-[11px] text-slate-500 px-2">Theme:</span>
              <button
                onClick={() => setActiveTheme('modern')}
                className={`px-2.5 py-1 rounded-lg cursor-pointer ${activeTheme === 'modern' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-xs' : 'text-slate-600 dark:text-slate-300'}`}
              >
                Modern
              </button>
              <button
                onClick={() => setActiveTheme('cyber')}
                className={`px-2.5 py-1 rounded-lg cursor-pointer ${activeTheme === 'cyber' ? 'bg-slate-950 text-cyan-400 shadow-xs' : 'text-slate-600 dark:text-slate-300'}`}
              >
                Cyber Dark
              </button>
              <button
                onClick={() => setActiveTheme('minimal')}
                className={`px-2.5 py-1 rounded-lg cursor-pointer ${activeTheme === 'minimal' ? 'bg-white dark:bg-slate-700 text-slate-900 shadow-xs' : 'text-slate-600 dark:text-slate-300'}`}
              >
                Minimal
              </button>
              <button
                onClick={() => setActiveTheme('neo')}
                className={`px-2.5 py-1 rounded-lg cursor-pointer ${activeTheme === 'neo' ? 'bg-amber-100 text-amber-900 font-extrabold shadow-xs' : 'text-slate-600 dark:text-slate-300'}`}
              >
                Neo
              </button>
            </div>

            {/* Device Selector */}
            <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              <button
                onClick={() => setPreviewDevice('desktop')}
                title="Desktop View"
                className={`p-1.5 rounded-lg cursor-pointer ${previewDevice === 'desktop' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-xs' : 'text-slate-500'}`}
              >
                <Monitor className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPreviewDevice('tablet')}
                title="Tablet View"
                className={`p-1.5 rounded-lg cursor-pointer ${previewDevice === 'tablet' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-xs' : 'text-slate-500'}`}
              >
                <Tablet className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPreviewDevice('mobile')}
                title="Mobile View"
                className={`p-1.5 rounded-lg cursor-pointer ${previewDevice === 'mobile' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-xs' : 'text-slate-500'}`}
              >
                <Smartphone className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={handleOpenLiveTab}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 text-blue-700 dark:text-blue-300 rounded-xl text-xs font-extrabold cursor-pointer border border-blue-200 dark:border-blue-800"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Full Tab</span>
            </button>
          </div>
        )}

      </div>

      {/* VIEW 1: LIVE INTERACTIVE PREVIEW */}
      {activeTab === 'preview' && (
        <div className="bg-slate-100 dark:bg-slate-950/60 p-3 sm:p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-inner overflow-hidden">
          
          {/* Top Browser URL Bar Mockup */}
          <div className="bg-white dark:bg-slate-900 rounded-t-2xl p-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-rose-500 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
            </div>
            <div className="bg-slate-100 dark:bg-slate-800 px-4 py-1.5 rounded-full font-mono text-[11px] text-slate-600 dark:text-slate-400 flex items-center space-x-1.5 max-w-md truncate">
              <span className="text-emerald-500 font-bold">🔒</span>
              <span className="text-slate-500">{window.location.host}/p/</span>
              <strong className="text-slate-900 dark:text-white font-bold">{deployedSlug || defaultSlug}</strong>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleCopy(getLiveUrl(), 'share-link')}
                className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-1 cursor-pointer"
              >
                {copiedKey === 'share-link' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                <span>{copiedKey === 'share-link' ? 'Copied Link' : 'Copy URL'}</span>
              </button>
              <button
                onClick={handleOpenLiveTab}
                className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center space-x-1 cursor-pointer"
              >
                <ExternalLink className="w-3 h-3" />
                <span>Open Live</span>
              </button>
              <button
                onClick={() => setActiveTab('deploy')}
                className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-200 cursor-pointer"
              >
                Share Menu
              </button>
            </div>
          </div>

          {/* Rendered Portfolio Preview Frame */}
          <div className={`transition-all duration-300 rounded-b-2xl border-x border-b border-slate-200 dark:border-slate-800 overflow-hidden ${previewFrameBg} ${previewWidthClass}`}>
            
            {/* Header Navigation */}
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className={`text-base font-black tracking-tight ${previewAccentColor}`}>
                  {portfolio.hero.name}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 font-bold">
                  PORTFOLIO
                </span>
              </div>
              <div className="flex items-center space-x-4 text-xs font-bold">
                <a href="#preview-about" className="hover:text-blue-600 transition-colors">About</a>
                <a href="#preview-projects" className="hover:text-blue-600 transition-colors">Projects</a>
                <a href="#preview-skills" className="hover:text-blue-600 transition-colors">Skills</a>
                <a href="#preview-contact" className={`px-3 py-1.5 rounded-xl font-black text-white ${isCyber ? 'bg-cyan-500 text-slate-950' : 'bg-blue-600'}`}>
                  Contact
                </a>
              </div>
            </div>

            {/* Inner Content Body */}
            <div className="p-6 sm:p-10 space-y-12">
              
              {/* HERO SECTION */}
              <div className="space-y-4">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-black bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>{portfolio.hero.availabilityBadge}</span>
                </div>

                <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                  Hi, I'm <span className={previewAccentColor}>{portfolio.hero.name}</span>
                </h2>

                <p className="text-lg sm:text-xl font-bold opacity-90">
                  {portfolio.hero.title}
                </p>

                <p className="text-sm opacity-75 max-w-2xl leading-relaxed">
                  {portfolio.hero.tagline}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#preview-projects"
                    className={`px-5 py-2.5 rounded-xl text-xs font-black ${isCyber ? 'bg-cyan-400 text-slate-950' : isNeo ? 'bg-blue-600 text-white border-2 border-black' : 'bg-blue-600 text-white'}`}
                  >
                    View Featured Work
                  </a>
                  <a
                    href={portfolio.contact.github}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 rounded-xl text-xs font-bold border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center space-x-1.5"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={portfolio.contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 rounded-xl text-xs font-bold border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center space-x-1.5"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>

              {/* STATS STRIP */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                {portfolio.about.stats.map((stat, idx) => (
                  <div key={idx} className={`p-4 rounded-2xl border ${previewCardBg}`}>
                    <div className={`text-2xl font-black ${previewAccentColor}`}>{stat.value}</div>
                    <div className="text-xs font-bold mt-1">{stat.label}</div>
                    <div className="text-[10px] opacity-70 mt-0.5">{stat.detail}</div>
                  </div>
                ))}
              </div>

              {/* ABOUT & PHILOSOPHY */}
              <div id="preview-about" className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                <h3 className={`text-xs font-black uppercase tracking-wider ${previewAccentColor}`}>Engineering Story</h3>
                <h4 className="text-2xl font-black tracking-tight">Approach & Core Principles</h4>
                <p className="text-sm leading-relaxed opacity-85">{portfolio.about.story}</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  {portfolio.about.corePhilosophies.map((philo, idx) => (
                    <div key={idx} className={`p-3.5 rounded-xl border ${previewCardBg} text-xs leading-relaxed`}>
                      <span className={`${previewAccentColor} font-bold mr-1`}>✦</span>
                      <span>{philo}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* FEATURED PROJECTS */}
              <div id="preview-projects" className="space-y-6 pt-4 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <h3 className={`text-xs font-black uppercase tracking-wider ${previewAccentColor}`}>Featured Case Studies</h3>
                  <h4 className="text-2xl font-black tracking-tight mt-1">Production Architecture & Projects</h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {portfolio.featuredProjects.map((proj, idx) => (
                    <div key={idx} className={`p-6 rounded-2xl border ${previewCardBg} flex flex-col justify-between space-y-4`}>
                      <div className="space-y-2">
                        <div className="flex items-start justify-between">
                          <h5 className="text-base font-black">{proj.title}</h5>
                          <FolderGit2 className={`w-4 h-4 shrink-0 ${previewAccentColor}`} />
                        </div>
                        <p className={`text-xs font-bold ${previewAccentColor}`}>{proj.subtitle}</p>
                        <p className="text-xs opacity-80 leading-relaxed">{proj.description}</p>
                        
                        {proj.metricImpact && (
                          <div className="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs font-bold">
                            <strong>Impact:</strong> {proj.metricImpact}
                          </div>
                        )}

                        <ul className="space-y-1 pt-1 text-[11px] opacity-75">
                          {proj.architectureHighlights.map((hl, hIdx) => (
                            <li key={hIdx} className="flex items-start space-x-1.5">
                              <span className={previewAccentColor}>•</span>
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                        <div className="flex flex-wrap gap-1">
                          {proj.techStack.map((tech, tIdx) => (
                            <span key={tIdx} className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-800 font-semibold opacity-85">
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center space-x-3 text-xs font-black">
                          {proj.liveDemoUrl && (
                            <a href={proj.liveDemoUrl} target="_blank" rel="noreferrer" className={`${previewAccentColor} hover:underline`}>
                              Live Demo →
                            </a>
                          )}
                          {proj.githubUrl && (
                            <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="opacity-75 hover:opacity-100">
                              Source Code
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SKILLS MATRIX */}
              <div id="preview-skills" className="space-y-6 pt-4 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <h3 className={`text-xs font-black uppercase tracking-wider ${previewAccentColor}`}>Competencies</h3>
                  <h4 className="text-2xl font-black tracking-tight mt-1">Categorized Technical Skills</h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {portfolio.categorizedSkills.map((cat, idx) => (
                    <div key={idx} className={`p-4 rounded-2xl border ${previewCardBg} space-y-3`}>
                      <h5 className={`text-xs font-black uppercase tracking-wider ${previewAccentColor}`}>{cat.category}</h5>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.skills.map((sk, sIdx) => (
                          <span key={sIdx} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-200 dark:bg-slate-800">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CAREER TIMELINE */}
              {portfolio.experienceTimeline && portfolio.experienceTimeline.length > 0 && (
                <div className="space-y-6 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <h4 className="text-2xl font-black tracking-tight">Career Milestones</h4>
                  <div className="space-y-4">
                    {portfolio.experienceTimeline.map((exp, idx) => (
                      <div key={idx} className={`p-5 rounded-2xl border ${previewCardBg} space-y-2`}>
                        <div className="flex items-center justify-between">
                          <div>
                            <h5 className="text-sm font-black">{exp.role}</h5>
                            <p className={`text-xs font-bold ${previewAccentColor}`}>{exp.company}</p>
                          </div>
                          <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800">
                            {exp.period}
                          </span>
                        </div>
                        <ul className="space-y-1 text-xs opacity-80 pt-1">
                          {exp.achievements.map((ach, aIdx) => (
                            <li key={aIdx} className="flex items-start space-x-1.5">
                              <span className={previewAccentColor}>▸</span>
                              <span>{ach}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TESTIMONIALS */}
              {portfolio.testimonials && portfolio.testimonials.length > 0 && (
                <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <h4 className="text-2xl font-black tracking-tight">Peer Endorsements</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {portfolio.testimonials.map((t, idx) => (
                      <div key={idx} className={`p-5 rounded-2xl border ${previewCardBg} space-y-3`}>
                        <p className="text-xs italic leading-relaxed opacity-85">"{t.quote}"</p>
                        <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                          <div className="text-xs font-black">{t.author}</div>
                          <div className="text-[10px] opacity-70">{t.roleCompany}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CONTACT SECTION */}
              <div id="preview-contact" className="p-8 rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center space-y-4 shadow-lg">
                <h4 className="text-2xl sm:text-3xl font-black tracking-tight">Let's Connect</h4>
                <p className="text-xs sm:text-sm text-blue-100 max-w-xl mx-auto leading-relaxed">
                  {portfolio.contact.callToAction}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={`mailto:${portfolio.contact.email}`}
                    className="px-6 py-2.5 rounded-xl bg-white text-blue-900 font-extrabold text-xs shadow-md hover:bg-slate-100"
                  >
                    Email: {portfolio.contact.email}
                  </a>
                  <a
                    href={portfolio.contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-blue-800/60 hover:bg-blue-800 text-white font-bold text-xs"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>

              {/* FOOTER */}
              <div className="pt-6 border-t border-slate-200 dark:border-slate-800 text-center text-xs opacity-60">
                © {new Date().getFullYear()} {portfolio.hero.name}. Powered by CareerPlus AI Portfolio Engine.
              </div>

            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: CUSTOMIZE CONTENT FORM */}
      {activeTab === 'edit' && (
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-8">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center space-x-2">
                <Edit3 className="w-5 h-5 text-blue-600" />
                <span>Customize Portfolio Data & AI Prompts</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Update details directly or re-generate with targeted AI prompts for your role.
              </p>
            </div>
            <button
              onClick={handleGeneratePortfolioWithAi}
              disabled={isGenerating}
              className="flex items-center space-x-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Re-Generate with AI</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Candidate Identity */}
            <div className="space-y-4">
              <h3 className="text-xs font-black uppercase tracking-wider text-blue-600">Candidate Identity</h3>
              
              <div>
                <label className="text-xs font-extrabold text-slate-700 dark:text-slate-300">Candidate Name</label>
                <input
                  type="text"
                  value={portfolio.hero.name}
                  onChange={(e) => setPortfolio({
                    ...portfolio,
                    hero: { ...portfolio.hero, name: e.target.value }
                  })}
                  className="w-full mt-1 p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-extrabold text-slate-700 dark:text-slate-300">Professional Title / Target Role</label>
                <input
                  type="text"
                  value={portfolio.hero.title}
                  onChange={(e) => setPortfolio({
                    ...portfolio,
                    hero: { ...portfolio.hero, title: e.target.value }
                  })}
                  className="w-full mt-1 p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-extrabold text-slate-700 dark:text-slate-300">Availability Badge</label>
                <input
                  type="text"
                  value={portfolio.hero.availabilityBadge}
                  onChange={(e) => setPortfolio({
                    ...portfolio,
                    hero: { ...portfolio.hero, availabilityBadge: e.target.value }
                  })}
                  className="w-full mt-1 p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-extrabold text-slate-700 dark:text-slate-300">Hero Tagline</label>
                <textarea
                  rows={2}
                  value={portfolio.hero.tagline}
                  onChange={(e) => setPortfolio({
                    ...portfolio,
                    hero: { ...portfolio.hero, tagline: e.target.value }
                  })}
                  className="w-full mt-1 p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white outline-none"
                />
              </div>
            </div>

            {/* Contact & Socials */}
            <div className="space-y-4">
              <h3 className="text-xs font-black uppercase tracking-wider text-blue-600">Contact & Social Profiles</h3>

              <div>
                <label className="text-xs font-extrabold text-slate-700 dark:text-slate-300">Email Address</label>
                <input
                  type="email"
                  value={portfolio.contact.email}
                  onChange={(e) => setPortfolio({
                    ...portfolio,
                    contact: { ...portfolio.contact, email: e.target.value }
                  })}
                  className="w-full mt-1 p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-extrabold text-slate-700 dark:text-slate-300">GitHub Profile URL</label>
                <input
                  type="url"
                  value={portfolio.contact.github}
                  onChange={(e) => setPortfolio({
                    ...portfolio,
                    contact: { ...portfolio.contact, github: e.target.value }
                  })}
                  className="w-full mt-1 p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-extrabold text-slate-700 dark:text-slate-300">LinkedIn Profile URL</label>
                <input
                  type="url"
                  value={portfolio.contact.linkedin}
                  onChange={(e) => setPortfolio({
                    ...portfolio,
                    contact: { ...portfolio.contact, linkedin: e.target.value }
                  })}
                  className="w-full mt-1 p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-extrabold text-slate-700 dark:text-slate-300">Custom AI Bio & Context Prompt</label>
                <textarea
                  rows={2}
                  value={customBioPrompt}
                  onChange={(e) => setCustomBioPrompt(e.target.value)}
                  placeholder="Tell the AI your key projects or what role you are targeting..."
                  className="w-full mt-1 p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white outline-none"
                />
              </div>
            </div>

          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
            <button
              onClick={() => {
                setActiveTab('preview');
                setStatusNotice({ type: 'success', message: 'Content changes saved in preview.' });
              }}
              className="px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-black rounded-xl cursor-pointer"
            >
              Apply & View in Live Preview
            </button>
          </div>
        </div>
      )}

      {/* VIEW 3: SEO & METADATA INSPECTOR */}
      {activeTab === 'seo' && (
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center space-x-2">
            <Search className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-black text-slate-900 dark:text-white">
              SEO & Social OpenGraph Optimization
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-extrabold text-slate-700 dark:text-slate-300">Meta Title Tag</label>
              <input
                type="text"
                value={portfolio.seo.title}
                onChange={(e) => setPortfolio({
                  ...portfolio,
                  seo: { ...portfolio.seo, title: e.target.value }
                })}
                className="w-full mt-1 p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-extrabold text-slate-700 dark:text-slate-300">Meta Description</label>
              <textarea
                rows={3}
                value={portfolio.seo.description}
                onChange={(e) => setPortfolio({
                  ...portfolio,
                  seo: { ...portfolio.seo, description: e.target.value }
                })}
                className="w-full mt-1 p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white outline-none"
              />
            </div>

            {/* GOOGLE SEARCH PREVIEW BOX */}
            <div className="p-5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-1.5">
              <p className="text-[11px] text-slate-500 font-mono">https://careerplus.site › p › {portfolio.hero.name.toLowerCase().replace(/\s+/g, '-')}</p>
              <h3 className="text-base font-bold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer">
                {portfolio.seo.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                {portfolio.seo.description}
              </p>
            </div>

            {/* OPENGRAPH SOCIAL CARD PREVIEW */}
            <div className="p-5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-500">LinkedIn & Twitter Card Preview</h4>
              <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-slate-900">
                <div className="h-28 bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 p-4 flex flex-col justify-end text-white">
                  <div className="text-xs font-extrabold opacity-75">PORTFOLIO PREVIEW</div>
                  <div className="text-lg font-black">{portfolio.seo.ogTitle || portfolio.hero.name}</div>
                </div>
                <div className="p-4 space-y-1">
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">careerplus.site</div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">{portfolio.seo.ogTitle}</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1">{portfolio.seo.ogDescription}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 4: CODE EXPORT & DEPLOYMENT GUIDE */}
      {activeTab === 'code' && (
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center space-x-2">
                <Code className="w-5 h-5 text-purple-600" />
                <span>Standalone Single-Page HTML Portfolio</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Zero build step needed. Ready to deploy directly to GitHub Pages, Netlify, or Vercel.
              </p>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleCopy(getCompiledHtml(), 'code-copy')}
                className="flex items-center space-x-1.5 px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold cursor-pointer"
              >
                {copiedKey === 'code-copy' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'code-copy' ? 'Copied Code' : 'Copy HTML'}</span>
              </button>

              <button
                onClick={handleDownloadHtml}
                className="flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-bold cursor-pointer shadow-md"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download index.html</span>
              </button>
            </div>
          </div>

          <div className="relative">
            <pre className="p-4 bg-slate-950 text-emerald-400 rounded-2xl text-xs font-mono overflow-x-auto max-h-96 border border-slate-800 leading-relaxed">
              {getCompiledHtml()}
            </pre>
          </div>

          {/* 30-Second Deployment Guide */}
          <div className="p-5 bg-blue-50 dark:bg-slate-800/60 rounded-2xl border border-blue-200 dark:border-slate-700 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-blue-800 dark:text-blue-300 flex items-center space-x-1.5">
              <Zap className="w-4 h-4 text-blue-600" />
              <span>30-Second Free Deployment Guide</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
                <strong className="text-slate-900 dark:text-white">Option A: GitHub Pages (Free)</strong>
                <ol className="list-decimal list-inside space-y-0.5 text-slate-600 dark:text-slate-400">
                  <li>Create repository named <code className="font-mono bg-slate-100 dark:bg-slate-800 px-1">username.github.io</code></li>
                  <li>Upload the downloaded <code className="font-mono bg-slate-100 dark:bg-slate-800 px-1">index.html</code></li>
                  <li>Enable Pages in Repo Settings → Live in 30 seconds!</li>
                </ol>
              </div>
              <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
                <strong className="text-slate-900 dark:text-white">Option B: Netlify Drop (Free)</strong>
                <ol className="list-decimal list-inside space-y-0.5 text-slate-600 dark:text-slate-400">
                  <li>Visit <code className="font-mono bg-slate-100 dark:bg-slate-800 px-1">app.netlify.com/drop</code></li>
                  <li>Drag & drop the downloaded folder or file</li>
                  <li>Connect custom domain with free SSL instantly!</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 5: CLOUD DEPLOYMENT & 1-CLICK PUBLIC SHARING HUB */}
      {activeTab === 'deploy' && (
        <div className="space-y-6">
          {/* Main Deployment Status Card */}
          <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>{isDeployed ? 'Live & Published Online' : 'Ready for Instant Cloud Deploy'}</span>
                </div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white">
                  Public Cloud Deployment & URL Sharing
                </h2>
                <p className="text-xs text-slate-500 max-w-xl">
                  Your portfolio is hosted with high-speed caching on Cloud Run. Anyone with your personal link can open, explore, and view your projects.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 px-3 py-2 rounded-xl cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasReviewedContent}
                    onChange={(e) => setHasReviewedContent(e.target.checked)}
                    className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>I reviewed this portfolio and confirm all details are accurate.</span>
                </label>
                <button
                  onClick={handleDeployPortfolio}
                  disabled={isDeploying || !hasReviewedContent}
                  className="flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-5 py-3 rounded-2xl text-xs shadow-lg shadow-emerald-600/30 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <RefreshCw className={`w-4 h-4 ${isDeploying ? 'animate-spin' : ''}`} />
                  <span>{isDeploying ? 'Publishing to Cloud...' : isDeployed ? 'Update & Re-Deploy' : 'Deploy Website Now'}</span>
                </button>
              </div>
            </div>

            {/* LIVE URL DISPLAY BOX */}
            <div className="p-5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Your Permanent Live Portfolio URL
                  </span>
                  <div className="flex items-center space-x-2 font-mono text-sm text-blue-600 dark:text-blue-400 font-bold break-all">
                    <span>{getLiveUrl()}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  <button
                    onClick={() => handleCopy(getLiveUrl(), 'deploy-url-copy')}
                    className="flex items-center space-x-1.5 px-4 py-2.5 bg-white dark:bg-slate-800 hover:bg-slate-100 text-slate-900 dark:text-white rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 shadow-xs cursor-pointer"
                  >
                    {copiedKey === 'deploy-url-copy' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4 text-slate-600" />}
                    <span>{copiedKey === 'deploy-url-copy' ? 'Copied URL!' : 'Copy Link'}</span>
                  </button>

                  <button
                    onClick={handleOpenLiveTab}
                    className="flex items-center space-x-1.5 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md cursor-pointer"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open Live Website</span>
                  </button>
                </div>
              </div>

              {/* URL Handle / Custom Slug Config */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center space-x-2 flex-1 max-w-md">
                  <span className="text-slate-500 font-mono text-[11px] shrink-0">/p/</span>
                  <input
                    type="text"
                    value={customSlugInput}
                    onChange={(e) => setCustomSlugInput(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                    placeholder="custom-slug-handle"
                    className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-mono font-bold text-slate-900 dark:text-white outline-none"
                  />
                  <button
                    onClick={handleDeployPortfolio}
                    disabled={isDeploying || !hasReviewedContent}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white dark:bg-slate-700 dark:hover:bg-slate-600 rounded-lg text-[11px] font-bold shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Set Handle
                  </button>
                </div>

                <div className="flex items-center space-x-4 text-slate-500 text-[11px]">
                  <span>Total Views: <strong className="text-slate-900 dark:text-white font-mono">{viewCount}</strong></span>
                  <span>•</span>
                  <span>Hosting: <strong className="text-emerald-600 font-bold">Cloud Run CDN</strong></span>
                  <span>•</span>
                  <span>SSL: <strong className="text-emerald-600 font-bold">HTTPS Active</strong></span>
                </div>
              </div>
            </div>

            {/* 1-CLICK SOCIAL SHARING MATRIX */}
            <div className="space-y-3">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                Share Portfolio with Recruiters & Network
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {/* LinkedIn Share */}
                <button
                  onClick={handleShareLinkedIn}
                  className="p-4 bg-blue-50 dark:bg-blue-950/30 hover:bg-blue-100 border border-blue-200 dark:border-blue-900/50 rounded-2xl flex flex-col items-start text-left space-y-1 transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between w-full">
                    <Linkedin className="w-5 h-5 text-blue-700 dark:text-blue-400" />
                    <ArrowUpRight className="w-4 h-4 text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <div className="font-extrabold text-xs text-slate-900 dark:text-white">Share on LinkedIn</div>
                  <p className="text-[11px] text-slate-500 line-clamp-1">Publish to your feed with ready post text</p>
                </button>

                {/* Twitter / X Share */}
                <button
                  onClick={handleShareTwitter}
                  className="p-4 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 border border-slate-200 dark:border-slate-700 rounded-2xl flex flex-col items-start text-left space-y-1 transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between w-full">
                    <Send className="w-5 h-5 text-slate-700 dark:text-slate-300" />
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <div className="font-extrabold text-xs text-slate-900 dark:text-white">Post on X (Twitter)</div>
                  <p className="text-[11px] text-slate-500 line-clamp-1">Tweet link to your tech followers</p>
                </button>

                {/* WhatsApp Share */}
                <button
                  onClick={handleShareWhatsApp}
                  className="p-4 bg-emerald-50 dark:bg-emerald-950/30 hover:bg-emerald-100 border border-emerald-200 dark:border-emerald-900/50 rounded-2xl flex flex-col items-start text-left space-y-1 transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between w-full">
                    <MessageSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    <ArrowUpRight className="w-4 h-4 text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <div className="font-extrabold text-xs text-slate-900 dark:text-white">Send on WhatsApp</div>
                  <p className="text-[11px] text-slate-500 line-clamp-1">Message directly to recruiters</p>
                </button>

                {/* Direct Recruiter Email */}
                <button
                  onClick={handleShareEmail}
                  className="p-4 bg-purple-50 dark:bg-purple-950/30 hover:bg-purple-100 border border-purple-200 dark:border-purple-900/50 rounded-2xl flex flex-col items-start text-left space-y-1 transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between w-full">
                    <Mail className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    <ArrowUpRight className="w-4 h-4 text-purple-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <div className="font-extrabold text-xs text-slate-900 dark:text-white">Email Recruiter</div>
                  <p className="text-[11px] text-slate-500 line-clamp-1">Pre-filled professional pitch email</p>
                </button>
              </div>
            </div>

            {/* QR CODE & MOBILE TESTING SECTION */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="flex items-center space-x-4">
                <div className="w-24 h-24 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs shrink-0 flex items-center justify-center">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(getLiveUrl())}`}
                    alt="Portfolio QR Code"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-1 text-xs">
                  <div className="font-extrabold text-slate-900 dark:text-white flex items-center space-x-1.5">
                    <QrCode className="w-4 h-4 text-blue-600" />
                    <span>Instant Mobile QR Code</span>
                  </div>
                  <p className="text-slate-500 text-[11px] leading-relaxed">
                    Scan with your phone camera to test responsive mobile rendering or showcase during in-person interviews.
                  </p>
                </div>
              </div>

              <div className="md:col-span-2 p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/40 rounded-2xl space-y-1 text-xs">
                <div className="font-extrabold text-blue-900 dark:text-blue-300">
                  How Public URL Hosting Works
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                  Your portfolio HTML is permanently saved to the server and cached for ultra-fast load times. Whenever you make edits in the <em>Customize Content</em> tab and click <em>Update & Re-Deploy</em>, your live website updates immediately at this exact URL with zero downtime.
                </p>
              </div>
            </div>
          </div>

          {/* Embedded Live Iframe Preview */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center space-x-2">
                <Globe className="w-4 h-4 text-emerald-600" />
                <span>Live Cloud Inspection Frame</span>
              </h3>
              <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-lg font-bold">
                Serving via /p/{deployedSlug || defaultSlug}
              </span>
            </div>

            <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden h-[520px] bg-slate-50">
              <iframe
                src={`/p/${deployedSlug || defaultSlug}`}
                title="Deployed Live Portfolio"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
