import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  Clock,
  ShieldCheck,
  X,
  Sparkles,
  ArrowRight,
  Zap
} from 'lucide-react';

interface DailyLimitModalProps {
  isOpen: boolean;
  onClose: () => void;
  usageCount: number;
  dailyLimit: number;
  isSignedUp?: boolean;
  resetTime?: string;
  onOpenAuthModal?: () => void;
}

export const DailyLimitModal: React.FC<DailyLimitModalProps> = ({
  isOpen,
  onClose,
  usageCount,
  dailyLimit,
  isSignedUp = false,
  resetTime,
  onOpenAuthModal,
}) => {
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number }>({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    const calculateTimeLeft = () => {
      const now = new Date();
      const target = resetTime
        ? new Date(resetTime)
        : new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1));

      const diffMs = Math.max(0, target.getTime() - now.getTime());
      const hours = Math.floor(diffMs / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);

      setTimeLeft({ hours, minutes, seconds });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearInterval(interval);
    };
  }, [isOpen, resetTime, onClose]);

  if (!isOpen) return null;

  const progressPct = dailyLimit > 0 ? Math.min(100, Math.round((usageCount / dailyLimit) * 100)) : 0;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="daily-limit-title"
    >
      <div
        className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 max-w-lg w-full max-h-[90dvh] flex flex-col overflow-hidden relative my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Banner */}
        <div className="bg-[#001F56] p-5 sm:p-6 text-white relative shrink-0 border-b border-slate-800">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close daily usage popup"
            className="absolute right-4 top-4 p-1.5 rounded-full text-slate-200 hover:text-white bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-2 text-[#fcbc19] text-xs font-black uppercase tracking-widest mb-2 pr-8">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Free Daily Usage Limit</span>
          </div>

          <h2 id="daily-limit-title" className="text-xl sm:text-2xl font-black tracking-tight text-white leading-snug pr-6">
            {usageCount >= dailyLimit
              ? `You have used all ${dailyLimit} free analyses today.`
              : `${Math.max(0, dailyLimit - usageCount)} of ${dailyLimit} free analyses remaining today.`}
          </h2>

          <p className="text-xs text-slate-200 mt-2 font-medium leading-relaxed">
            Every free user (guest or signed-in) receives <strong>{dailyLimit} free AI resume analyses per day</strong>. Usage resets automatically every day.
          </p>
        </div>

        {/* Modal Body Content */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto">
          {/* Usage Meter Box */}
          <div className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between text-xs font-extrabold text-slate-700 dark:text-slate-200 gap-2 flex-wrap">
              <span className="flex items-center space-x-1.5">
                <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Daily Free Quota</span>
              </span>
              <span className={usageCount >= dailyLimit ? 'text-rose-600 dark:text-rose-400 font-black' : 'text-emerald-700 dark:text-emerald-400 font-black'}>
                {usageCount} / {dailyLimit} Used
              </span>
            </div>

            <div className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden p-0.5">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  usageCount >= dailyLimit
                    ? 'bg-gradient-to-r from-amber-500 to-rose-600'
                    : 'bg-emerald-600'
                }`}
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-semibold">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                Resets in
              </span>
              <span className="font-mono text-slate-800 dark:text-slate-200 font-bold">
                {String(timeLeft.hours).padStart(2, '0')}h {String(timeLeft.minutes).padStart(2, '0')}m {String(timeLeft.seconds).padStart(2, '0')}s
              </span>
            </div>
          </div>

          {/* Account Benefits Callout for Guests */}
          {!isSignedUp && onOpenAuthModal && (
            <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center space-x-1.5 text-emerald-900 dark:text-emerald-300">
                  <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="font-black text-sm">Create a Free Account</span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                  Same <strong>{dailyLimit} free analyses per day</strong>, plus save your resume history and auto-sync your portfolio &amp; profile.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAuthModal();
                }}
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl shadow-xs transition-all flex items-center space-x-1.5 shrink-0 cursor-pointer"
              >
                <span>Sign In / Register</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Plan Summary */}
          <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
            <h4 className="font-extrabold text-slate-900 dark:text-white flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Transparent Free Access</span>
            </h4>
            <p className="leading-relaxed">
              Guests and standard free accounts both get <strong>{dailyLimit} free AI resume analyses per day</strong> with no hidden charges or credit card required.
            </p>
          </div>

          {/* Action buttons */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 bg-[#001F56] hover:bg-emerald-600 text-white font-extrabold text-xs rounded-xl transition-all shadow-md flex items-center justify-center cursor-pointer"
            >
              <span>Close</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

