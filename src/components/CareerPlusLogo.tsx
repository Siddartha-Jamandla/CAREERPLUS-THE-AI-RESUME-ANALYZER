import React from 'react';

export type CareerPlusLogoVariant = 'main' | 'icon' | 'dark' | 'black' | 'mono' | 'white';

interface CareerPlusLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  lightText?: boolean;
  variant?: CareerPlusLogoVariant;
  responsiveIcon?: boolean;
  showSubtitle?: boolean;
}

const MAIN_LOGO_SRC = '/brand/careerplus-main.png';
const ICON_LOGO_SRC = '/brand/careerplus-icon.png';
const DARK_LOCKUP_SRC = '/brand/careerplus-dark-lockup.png';
const BLACK_ICON_SRC = '/brand/careerplus-icon-black.png';
const WHITE_ICON_SRC = '/brand/careerplus-icon-white.png';

/**
 * Official CareerPlus+ Logo Component.
 * Brand rule: The logo image shows ONLY "CareerPlus+".
 * "AI Resume Analyzer" always renders as small HTML text below the logo, never inside the image.
 *
 * Official asset mapping:
 * - main  : Horizontal color CareerPlus+ logo on light backgrounds (header, light footer)
 * - icon  : Square color C+ icon (favicon, app icon, loading screen, compact mobile header)
 * - dark  : Dark navy CareerPlus+ lockup built from official dark C+ icon (dark banners/sections)
 * - black / mono : Black C+ icon on white (print & PDF export screens)
 * - white : White C+ icon on black (only if a black banner needs it)
 */
export const CareerPlusLogo: React.FC<CareerPlusLogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  lightText = false,
  variant,
  responsiveIcon = false,
  showSubtitle = true,
}) => {
  const resolvedVariant: CareerPlusLogoVariant =
    variant ?? (!showText ? 'icon' : lightText ? 'dark' : 'main');

  const mainHeightClasses: Record<'sm' | 'md' | 'lg' | 'xl', string> = {
    sm: 'h-6 sm:h-7',
    md: 'h-7 sm:h-8',
    lg: 'h-9 sm:h-10',
    xl: 'h-11 sm:h-12',
  };

  const darkHeightClasses: Record<'sm' | 'md' | 'lg' | 'xl', string> = {
    sm: 'h-6 sm:h-7',
    md: 'h-7 sm:h-8',
    lg: 'h-9 sm:h-11',
    xl: 'h-11 sm:h-14',
  };

  const iconSizeClasses: Record<'sm' | 'md' | 'lg' | 'xl', string> = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-14 h-14',
  };

  const subtitleSizeClasses: Record<'sm' | 'md' | 'lg' | 'xl', string> = {
    sm: 'text-[8px] tracking-[0.2em]',
    md: 'text-[9px] tracking-[0.22em]',
    lg: 'text-[10px] tracking-[0.24em]',
    xl: 'text-[11px] tracking-[0.26em]',
  };

  // SQUARE COLOR ICON ONLY
  if (resolvedVariant === 'icon') {
    return (
      <div className={`inline-flex items-center shrink-0 ${className}`}>
        <img
          src={ICON_LOGO_SRC}
          alt="CareerPlus+ icon"
          className={`${iconSizeClasses[size]} rounded-xl object-contain bg-white p-0.5 shadow-sm border border-slate-200/80`}
        />
      </div>
    );
  }

  // BLACK ICON (Print & PDF export screens)
  if (resolvedVariant === 'black' || resolvedVariant === 'mono') {
    return (
      <div className={`inline-flex items-center gap-2 shrink-0 ${className}`}>
        <img
          src={BLACK_ICON_SRC}
          alt="CareerPlus+ black icon"
          className={`${iconSizeClasses[size]} rounded-lg object-contain bg-white`}
        />
        {showText && (
          <div className="flex flex-col leading-none">
            <span className="font-black text-black tracking-tight text-sm sm:text-base">
              CareerPlus+
            </span>
            {showSubtitle && (
              <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-neutral-700 mt-0.5">
                AI Resume Analyzer
              </span>
            )}
          </div>
        )}
      </div>
    );
  }

  // WHITE ICON (Only for black banners)
  if (resolvedVariant === 'white') {
    return (
      <div className={`inline-flex items-center gap-2 shrink-0 ${className}`}>
        <img
          src={WHITE_ICON_SRC}
          alt="CareerPlus+ white icon"
          className={`${iconSizeClasses[size]} rounded-xl object-contain bg-black`}
        />
        {showText && (
          <div className="flex flex-col leading-none">
            <span className="font-black text-white tracking-tight text-sm sm:text-base">
              CareerPlus+
            </span>
            {showSubtitle && (
              <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-neutral-300 mt-0.5">
                AI Resume Analyzer
              </span>
            )}
          </div>
        )}
      </div>
    );
  }

  // DARK VERSION (white/green/gold on #001F56 deep navy)
  if (resolvedVariant === 'dark') {
    return (
      <div className={`inline-flex flex-col items-start shrink-0 ${className}`}>
        <img
          src={DARK_LOCKUP_SRC}
          alt="CareerPlus+"
          className={`${darkHeightClasses[size]} w-auto object-contain rounded-lg`}
        />
        {showSubtitle && (
          <span className={`${subtitleSizeClasses[size]} font-extrabold uppercase text-emerald-300 leading-none mt-1 pl-0.5`}>
            AI Resume Analyzer
          </span>
        )}
      </div>
    );
  }

  // PRIMARY MAIN LOGO (on light backgrounds; swaps cleanly to dark version in dark mode)
  return (
    <div className={`inline-flex items-center shrink-0 ${className}`}>
      {responsiveIcon && (
        <div className="flex sm:hidden items-center gap-1.5 min-w-0">
          <img
            src={ICON_LOGO_SRC}
            alt="CareerPlus+"
            className="w-8 h-8 rounded-lg object-contain bg-white p-0.5 border border-slate-200/80 shadow-xs shrink-0"
          />
          {showSubtitle && (
            <div className="flex flex-col leading-none min-w-0">
              <span className="font-black text-[13px] tracking-tight text-[#012758] dark:text-white whitespace-nowrap">
                Career<span className="text-emerald-600 dark:text-emerald-400">Plus+</span>
              </span>
              <span className="text-[6.5px] font-extrabold uppercase tracking-[0.12em] text-slate-600 dark:text-emerald-300 mt-0.5 whitespace-nowrap">
                AI Resume Analyzer
              </span>
            </div>
          )}
        </div>
      )}

      <div className={`${responsiveIcon ? 'hidden sm:flex' : 'flex'} flex-col items-start leading-none`}>
        <img
          src={MAIN_LOGO_SRC}
          alt="CareerPlus+"
          className={`${mainHeightClasses[size]} w-auto object-contain dark:hidden`}
        />
        <img
          src={DARK_LOCKUP_SRC}
          alt="CareerPlus+"
          className={`${mainHeightClasses[size]} w-auto object-contain rounded-md hidden dark:block`}
        />
        {showSubtitle && (
          <span
            className={`${subtitleSizeClasses[size]} font-extrabold uppercase text-[#012758] dark:text-emerald-300 leading-none mt-1 pl-0.5`}
          >
            AI Resume Analyzer
          </span>
        )}
      </div>
    </div>
  );
};
