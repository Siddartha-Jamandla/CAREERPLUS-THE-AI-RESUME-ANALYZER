import React, { useEffect } from 'react';
import { X, ShieldCheck, Lock, FileText, CheckCircle2 } from 'lucide-react';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: 'privacy' | 'terms' | 'security' | 'rights';
  setActiveSection: (sec: 'privacy' | 'terms' | 'security' | 'rights') => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  isOpen,
  onClose,
  activeSection,
  setActiveSection,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-slate-900/80 backdrop-blur-xs animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div
        className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 max-w-2xl w-full max-h-[90dvh] flex flex-col overflow-hidden relative my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Banner */}
        <div className="bg-[#001F56] text-white p-4 sm:p-6 flex items-center justify-between gap-3 border-b border-slate-800 shrink-0">
          <div className="flex items-center space-x-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-emerald-500/20 border border-emerald-400/30 rounded-2xl flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />
            </div>
            <div className="min-w-0">
              <h2 id="legal-modal-title" className="text-base sm:text-lg font-black tracking-tight text-white truncate">
                Legal &amp; Compliance Center
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-300 truncate">
                CareerPlus+ AI Resume Analyzer • Enterprise Trust Framework
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal popup"
            className="p-2 rounded-full text-slate-200 hover:text-white bg-white/10 hover:bg-white/20 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 border-b border-slate-200 dark:border-slate-700 text-xs font-bold overflow-x-auto shrink-0 gap-1">
          <button
            type="button"
            onClick={() => setActiveSection('privacy')}
            className={`px-3 sm:px-4 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
              activeSection === 'privacy'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-emerald-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => setActiveSection('terms')}
            className={`px-3 sm:px-4 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
              activeSection === 'terms'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-emerald-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Terms of Service
          </button>
          <button
            type="button"
            onClick={() => setActiveSection('security')}
            className={`px-3 sm:px-4 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
              activeSection === 'security'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-emerald-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Security Center
          </button>
          <button
            type="button"
            onClick={() => setActiveSection('rights')}
            className={`px-3 sm:px-4 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
              activeSection === 'rights'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-emerald-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            All Rights Reserved
          </button>
        </div>

        {/* Scrollable Modal Content */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
          {activeSection === 'privacy' && (
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-blue-600 dark:text-emerald-400 font-extrabold text-sm border-b border-slate-100 dark:border-slate-800 pb-2">
                <Lock className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Candidate Data Privacy &amp; Retention Policy</span>
              </div>
              <p>
                CareerPlus+ AI Resume Analyzer is committed to strict candidate data privacy. Your uploaded resume, pasted text, and job descriptions are analyzed solely to generate your ATS match report, skill-gap breakdown, and feedback suggestions.
              </p>
              <div className="bg-slate-50 dark:bg-slate-800/80 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1.5">
                <div className="font-extrabold text-slate-900 dark:text-white flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Your Resume Data Is Never Sold</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-xs">
                  We never sell, rent, or trade your personal information, contact email, or resume content to recruiters, third parties, or advertising networks.
                </p>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                When logged into a registered account, your saved analysis history is tied to your account for your personal career tracking and can be removed at any time from your profile.
              </p>
            </div>
          )}

          {activeSection === 'terms' && (
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-blue-600 dark:text-emerald-400 font-extrabold text-sm border-b border-slate-100 dark:border-slate-800 pb-2">
                <FileText className="w-4 h-4 text-blue-600 dark:text-emerald-400 shrink-0" />
                <span>Terms of Service Agreement</span>
              </div>
              <p>
                By accessing or using CareerPlus+ AI Resume Analyzer, you agree to be bound by these Terms of Service.
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-600 dark:text-slate-300 text-xs">
                <li><strong>Permitted Use:</strong> You may use the platform for personal career development, resume enhancement, and mock interview practice.</li>
                <li><strong>Honest Recommendations:</strong> AI suggestions, rewritten bullets, and skill prompts are advisory. Only include skills, metrics, and experiences that accurately reflect your real background.</li>
                <li><strong>Daily Free Usage Limit:</strong> Free users receive <strong>5 free AI analyses per day</strong> (guests and standard free accounts alike) to maintain platform performance and reliability.</li>
              </ul>
            </div>
          )}

          {activeSection === 'security' && (
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400 font-extrabold text-sm border-b border-slate-100 dark:border-slate-800 pb-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Enterprise Security &amp; Encryption</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl">
                  <div className="font-extrabold text-emerald-900 dark:text-emerald-300">256-Bit SSL Encryption</div>
                  <div className="text-slate-600 dark:text-slate-300 mt-1">All data transmitted between browser and server is encrypted in transit.</div>
                </div>
                <div className="p-3.5 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 rounded-2xl">
                  <div className="font-extrabold text-blue-900 dark:text-blue-200">Sandboxed Processing</div>
                  <div className="text-slate-600 dark:text-slate-300 mt-1">Server API calls proxy AI requests safely without exposing client credentials.</div>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'rights' && (
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400 font-extrabold text-sm border-b border-slate-100 dark:border-slate-800 pb-2">
                <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0" />
                <span>© 2026 CareerPlus+ AI Resume Analyzer. All Rights Reserved.</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                All brand marks, logos, user interface designs, AI feedback algorithms, and visual assets (including the CareerPlus+ trademark and official logo suite) are protected intellectual property.
              </p>
              <div className="p-3.5 bg-[#001F56] text-white rounded-2xl text-xs space-y-1">
                <div className="font-bold text-[#fcbc19]">Official Platform Version</div>
                <div>CareerPlus+ AI Resume Analyzer v3.6 • Build 2026.12</div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Close */}
        <div className="p-3.5 sm:p-4 bg-slate-50 dark:bg-slate-800/90 border-t border-slate-200 dark:border-slate-700 flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-[#001F56] hover:bg-emerald-600 text-white font-extrabold text-xs rounded-xl transition-all cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

