import React, { useMemo, useState } from 'react';
import { Target, AlertTriangle, CheckCircle2, BookOpen, Clock, Sparkles, Table2, XCircle } from 'lucide-react';
import { ResumeAnalysisResult } from '../types';
import { formatDurationWithUnit } from '../utils/helpers';

interface SkillGapMatrixProps {
  result: ResumeAnalysisResult;
  targetRole: string;
}

export const SkillGapMatrix: React.FC<SkillGapMatrixProps> = ({ result, targetRole }) => {
  const { missingCriticalSkills = [], matchingSkills = [], learningRoadmap = [] } = result.skillGapAnalysis;
  const missingKeywords = result.atsOptimization?.missingKeywords || [];
  const [tableFilter, setTableFilter] = useState<'all' | 'missing' | 'matched'>('all');

  const keywordRows = useMemo(() => {
    const seen = new Set<string>();
    const rows: Array<{
      keyword: string;
      category: string;
      importance: string;
      status: 'Matched' | 'Missing';
      note: string;
    }> = [];

    for (const item of missingCriticalSkills) {
      const key = (item.skill || '').trim().toLowerCase();
      if (!key || seen.has(key)) continue;
      seen.add(key);
      rows.push({
        keyword: item.skill,
        category: item.category || 'Job Requirement',
        importance: item.importance || 'High',
        status: 'Missing',
        note: 'Suggestion — add only if true',
      });
    }

    for (const kw of missingKeywords) {
      const key = (kw || '').trim().toLowerCase();
      if (!key || seen.has(key)) continue;
      seen.add(key);
      rows.push({
        keyword: kw,
        category: 'ATS Keyword',
        importance: 'Recommended',
        status: 'Missing',
        note: 'Suggestion — add only if true',
      });
    }

    for (const item of matchingSkills) {
      const key = (item.skill || '').trim().toLowerCase();
      if (!key || seen.has(key)) continue;
      seen.add(key);
      rows.push({
        keyword: item.skill,
        category: item.category || 'Verified Skill',
        importance: 'Found in Resume',
        status: 'Matched',
        note: 'Detected in resume',
      });
    }

    return rows;
  }, [missingCriticalSkills, missingKeywords, matchingSkills]);

  const missingTotal = keywordRows.filter((r) => r.status === 'Missing').length;
  const matchedTotal = keywordRows.filter((r) => r.status === 'Matched').length;
  const matchRate =
    matchedTotal + missingTotal > 0
      ? Math.round((matchedTotal / (matchedTotal + missingTotal)) * 100)
      : result.skillsMatchScore;

  const visibleRows =
    tableFilter === 'all'
      ? keywordRows
      : keywordRows.filter((r) => r.status.toLowerCase() === tableFilter);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header Info */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-blue-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Target className="w-4 h-4" />
            <span>Matched &amp; Missing Skills Analysis</span>
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Competency Benchmark for <span className="text-blue-600 dark:text-emerald-400">{targetRole}</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm mt-1">
            Side-by-side comparison of skills found in your resume versus keywords requested by the job description.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <div className="px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-center">
            <div className="text-lg font-black text-emerald-700 dark:text-emerald-300 leading-none">{matchedTotal}</div>
            <div className="text-[10px] font-bold text-emerald-800 dark:text-emerald-400 uppercase mt-0.5">Matched</div>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-center">
            <div className="text-lg font-black text-rose-700 dark:text-rose-300 leading-none">{missingTotal}</div>
            <div className="text-[10px] font-bold text-rose-800 dark:text-rose-400 uppercase mt-0.5">Missing</div>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-center">
            <div className="text-lg font-black text-[#012758] dark:text-white leading-none">{matchRate}%</div>
            <div className="text-[10px] font-bold text-slate-600 dark:text-slate-300 uppercase mt-0.5">Coverage</div>
          </div>
        </div>
      </div>

      {/* Prominent Keyword Comparison Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center space-x-2">
            <Table2 className="w-5 h-5 text-blue-600 dark:text-emerald-400 shrink-0" />
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                Keyword Match Table (Matched vs Missing)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Missing keywords are suggestions — add them to your resume only if you genuinely have that skill.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl shrink-0">
            <button
              type="button"
              onClick={() => setTableFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                tableFilter === 'all'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              All ({keywordRows.length})
            </button>
            <button
              type="button"
              onClick={() => setTableFilter('missing')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                tableFilter === 'missing'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40'
              }`}
            >
              Missing ({missingTotal})
            </button>
            <button
              type="button"
              onClick={() => setTableFilter('matched')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                tableFilter === 'matched'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
              }`}
            >
              Matched ({matchedTotal})
            </button>
          </div>
        </div>

        <div className="overflow-x-auto -mx-2 px-2">
          <table className="w-full text-left text-xs sm:text-sm min-w-[560px]">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px] font-bold uppercase tracking-wider border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="py-3 px-4 rounded-tl-lg">Keyword / Skill</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Priority</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 rounded-tr-lg">Guidance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {visibleRows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500 dark:text-slate-400 text-xs">
                    No keywords found for this filter.
                  </td>
                </tr>
              ) : (
                visibleRows.map((row, idx) => (
                  <tr
                    key={`${row.status}-${row.keyword}-${idx}`}
                    className={
                      row.status === 'Missing'
                        ? 'bg-rose-50/30 dark:bg-rose-950/15 hover:bg-rose-50/60 dark:hover:bg-rose-950/30 transition-colors'
                        : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors'
                    }
                  >
                    <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">{row.keyword}</td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-300">{row.category}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                          row.importance === 'Critical'
                            ? 'bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-200'
                            : row.importance === 'High'
                            ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-200'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {row.importance}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {row.status === 'Matched' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[11px] font-extrabold border border-emerald-200 dark:border-emerald-800">
                          <CheckCircle2 className="w-3 h-3" /> Matched
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300 text-[11px] font-extrabold border border-rose-200 dark:border-rose-800">
                          <XCircle className="w-3 h-3" /> Missing
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                      {row.note}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Two Column Grid: Missing Gaps vs Matched Skills */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Missing Skills Section */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3 mb-4 flex-wrap">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-rose-500" />
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                Missing Skills ({missingCriticalSkills.length})
              </h3>
            </div>
            <span className="text-[10px] font-bold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 px-2 py-0.5 rounded">
              Suggestion — add only if true
            </span>
          </div>

          {missingCriticalSkills.length === 0 ? (
            <div className="p-6 text-center text-slate-600 dark:text-slate-300 text-sm bg-slate-50 dark:bg-slate-800 rounded-xl">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
              <span>Great job! No major skill gaps detected for this role.</span>
            </div>
          ) : (
            <div className="space-y-3">
              {missingCriticalSkills.map((item, idx) => {
                const isCritical = item.importance === 'Critical';
                const isHigh = item.importance === 'High';
                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border transition-all ${
                      isCritical
                        ? 'bg-rose-50/50 dark:bg-rose-950/25 border-rose-200 dark:border-rose-800/70'
                        : isHigh
                        ? 'bg-amber-50/50 dark:bg-amber-950/25 border-amber-200 dark:border-amber-800/70'
                        : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-bold text-slate-900 dark:text-white text-sm">{item.skill}</span>
                      <span
                        className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full shrink-0 ${
                          isCritical
                            ? 'bg-rose-100 dark:bg-rose-900/70 text-rose-800 dark:text-rose-200 border border-rose-200 dark:border-rose-700'
                            : isHigh
                            ? 'bg-amber-100 dark:bg-amber-900/70 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-700'
                            : 'bg-blue-100 dark:bg-blue-900/70 text-blue-800 dark:text-blue-200 border border-blue-200 dark:border-blue-700'
                        }`}
                      >
                        {item.importance} Gap
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-2">{item.description}</p>
                    <div className="flex items-center space-x-2 text-[11px]">
                      <span className="text-slate-500 dark:text-slate-400 font-semibold">Category:</span>
                      <span className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium">
                        {item.category}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Matched Skills Section */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
          <div className="flex items-center space-x-2 border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              Matched Skills Found in Resume ({matchingSkills.length})
            </h3>
          </div>

          {matchingSkills.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 p-4 rounded-xl">
              No direct skill matches were detected yet. Paste your full resume text and job description for an accurate match breakdown.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {matchingSkills.map((item, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 text-xs font-bold rounded-lg border border-emerald-200 dark:border-emerald-800 inline-flex items-center gap-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  {item.skill}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recommended Learning & Upskilling Roadmap */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
          <div className="flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-blue-600 dark:text-emerald-400" />
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">Actionable Upskilling &amp; Learning Roadmap</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Recommended project ideas, topics, and courses to close your gaps</p>
            </div>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-200 border border-blue-200 dark:border-blue-800 hidden sm:inline-flex items-center">
            <Sparkles className="w-3 h-3 mr-1" /> Suggested Plan
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {learningRoadmap.map((item, idx) => (
            <div key={idx} className="bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl p-5 space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
                  <span className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900/70 text-blue-800 dark:text-blue-200 font-bold uppercase text-[10px]">
                    {item.type}
                  </span>
                  <span className="flex items-center text-slate-600 dark:text-slate-300 font-medium">
                    <Clock className="w-3 h-3 mr-1 text-slate-400" />
                    {formatDurationWithUnit(item.estimatedTime, 'Weeks')}
                  </span>
                </div>

                <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1">{item.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">{item.rationale}</p>

                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">Key Competencies Covered:</span>
                  <div className="flex flex-wrap gap-1">
                    {item.keyTopics.map((topic, tIdx) => (
                      <span key={tIdx} className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-[11px] font-medium">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

