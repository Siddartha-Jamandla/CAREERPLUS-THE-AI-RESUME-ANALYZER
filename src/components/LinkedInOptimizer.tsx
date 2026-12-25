import React, { useState, useEffect } from 'react';
import {
  Share2,
  Sparkles,
  Copy,
  Check,
  RefreshCw,
  UserCheck,
  MessageSquare,
  Award,
  ExternalLink,
  Zap,
  Image,
  Calendar,
  BarChart3,
  Globe,
  PenTool,
  Download,
  Terminal,
  Send,
  Sliders,
  CheckCircle2,
  Bookmark,
  Hash,
  AlertCircle,
  HelpCircle,
  FileText,
  Clock,
  ThumbsUp,
  UserPlus
} from 'lucide-react';
import { ResumeAnalysisResult, LinkedInProfileResult, UserProfile } from '../types';

interface LinkedInOptimizerProps {
  analysis?: ResumeAnalysisResult | null;
  targetRole?: string;
  currentUser?: UserProfile | null;
  onNavigateBack?: () => void;
}

interface GeneratedPostResult {
  hookHeadline: string;
  postText: string;
  hashtags: string[];
  bannerGraphic: {
    bannerTitle: string;
    bannerSubtitle: string;
    visualTheme: 'dark-cyber' | 'gradient-blue' | 'minimal-white' | 'tech-purple';
    featuredBadges: string[];
    codeSnippetOrQuote?: string;
  };
  engagementMetrics: {
    estimatedReachScore: number;
    recommendedPostTime: string;
    targetAudience: string;
  };
}

