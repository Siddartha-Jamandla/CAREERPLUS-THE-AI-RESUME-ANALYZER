import React, { useState } from 'react';
import { Wand2, Copy, Check, Sparkles, ArrowRight, RefreshCw, Layers } from 'lucide-react';
import { ResumeAnalysisResult } from '../types';
import { copyToClipboard } from '../utils/helpers';

interface BulletRewriteStudioProps {
  result: ResumeAnalysisResult;
  targetRole: string;
}

export const BulletRewriteStudio: React.FC<BulletRewriteStudioProps> = ({ result, targetRole }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [customBulletInput, setCustomBulletInput] = useState('');
  const [customFocusArea, setCustomFocusArea] = useState('Quantifiable Metrics & Leadership Action Verbs');
  const [customVariations, setCustomVariations] = useState<
    Array<{ label: string; rewrittenBullet: string; keyImprovement: string }>
  >([]);
  const [isRewriting, setIsRewriting] = useState(false);
  const [copiedCustomIndex, setCopiedCustomIndex] = useState<number | null>(null);

  const handleCopyOriginal = (text: string, idx: number) => {
    copyToClipboard(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleCopyCustom = (text: string, idx: number) => {
    copyToClipboard(text);
    setCopiedCustomIndex(idx);
    setTimeout(() => setCopiedCustomIndex(null), 2000);
  };

  const handleGenerateCustomVariations = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customBulletInput.trim()) return;

    setIsRewriting(true);
    try {
      const response = await fetch('/api/rewrite-bullet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bulletText: customBulletInput,
          targetRole,
          focusArea: customFocusArea,
        }),
      });

      const data = await response.json();
      if (data.variations) {
        setCustomVariations(data.variations);
      }
    } catch (err) {
      console.error('Failed to generate custom variations:', err);
    } finally {
      setIsRewriting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-blue-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Wand2 className="w-4 h-4" />
            <span>AI Resume Bullet Point Enhancer</span>
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            High-Impact Bullet Point Rewrite Studio
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm mt-1">
            Turn vague responsibilities into clear, action-verb led achievement bullets. Every rewrite is a <strong>suggestion — add only if true</strong> for your real experience.
          </p>
        </div>
      </div>

      {/* Live Custom Bullet Rewriter Tool */}
      <div className="bg-gradient-to-tr from-[#001F56] to-slate-900 text-white border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-md space-y-6">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-[#fcbc19]" />
          <h3 className="text-base font-bold">Interactive Custom Bullet Generator</h3>
        </div>

        <form onSubmit={handleGenerateCustomVariations} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-200 uppercase tracking-wider mb-1">
              Paste Any Resume Bullet Point to Rewrite
            </label>
            <textarea
              rows={2}
              required
              value={customBulletInput}
              onChange={(e) => setCustomBulletInput(e.target.value)}
              placeholder="e.g. Responsible for managing company website and helping fix bugs..."
              className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-900/80 text-white placeholder-slate-400 text-xs sm:text-sm focus:ring-2 focus:ring-emerald-400 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-200 uppercase tracking-wider mb-1">
                Target Role Alignment
              </label>
              <input
                type="text"
                value={targetRole}
                disabled
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-800/80 text-slate-200 text-xs font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-200 uppercase tracking-wider mb-1">
                Enhancement Focus
              </label>
              <select
                value={customFocusArea}
                onChange={(e) => setCustomFocusArea(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-900 text-white text-xs font-semibold"
              >
                <option value="Quantifiable Metrics & Leadership Action Verbs">Quantifiable Metrics &amp; Action Verbs</option>
                <option value="Technical Depth & Architecture Keywords">Technical Depth &amp; Architecture</option>
                <option value="Business ROI & Cost Savings Impact">Business ROI &amp; Cost Savings</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={isRewriting}
            className="w-full py-3 px-5 rounded-full bg-emerald-600 hover:bg-emerald-700 font-bold text-xs sm:text-sm text-white transition-all flex items-center justify-center space-x-2 shadow-sm cursor-pointer disabled:opacity-50"
          >
            {isRewriting ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-emerald-100" />
                <span>Rewriting with CareerPlus+ AI...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4 text-emerald-100" />
                <span>Generate Suggested Bullet Variations</span>
              </>
            )}
          </button>
        </form>

        {/* Custom Generated Variations Output */}
        {customVariations.length > 0 && (
          <div className="pt-4 border-t border-slate-700 space-y-3">
            <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-100 text-xs font-semibold">
              <strong>Only add metrics that are true.</strong> Replace any <code className="font-mono bg-black/30 px-1 rounded">[add your number]</code> placeholder with your real figures or remove that clause.
            </div>
            <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
              AI Suggestions — Add Only If True:
            </h4>
            <div className="grid grid-cols-1 gap-3">
              {customVariations.map((varItem, idx) => (
                <div key={idx} className="bg-slate-900/90 border border-slate-700 rounded-xl p-4 text-xs space-y-2">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded bg-emerald-900/70 text-emerald-200 border border-emerald-700 text-[10px] font-bold uppercase">
                      Suggestion — {varItem.label} (add only if true)
                    </span>
                    <button
                      onClick={() => handleCopyCustom(varItem.rewrittenBullet, idx)}
                      className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold flex items-center space-x-1 cursor-pointer"
                    >
                      {copiedCustomIndex === idx ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-400">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-slate-300" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-white font-mono text-xs leading-relaxed">{varItem.rewrittenBullet}</p>
                  <p className="text-[11px] text-slate-300">
                    <strong className="text-emerald-300">Why it works:</strong> {varItem.keyImprovement}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Pre-Analyzed Bullet Improvements from Analysis Result */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Layers className="w-5 h-5 text-blue-600 dark:text-emerald-400" />
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Detected Weak Bullets &amp; Suggested Upgrades</h3>
          </div>
          <span className="text-[11px] font-bold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 px-2.5 py-1 rounded-lg">
            Only add metrics that are true.
          </span>
        </div>

        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs">
          <strong>Only add metrics that are true.</strong> Any <span className="font-mono">[add your number]</span> placeholder should be replaced with your actual verified result or removed before submitting your resume.
        </div>

        <div className="space-y-4">
          {result.bulletPointEnhancements.map((bullet, idx) => (
            <div key={idx} className="bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl p-5 space-y-3">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Original */}
                <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
                  <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider block mb-1">
                    Original Resume Bullet:
                  </span>
                  <p className="text-xs text-slate-700 dark:text-slate-200 font-mono leading-relaxed">{bullet.originalBullet}</p>
                </div>

                {/* Improved */}
                <div className="p-3 bg-emerald-50/70 dark:bg-emerald-950/40 rounded-lg border border-emerald-200 dark:border-emerald-800 relative">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider">
                      Suggestion (add only if true):
                    </span>
                    <button
                      onClick={() => handleCopyOriginal(bullet.improvedBullet, idx)}
                      className="px-2 py-0.5 rounded bg-white dark:bg-slate-800 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 hover:bg-emerald-100 dark:hover:bg-slate-700 text-[11px] font-bold flex items-center space-x-1 cursor-pointer shrink-0"
                    >
                      {copiedIndex === idx ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-slate-900 dark:text-slate-100 font-mono font-semibold leading-relaxed">
                    {bullet.improvedBullet}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs pt-2 border-t border-slate-200/60 dark:border-slate-700">
                <span className="text-slate-600 dark:text-slate-300">
                  <strong className="text-slate-800 dark:text-white">Key Upgrade:</strong> {bullet.impactReason}
                </span>
                <span className="px-2.5 py-0.5 bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-200 border border-blue-200 dark:border-blue-800 text-[11px] font-bold rounded shrink-0">
                  Metric placeholder: {bullet.metricAdded}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

