import React, { useState, useEffect } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Sparkles, CheckCircle } from 'lucide-react';
import { ResumeAnalysisResult } from '../types';
import {
  DifficultyLevel,
  DIFFICULTY_OPTIONS,
  detectDefaultDifficulty,
  resolveQuestionsForDifficulty,
} from '../utils/levelQuestionBank';

interface InterviewPrepViewProps {
  result: ResumeAnalysisResult;
}

export const InterviewPrepView: React.FC<InterviewPrepViewProps> = ({ result }) => {
  const { tailoredInterviewQuestions, extractedDetails } = result;
  const targetRole = extractedDetails?.currentRole || 'Software Developer';
  const detectedLevel = detectDefaultDifficulty(
    targetRole,
    extractedDetails?.experienceLevel,
    extractedDetails?.yearsExperience
  );

  const [selectedLevel, setSelectedLevel] = useState<DifficultyLevel>(detectedLevel);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  useEffect(() => {
    setSelectedLevel(detectedLevel);
    setExpandedIndex(0);
  }, [detectedLevel]);

  const activeQuestions = resolveQuestionsForDifficulty(
    selectedLevel,
    detectedLevel,
    targetRole,
    tailoredInterviewQuestions
  );

  const toggleExpand = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
            <HelpCircle className="w-4 h-4" />
            <span>Interview Gap Anticipation</span>
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Tailored Interview Questions &amp; Strategies
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm mt-1">
            Practice questions matched to your experience level and target role. Switch difficulty anytime.
          </p>
        </div>

        {/* Difficulty Selector */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 shrink-0 self-start lg:self-center">
          {DIFFICULTY_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              title={opt.subtitle}
              onClick={() => {
                setSelectedLevel(opt.value);
                setExpandedIndex(0);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                selectedLevel === opt.value
                  ? 'bg-[#001F56] text-white shadow-xs'
                  : 'text-slate-700 hover:bg-white/70'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Active Level Indicator */}
      <div className="text-xs text-slate-600 px-1 flex flex-wrap items-center justify-between gap-2">
        <span>
          Showing <strong className="text-slate-900 capitalize">{selectedLevel}</strong> level questions (
          {DIFFICULTY_OPTIONS.find((o) => o.value === selectedLevel)?.subtitle})
        </span>
        <span className="text-slate-500">{activeQuestions.length} questions</span>
      </div>

      {/* Questions Accordion List */}
      <div className="space-y-3">
        {activeQuestions.map((q, idx) => {
          const isExpanded = expandedIndex === idx;
          return (
            <div
              key={`${selectedLevel}-${idx}`}
              className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden transition-all"
            >
              <button
                type="button"
                onClick={() => toggleExpand(idx)}
                className="w-full text-left p-5 flex items-start justify-between space-x-3 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                        q.category === 'Skill Gap'
                          ? 'bg-rose-100 text-rose-800'
                          : q.category === 'Technical'
                          ? 'bg-indigo-100 text-indigo-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {q.category}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold">Question #{idx + 1}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug break-words whitespace-normal">
                    {q.question}
                  </h3>
                </div>

                <div className="p-1 rounded-lg bg-slate-100 text-slate-600 shrink-0">
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </button>

              {isExpanded && (
                <div className="px-5 pb-5 pt-2 border-t border-slate-100 space-y-3 text-xs sm:text-sm bg-slate-50/50">
                  <div className="p-3 bg-indigo-50/60 border border-indigo-100 rounded-xl text-indigo-950">
                    <span className="font-bold mb-1 text-indigo-900 flex items-center space-x-1">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Why Interviewers Ask This:</span>
                    </span>
                    <p className="text-slate-700 leading-relaxed break-words">{q.whyAsked}</p>
                  </div>

                  <div className="p-3 bg-emerald-50/60 border border-emerald-100 rounded-xl text-emerald-950">
                    <span className="font-bold mb-1 text-emerald-900 flex items-center space-x-1">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Winning Answer Strategy:</span>
                    </span>
                    <p className="text-slate-700 leading-relaxed whitespace-pre-line break-words">
                      {q.winningAnswerStrategy}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