export const LinkedInOptimizer: React.FC<LinkedInOptimizerProps> = ({
  analysis,
  targetRole,
  currentUser,
  onNavigateBack
}) => {
  const [activeTab, setActiveTab] = useState<'post-generator' | 'profile' | 'outreach'>('post-generator');
  const [isLoadingProfile, setIsLoadingProfile] = useState<boolean>(false);
  const [profile, setProfile] = useState<LinkedInProfileResult | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Candidate Branding Details strictly from analyzed resume first, then logged-in user (never owner fallback)
  const hasResumeCandidate = Boolean(analysis?.extractedDetails?.candidateName?.trim());
  const candidateName = analysis?.extractedDetails?.candidateName?.trim() || currentUser?.name?.trim() || 'Candidate';
  const candidateRole = targetRole?.trim() || analysis?.extractedDetails?.currentRole?.trim() || currentUser?.targetRole?.trim() || 'Job Seeker';

  const buildDefaultTopic = () =>
    analysis?.extractedDetails?.detectedSkills?.length
      ? `Sharing what I have been learning and building with ${analysis.extractedDetails.detectedSkills.slice(0, 4).join(', ')} as a ${candidateRole}`
      : `Sharing my journey and recent learning projects as a ${candidateRole}`;

  const resolveCandidateLinkedin = () =>
    hasResumeCandidate
      ? (analysis?.extractedDetails?.linkedin || '')
      : (analysis?.extractedDetails?.linkedin || currentUser?.linkedinUrl || '');

  // LinkedIn Post Generator State
  const [linkedinUrl, setLinkedinUrl] = useState<string>(resolveCandidateLinkedin);
  const [postType, setPostType] = useState<string>('Project Showcase & Technical Deep Dive');
  const [topic, setTopic] = useState<string>(buildDefaultTopic);
  const [tone, setTone] = useState<string>('Inspiring, Technical, and Professional');
  const [isGeneratingPost, setIsGeneratingPost] = useState<boolean>(false);
  const [generatedPost, setGeneratedPost] = useState<GeneratedPostResult | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<'dark-cyber' | 'gradient-blue' | 'minimal-white' | 'tech-purple'>('dark-cyber');

  // Outreach & InMail state
  const [recipientName, setRecipientName] = useState<string>('Hiring Manager');
  const [companyName, setCompanyName] = useState<string>('Target Company');
  const [outreachType, setOutreachType] = useState<'connection-note' | 'recruiter-pitch' | 'hiring-manager' | 'recommendation'>('connection-note');

  // Sync candidate fields whenever analyzed resume or user profile changes
  useEffect(() => {
    setLinkedinUrl(resolveCandidateLinkedin());
    setTopic(buildDefaultTopic());
  }, [
    analysis?.extractedDetails?.candidateName,
    analysis?.extractedDetails?.linkedin,
    analysis?.extractedDetails?.currentRole,
    targetRole,
    currentUser?.linkedinUrl,
    currentUser?.targetRole
  ]);

  const handleGenerateProfile = async () => {
    setIsLoadingProfile(true);
    setStatusNotice(null);
    try {
      const response = await fetch('/api/generate-linkedin-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetRole: candidateRole,
          resumeDetails: {
            ...analysis?.extractedDetails,
            candidateName,
            currentRole: candidateRole
          },
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate LinkedIn profile optimization.');
      }

      const data = await response.json();
      setProfile(data);
      setStatusNotice({
        type: 'success',
        message: 'LinkedIn SEO Profile & Headline variations generated successfully!'
      });
    } catch (err: any) {
      console.error(err);
      setStatusNotice({
        type: 'error',
        message: err.message || 'Error generating LinkedIn profile optimization.'
      });
    } finally {
      setIsLoadingProfile(false);
    }
  };

  const handleGeneratePost = async () => {
    setIsGeneratingPost(true);
    setStatusNotice(null);
    try {
      const response = await fetch('/api/generate-linkedin-post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          postType,
          topic,
          authorName: candidateName,
          authorRole: candidateRole,
          linkedinUrl,
          resumeDetails: analysis?.extractedDetails,
          tone,
        }),
      });

      if (!response.ok) {
        let serverMsg = 'Failed to generate LinkedIn post. Please try again.';
        try {
          const errBody = await response.json();
          if (errBody?.error) serverMsg = errBody.error;
        } catch {}
        throw new Error(serverMsg);
      }

      const data = await response.json();
      if (!data?.postText) {
        throw new Error('The generator returned an empty draft. Please retry.');
      }
      setGeneratedPost(data);
      if (data.bannerGraphic?.visualTheme) {
        setSelectedTheme(data.bannerGraphic.visualTheme as any);
      }
      setStatusNotice({
        type: 'success',
        message: 'LinkedIn post draft and banner generated! Review and edit any details so they match your real work.'
      });
    } catch (err: any) {
      console.error(err);
      setStatusNotice({
        type: 'error',
        message: err?.message || 'Error generating LinkedIn post. Please retry.'
      });
    } finally {
      setIsGeneratingPost(false);
    }
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleOpenLinkedInShare = () => {
    if (!generatedPost) return;
    const shareText = `${generatedPost.postText}\n\n${generatedPost.hashtags.join(' ')}`;
    const url = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank');
  };

  // Predefined Outreach templates dynamic to candidateName, actual detected skills, and role level
  const getOutreachMessage = () => {
    const skills = (analysis?.extractedDetails?.detectedSkills || []).slice(0, 3);
    const skillsClause = skills.length > 0 ? ` with experience in ${skills.join(', ')}` : '';
    const roleLower = `${candidateRole} ${analysis?.extractedDetails?.yearsExperience || ''}`.toLowerCase();
    const isEntry =
      roleLower.includes('intern') ||
      roleLower.includes('student') ||
      roleLower.includes('fresher') ||
      roleLower.includes('entry') ||
      /\b0(\.\d+)?\s*(yr|year)/.test(roleLower);
    const levelPhrase = isEntry ? 'intern/entry-level candidates' : 'candidates for this role';

    switch (outreachType) {
      case 'connection-note': {
        // LinkedIn connection notes are strictly limited to 300 characters
        const text = `Hi ${recipientName}, I noticed your work on ${companyName}'s team. As a ${candidateRole}${skillsClause}, I'd love to connect and follow your team's updates!`;
        return text.slice(0, 300);
      }
      case 'recruiter-pitch':
        return `Hi ${recipientName},\n\nI hope you're having a great week. I noticed you hire for ${candidateRole} opportunities at ${companyName}.\n\nI'm a ${candidateRole}${skillsClause}. I've followed ${companyName}'s work and would love to introduce myself if you are considering ${levelPhrase}.\n\n(Note: Draft suggestion — edit to match your real experience.)\n\nBest regards,\n${candidateName}\n${linkedinUrl}`;
      case 'hiring-manager':
        return `Hi ${recipientName},\n\nI recently learned about ${companyName}'s work. As a ${candidateRole}${skillsClause}, I'm very interested in how your team approaches upcoming projects.\n\nI would appreciate 10 minutes to learn more about what your team is prioritizing and see if my background could be a fit.\n\n(Note: Draft suggestion — edit to match your real experience.)\n\nBest regards,\n${candidateName}\n${linkedinUrl}`;
      case 'recommendation':
        return `Hi ${recipientName},\n\nHope you are doing well! I truly enjoyed collaborating together. I am currently refreshing my LinkedIn profile to reflect my recent work as a ${candidateRole}, and I was wondering if you would be open to writing a brief 2-3 sentence recommendation highlighting our collaboration?\n\nI'd be happy to return the favor as well!\n\nWarmly,\n${candidateName}`;
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header & Sub-Tabs Navigation */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Share2 className="w-4 h-4" />
            <span>LinkedIn Executive Studio & Personal Branding</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            LinkedIn Post Generator & Profile Optimizer
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-1">
            Build viral LinkedIn posts with AI-generated visual graphics, hashtag strategy, and recruiter search optimization for{' '}
            <strong className="text-slate-900 dark:text-white underline decoration-blue-500 underline-offset-2">
              {candidateName}
            </strong>
            {hasResumeCandidate ? (
              <span className="ml-2 px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">
                ✓ Resume Synced
              </span>
            ) : currentUser ? (
              <span className="ml-2 px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">
                ✓ Account Active
              </span>
            ) : null}
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap items-center bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl shrink-0 gap-1">
          <button
            onClick={() => setActiveTab('post-generator')}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeTab === 'post-generator'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>Post & Visual Banner Studio</span>
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeTab === 'profile'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>Profile & Recruiter SEO</span>
          </button>
          <button
            onClick={() => setActiveTab('outreach')}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeTab === 'outreach'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>InMail & Outreach Hub</span>
          </button>
        </div>
      </div>

      {/* NOTIFICATION FEEDBACK BANNER */}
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
          <div className="flex items-center space-x-3 ml-4 shrink-0">
            {statusNotice.type === 'error' && activeTab === 'post-generator' && (
              <button
                onClick={handleGeneratePost}
                disabled={isGeneratingPost}
                className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold cursor-pointer"
              >
                Retry
              </button>
            )}
            <button
              onClick={() => setStatusNotice(null)}
              className="text-[11px] underline opacity-75 hover:opacity-100 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* TAB 1: VIRAL POST & VISUAL GRAPHIC STUDIO */}
      {activeTab === 'post-generator' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Controls Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center space-x-2">
                  <Sliders className="w-4 h-4 text-blue-600" />
                  <span>Post Configuration</span>
                </h3>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300">
                  AI Viral Engine
                </span>
              </div>

              {/* Author Identity Badge */}
              <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
                <div>
                  <div className="font-extrabold text-slate-900 dark:text-white">{candidateName}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">{candidateRole}</div>
                </div>
                <span className="text-[10px] font-mono bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-300 px-2 py-1 rounded-md font-bold">
                  Author
                </span>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Post Objective</label>
                <select
                  value={postType}
                  onChange={(e) => setPostType(e.target.value)}
                  className="w-full mt-1.5 p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-white outline-none"
                >
                  <option>Project Showcase & Technical Deep Dive</option>
                  <option>Career Transition / "Open to New Opportunities"</option>
                  <option>Engineering Problem Solved & Lessons Learned</option>
                  <option>Industry Trend Analysis & Perspective</option>
                  <option>System Architecture Milestone</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Core Topic / Achievement</label>
                <textarea
                  rows={3}
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. Scaling real-time WebSocket connections or refactoring legacy monolith to microservices..."
                  className="w-full mt-1.5 p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Voice & Tone</label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="w-full mt-1.5 p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-white outline-none"
                >
                  <option>Inspiring, Technical, and Professional</option>
                  <option>Bold, Direct, and Architecture-Focused</option>
                  <option>Humble Learner & Growth Mindset</option>
                  <option>Senior Executive & Strategic Leader</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">LinkedIn Profile URL</label>
                <input
                  type="url"
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  className="w-full mt-1.5 p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white outline-none"
                />
              </div>

              <button
                onClick={handleGeneratePost}
                disabled={isGeneratingPost}
                className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-black rounded-2xl shadow-lg shadow-blue-500/20 flex items-center justify-center space-x-2 transition-all cursor-pointer disabled:opacity-50"
              >
                {isGeneratingPost ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Synthesizing Viral Post...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Generate Viral Post & Graphic Banner</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Post Output & Visual Banner Column */}
          <div className="lg:col-span-7 space-y-4">
            {generatedPost ? (
              <div className="space-y-4">
                
                {/* LinkedIn Feed Post Preview Card */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center space-x-3">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-black text-sm shadow-sm">
                        {candidateName.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-black text-slate-900 dark:text-white">{candidateName}</div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">{candidateRole}</div>
                        <div className="text-[10px] text-slate-400 flex items-center space-x-1 mt-0.5">
                          <span>Just now</span>
                          <span>•</span>
                          <Globe className="w-3 h-3 inline" />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleCopy(generatedPost.postText + '\n\n' + generatedPost.hashtags.join(' '), 'full-post')}
                        className="flex items-center space-x-1 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold cursor-pointer"
                      >
                        {copiedKey === 'full-post' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedKey === 'full-post' ? 'Copied' : 'Copy'}</span>
                      </button>

                      <button
                        onClick={handleOpenLinkedInShare}
                        className="flex items-center space-x-1.5 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black shadow-sm cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Post to LinkedIn</span>
                      </button>
                    </div>
                  </div>

                  {/* Hook Headline */}
                  {generatedPost.hookHeadline && (
                    <div className="p-3 bg-amber-50 dark:bg-amber-950/40 rounded-xl border border-amber-200 dark:border-amber-800 text-xs font-extrabold text-amber-900 dark:text-amber-200 flex items-start space-x-2">
                      <Zap className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span><strong>Hook Headline:</strong> {generatedPost.hookHeadline}</span>
                    </div>
                  )}

                  {/* Post Body Content */}
                  <div className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed">
                    {generatedPost.postText}
                  </div>

                  {/* Hashtags Strip */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-2">
                    {generatedPost.hashtags.map((tag, idx) => (
                      <span key={idx} className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Character Length Indicator */}
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500">
                    <span>Optimal LinkedIn post length: 1,200–2,000 characters</span>
                    <span className="font-mono font-bold text-slate-700 dark:text-slate-300">
                      {generatedPost.postText.length} characters
                    </span>
                  </div>
                </div>

                {/* Visual Graphic Banner Designer Card */}
                {generatedPost.bannerGraphic && (
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center space-x-1.5">
                        <Image className="w-4 h-4 text-purple-600" />
                        <span>AI Visual Banner Graphic</span>
                      </h4>

                      {/* Theme Toggle for Banner */}
                      <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-[11px] font-bold">
                        <button
                          onClick={() => setSelectedTheme('dark-cyber')}
                          className={`px-2 py-0.5 rounded-lg cursor-pointer ${selectedTheme === 'dark-cyber' ? 'bg-slate-950 text-cyan-400 shadow-xs' : 'text-slate-500'}`}
                        >
                          Cyber
                        </button>
                        <button
                          onClick={() => setSelectedTheme('gradient-blue')}
                          className={`px-2 py-0.5 rounded-lg cursor-pointer ${selectedTheme === 'gradient-blue' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-500'}`}
                        >
                          Blue
                        </button>
                        <button
                          onClick={() => setSelectedTheme('tech-purple')}
                          className={`px-2 py-0.5 rounded-lg cursor-pointer ${selectedTheme === 'tech-purple' ? 'bg-purple-600 text-white shadow-xs' : 'text-slate-500'}`}
                        >
                          Purple
                        </button>
                      </div>
                    </div>

                    {/* Banner Card Graphic Display */}
                    <div className={`p-8 rounded-2xl border transition-all duration-300 ${
                      selectedTheme === 'gradient-blue'
                        ? 'bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-950 text-white border-blue-700'
                        : selectedTheme === 'tech-purple'
                        ? 'bg-gradient-to-br from-purple-900 via-indigo-950 to-slate-950 text-white border-purple-700'
                        : 'bg-slate-950 text-slate-100 border-slate-800 shadow-2xl'
                    }`}>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/10 text-cyan-300 font-bold">
                            ARCHITECTURE HIGHLIGHT
                          </span>
                          <span className="text-xs font-black opacity-80">{candidateName}</span>
                        </div>

                        <div className="space-y-1">
                          <h5 className="text-xl sm:text-2xl font-black tracking-tight leading-snug">
                            {generatedPost.bannerGraphic.bannerTitle}
                          </h5>
                          <p className="text-xs sm:text-sm opacity-80 font-medium">
                            {generatedPost.bannerGraphic.bannerSubtitle}
                          </p>
                        </div>

                        {generatedPost.bannerGraphic.codeSnippetOrQuote && (
                          <div className="p-3 bg-black/40 rounded-xl border border-white/10 font-mono text-[11px] text-cyan-300">
                            "{generatedPost.bannerGraphic.codeSnippetOrQuote}"
                          </div>
                        )}

                        <div className="flex flex-wrap gap-2 pt-2">
                          {generatedPost.bannerGraphic.featuredBadges.map((badge, idx) => (
                            <span key={idx} className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold bg-white/10 text-white">
                              {badge}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Engagement Estimation Metrics */}
                    {generatedPost.engagementMetrics && (
                      <div className="grid grid-cols-3 gap-3 pt-2 text-center">
                        <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800">
                          <div className="text-base font-black text-blue-600 dark:text-blue-400">
                            {generatedPost.engagementMetrics.estimatedReachScore}/100
                          </div>
                          <div className="text-[10px] text-slate-500 uppercase font-bold mt-0.5">Reach Score</div>
                        </div>
                        <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800">
                          <div className="text-xs font-extrabold text-slate-800 dark:text-slate-200 truncate">
                            {generatedPost.engagementMetrics.recommendedPostTime}
                          </div>
                          <div className="text-[10px] text-slate-500 uppercase font-bold mt-0.5">Best Time</div>
                        </div>
                        <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800">
                          <div className="text-xs font-extrabold text-slate-800 dark:text-slate-200 truncate">
                            Tech Leaders
                          </div>
                          <div className="text-[10px] text-slate-500 uppercase font-bold mt-0.5">Audience</div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

              </div>
            ) : (
              /* Empty state before generating */
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-3xl bg-blue-50 dark:bg-slate-800 flex items-center justify-center mx-auto text-blue-600 dark:text-blue-400">
                  <PenTool className="w-8 h-8" />
                </div>
                <h4 className="text-base font-black text-slate-900 dark:text-white">
                  Ready to Craft Your High-Impact Post
                </h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                  Select your objective on the left and click "Generate Viral Post" to create high-performing content with graphic banners and hashtags.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: PROFILE & RECRUITER SEO OPTIMIZER */}
      {activeTab === 'profile' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center space-x-2">
                <Award className="w-5 h-5 text-blue-600" />
                <span>LinkedIn Recruiter Search & Profile Optimization</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Generate high-ranking headlines, rich "About" summaries, and recruiter keyword endorsements for {candidateName}.
              </p>
            </div>

            <button
              onClick={handleGenerateProfile}
              disabled={isLoadingProfile}
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-5 py-2.5 rounded-2xl text-xs shadow-md transition-all cursor-pointer disabled:opacity-50 shrink-0"
            >
              {isLoadingProfile ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Optimizing Profile...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>{profile ? 'Regenerate Profile' : 'Generate Profile SEO'}</span>
                </>
              )}
            </button>
          </div>

          {profile ? (
            <div className="space-y-6">
              
              {/* 3 Optimized Headlines */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
                <h4 className="text-xs font-black uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Headline Variations (Max 220 Chars)
                </h4>

                <div className="space-y-3">
                  {/* Headline 1 */}
                  <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-extrabold text-blue-700 dark:text-blue-300">Option 1: SEO Algorithm Optimized</span>
                      <span className="text-[11px] font-mono text-slate-500">
                        {profile.headlines.seoOptimized.length}/220 chars
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white leading-relaxed">
                      {profile.headlines.seoOptimized}
                    </p>
                    <button
                      onClick={() => handleCopy(profile.headlines.seoOptimized, 'headline-seo')}
                      className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-1 cursor-pointer pt-1"
                    >
                      {copiedKey === 'headline-seo' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedKey === 'headline-seo' ? 'Copied to Clipboard' : 'Copy Headline'}</span>
                    </button>
                  </div>

                  {/* Headline 2 */}
                  <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-extrabold text-purple-700 dark:text-purple-300">Option 2: Impact & Leadership Focused</span>
                      <span className="text-[11px] font-mono text-slate-500">
                        {profile.headlines.impactLeader.length}/220 chars
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white leading-relaxed">
                      {profile.headlines.impactLeader}
                    </p>
                    <button
                      onClick={() => handleCopy(profile.headlines.impactLeader, 'headline-leader')}
                      className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-1 cursor-pointer pt-1"
                    >
                      {copiedKey === 'headline-leader' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedKey === 'headline-leader' ? 'Copied to Clipboard' : 'Copy Headline'}</span>
                    </button>
                  </div>

                  {/* Headline 3 */}
                  <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-extrabold text-emerald-700 dark:text-emerald-300">Option 3: Technical Specialist</span>
                      <span className="text-[11px] font-mono text-slate-500">
                        {profile.headlines.technicalSpecialist.length}/220 chars
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white leading-relaxed">
                      {profile.headlines.technicalSpecialist}
                    </p>
                    <button
                      onClick={() => handleCopy(profile.headlines.technicalSpecialist, 'headline-tech')}
                      className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-1 cursor-pointer pt-1"
                    >
                      {copiedKey === 'headline-tech' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedKey === 'headline-tech' ? 'Copied to Clipboard' : 'Copy Headline'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* High-Converting About Summary */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    High-Converting "About" Summary (Max 2,600 Chars)
                  </h4>
                  <div className="flex items-center space-x-3 text-xs">
                    <span className="font-mono text-slate-500">{profile.aboutBio.length}/2,600 chars</span>
                    <button
                      onClick={() => handleCopy(profile.aboutBio, 'about-bio')}
                      className="flex items-center space-x-1 px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg font-bold hover:bg-slate-200 cursor-pointer"
                    >
                      {copiedKey === 'about-bio' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedKey === 'about-bio' ? 'Copied' : 'Copy About Bio'}</span>
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm whitespace-pre-wrap leading-relaxed text-slate-800 dark:text-slate-200">
                  {profile.aboutBio}
                </div>
              </div>

              {/* Skills & Featured Highlights Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Top Recruiter Search Keywords */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-black uppercase tracking-wider text-slate-600 dark:text-slate-400">
                      Recruiter Keyword Tags
                    </h4>
                    <button
                      onClick={() => handleCopy(profile.topSkillsToFeature.join(', '), 'skills-copy')}
                      className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                    >
                      {copiedKey === 'skills-copy' ? 'Copied All' : 'Copy All'}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.topSkillsToFeature.map((skill, idx) => (
                      <span key={idx} className="px-3 py-1 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 rounded-xl text-xs font-semibold border border-blue-200 dark:border-blue-800">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Featured Highlights Bullets */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    Featured Accomplishments
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                    {profile.featuredHighlights.map((hl, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-3xl bg-blue-50 dark:bg-slate-800 flex items-center justify-center mx-auto text-blue-600 dark:text-blue-400">
                <UserCheck className="w-8 h-8" />
              </div>
              <h4 className="text-base font-black text-slate-900 dark:text-white">
                Generate Optimized Headlines & Bio
              </h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                Click "Generate Profile SEO" above to create algorithm-friendly headlines, a high-converting About section, and top recruiter keyword endorsements.
              </p>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: INMAIL & OUTREACH HUB */}
      {activeTab === 'outreach' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
              <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center space-x-2">
                <Send className="w-4 h-4 text-blue-600" />
                <span>Message Settings</span>
              </h3>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Outreach Objective</label>
                <select
                  value={outreachType}
                  onChange={(e) => setOutreachType(e.target.value as any)}
                  className="w-full mt-1.5 p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-white outline-none"
                >
                  <option value="connection-note">Connection Request (Max 300 Chars)</option>
                  <option value="recruiter-pitch">Message to Recruiter / Talent Lead</option>
                  <option value="hiring-manager">Message to Engineering Manager</option>
                  <option value="recommendation">LinkedIn Recommendation Request</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Recipient First Name</label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="e.g. Alex"
                  className="w-full mt-1.5 p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Target Company</label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Google"
                  className="w-full mt-1.5 p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div className="p-3 bg-blue-50 dark:bg-blue-950/40 rounded-xl border border-blue-200 dark:border-blue-800 text-[11px] text-blue-900 dark:text-blue-300">
                <strong>Pro-Tip:</strong> Standard LinkedIn connection notes allow a strict maximum of 300 characters without Premium. Keep it focused on mutual alignment!
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h4 className="text-sm font-black text-slate-900 dark:text-white">
                    Personalized Outreach Message Draft
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Tailored for {recipientName} at {companyName}
                  </p>
                </div>
                <button
                  onClick={() => handleCopy(getOutreachMessage(), 'outreach-copy')}
                  className="flex items-center space-x-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black cursor-pointer shadow-sm"
                >
                  {copiedKey === 'outreach-copy' ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'outreach-copy' ? 'Copied Message' : 'Copy Message'}</span>
                </button>
              </div>

              <div className="p-5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-medium whitespace-pre-wrap leading-relaxed text-slate-800 dark:text-slate-200">
                {getOutreachMessage()}
              </div>

              {/* Character Limit Badge */}
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  {outreachType === 'connection-note' ? 'LinkedIn Connection Note Limit' : 'Estimated message length'}
                </span>
                <span className={`font-mono font-bold ${
                  outreachType === 'connection-note' && getOutreachMessage().length > 300
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-emerald-600 dark:text-emerald-400'
                }`}>
                  {getOutreachMessage().length}{outreachType === 'connection-note' ? '/300 chars' : ' chars'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
