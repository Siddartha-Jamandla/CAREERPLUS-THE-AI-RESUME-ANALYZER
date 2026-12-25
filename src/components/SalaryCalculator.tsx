import React, { useState } from 'react';
import { DollarSign, IndianRupee, Calculator } from 'lucide-react';
import { ResumeAnalysisResult } from '../types';

interface SalaryCalculatorProps {
  analysis?: ResumeAnalysisResult;
  targetRole?: string;
}

type CurrencyCode = 'INR' | 'USD';

const INDIA_BENCHMARKS = [
  { level: 'Fresher (0–1 yr)', range: '₹4 – 8 LPA', notes: 'Campus / entry-level developer roles in India' },
  { level: 'Junior (1–2 yrs)', range: '₹6 – 12 LPA', notes: 'Python / full-stack product & service roles' },
  { level: 'Mid-Level (2–5 yrs)', range: '₹12 – 24 LPA', notes: 'Independent feature ownership & backend/frontend depth' },
  { level: 'Senior (5+ yrs)', range: '₹25 – 50 LPA', notes: 'System design, leadership & scale ownership' },
];

export const SalaryCalculator: React.FC<SalaryCalculatorProps> = ({
  targetRole = 'Software Developer',
}) => {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');

  // Offer A Inputs
  const [baseA, setBaseA] = useState<number>(600000);
  const [bonusA, setBonusA] = useState<number>(10); // %
  const [stockA, setStockA] = useState<number>(50000); // annual value
  const [signingA, setSigningA] = useState<number>(50000); // 1-time

  // Offer B Inputs
  const [baseB, setBaseB] = useState<number>(800000);
  const [bonusB, setBonusB] = useState<number>(12); // %
  const [stockB, setStockB] = useState<number>(100000); // annual value
  const [signingB, setSigningB] = useState<number>(50000); // 1-time

  const handleSwitchCurrency = (next: CurrencyCode) => {
    if (next === currency) return;
    setCurrency(next);
    if (next === 'INR') {
      setBaseA(600000);
      setBonusA(10);
      setStockA(50000);
      setSigningA(50000);
      setBaseB(800000);
      setBonusB(12);
      setStockB(100000);
      setSigningB(50000);
    } else {
      setBaseA(140000);
      setBonusA(15);
      setStockA(40000);
      setSigningA(10000);
      setBaseB(165000);
      setBonusB(10);
      setStockB(20000);
      setSigningB(15000);
    }
  };

  const formatMoney = (amount: number) => {
    const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
    if (currency === 'INR') {
      return `₹${safe.toLocaleString('en-IN')}`;
    }
    return `$${safe.toLocaleString('en-US')}`;
  };

  const formatLpa = (amount: number) => {
    if (currency !== 'INR') return '';
    return ` (${(amount / 100000).toFixed(2)} LPA)`;
  };

  const symbol = currency === 'INR' ? '₹' : '$';
  const CurrencyIcon = currency === 'INR' ? IndianRupee : DollarSign;

  const bonusValueA = baseA * (bonusA / 100);
  const totalFirstYearA = baseA + bonusValueA + stockA + signingA;
  const totalAnnualA = baseA + bonusValueA + stockA;

  const bonusValueB = baseB * (bonusB / 100);
  const totalFirstYearB = baseB + bonusValueB + stockB + signingB;
  const totalAnnualB = baseB + bonusValueB + stockB;

  const diff = totalFirstYearB - totalFirstYearA;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
            <Calculator className="w-4 h-4" />
            <span>Total Compensation &amp; Offer Benchmarking</span>
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Salary &amp; Total Compensation Evaluator
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm mt-1">
            Compare job offer packages side-by-side in INR (₹) or USD ($) factoring in base salary, annual bonuses, RSUs/equity grants, and signing bonuses.
          </p>
        </div>

        {/* Currency Toggle */}
        <div className="inline-flex items-center rounded-xl bg-slate-100 p-1 border border-slate-200 shrink-0 self-start md:self-center">
          <button
            type="button"
            onClick={() => handleSwitchCurrency('INR')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer flex items-center space-x-1 ${
              currency === 'INR'
                ? 'bg-[#001F56] text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            <IndianRupee className="w-3.5 h-3.5" />
            <span>INR (₹)</span>
          </button>
          <button
            type="button"
            onClick={() => handleSwitchCurrency('USD')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer flex items-center space-x-1 ${
              currency === 'USD'
                ? 'bg-[#001F56] text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            <DollarSign className="w-3.5 h-3.5" />
            <span>USD ($)</span>
          </button>
        </div>
      </div>

      {/* India Salary Range Benchmarks when INR is selected */}
      {currency === 'INR' && (
        <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <h3 className="text-xs sm:text-sm font-extrabold text-emerald-950 uppercase tracking-wide">
              Typical India Software Salary Ranges (Estimated Guidance)
            </h3>
            <span className="text-[11px] font-medium text-emerald-800">
              Varies by city, company tier, and skill set
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {INDIA_BENCHMARKS.map((band) => (
              <div key={band.level} className="bg-white border border-emerald-200/80 rounded-xl p-3">
                <div className="text-[11px] font-bold text-slate-600">{band.level}</div>
                <div className="text-base font-black text-[#001F56] mt-0.5">{band.range}</div>
                <div className="text-[10px] text-slate-500 mt-1">{band.notes}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Offer A */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap border-b border-slate-100 pb-3">
            <h3 className="font-extrabold text-slate-900 text-base flex items-center space-x-2">
              <CurrencyIcon className="w-5 h-5 text-blue-600" />
              <span>Offer Package A (Current / Offer 1)</span>
            </h3>
            <span className="text-xs font-extrabold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
              Year 1: {formatMoney(totalFirstYearA)}{formatLpa(totalFirstYearA)}
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase block mb-1">
                Base Salary ({symbol} / year)
              </label>
              <input
                type="number"
                value={baseA}
                onChange={(e) => setBaseA(Number(e.target.value))}
                className="w-full p-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase block mb-1">Target Annual Bonus (%)</label>
                <input
                  type="number"
                  value={bonusA}
                  onChange={(e) => setBonusA(Number(e.target.value))}
                  className="w-full p-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 uppercase block mb-1">
                  Annual Stock / ESOP ({symbol})
                </label>
                <input
                  type="number"
                  value={stockA}
                  onChange={(e) => setStockA(Number(e.target.value))}
                  className="w-full p-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 uppercase block mb-1">
                Joining / Relocation Bonus ({symbol})
              </label>
              <input
                type="number"
                value={signingA}
                onChange={(e) => setSigningA(Number(e.target.value))}
                className="w-full p-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
              />
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
            <div className="flex items-center justify-between text-slate-700">
              <span>Base Pay:</span>
              <span className="font-bold text-slate-900">{formatMoney(baseA)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-700">
              <span>Estimated Annual Bonus ({bonusA}%):</span>
              <span className="font-bold text-slate-900">{formatMoney(bonusValueA)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-700">
              <span>Annual Stock Grant:</span>
              <span className="font-bold text-slate-900">{formatMoney(stockA)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-900 font-extrabold pt-2 border-t border-slate-200">
              <span>Ongoing Recurring Annual TC:</span>
              <span className="text-blue-600 text-sm">
                {formatMoney(totalAnnualA)}{formatLpa(totalAnnualA)} / yr
              </span>
            </div>
          </div>
        </div>

        {/* Offer B */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap border-b border-slate-100 pb-3">
            <h3 className="font-extrabold text-slate-900 text-base flex items-center space-x-2">
              <CurrencyIcon className="w-5 h-5 text-emerald-600" />
              <span>Offer Package B (Target / Offer 2)</span>
            </h3>
            <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
              Year 1: {formatMoney(totalFirstYearB)}{formatLpa(totalFirstYearB)}
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase block mb-1">
                Base Salary ({symbol} / year)
              </label>
              <input
                type="number"
                value={baseB}
                onChange={(e) => setBaseB(Number(e.target.value))}
                className="w-full p-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase block mb-1">Target Annual Bonus (%)</label>
                <input
                  type="number"
                  value={bonusB}
                  onChange={(e) => setBonusB(Number(e.target.value))}
                  className="w-full p-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 uppercase block mb-1">
                  Annual Stock / ESOP ({symbol})
                </label>
                <input
                  type="number"
                  value={stockB}
                  onChange={(e) => setStockB(Number(e.target.value))}
                  className="w-full p-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 uppercase block mb-1">
                Joining / Relocation Bonus ({symbol})
              </label>
              <input
                type="number"
                value={signingB}
                onChange={(e) => setSigningB(Number(e.target.value))}
                className="w-full p-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
              />
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
            <div className="flex items-center justify-between text-slate-700">
              <span>Base Pay:</span>
              <span className="font-bold text-slate-900">{formatMoney(baseB)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-700">
              <span>Estimated Annual Bonus ({bonusB}%):</span>
              <span className="font-bold text-slate-900">{formatMoney(bonusValueB)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-700">
              <span>Annual Stock Grant:</span>
              <span className="font-bold text-slate-900">{formatMoney(stockB)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-900 font-extrabold pt-2 border-t border-slate-200">
              <span>Ongoing Recurring Annual TC:</span>
              <span className="text-emerald-600 text-sm">
                {formatMoney(totalAnnualB)}{formatLpa(totalAnnualB)} / yr
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Delta Verdict */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-400">Total Compensation Verdict</span>
          <span className="text-xs font-mono text-slate-400">Target Role: {targetRole}</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h4 className="text-lg font-black text-white">
              {diff > 0
                ? `Offer B provides +${formatMoney(diff)}${formatLpa(diff)} higher first-year total earnings.`
                : diff < 0
                ? `Offer A provides +${formatMoney(Math.abs(diff))}${formatLpa(Math.abs(diff))} higher first-year total earnings.`
                : 'Both offer packages provide identical first-year compensation.'}
            </h4>
            <p className="text-xs text-slate-300 mt-1">
              Tip: When negotiating, compare fixed/recurring base salary and vested equity separately from one-time joining bonuses.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

