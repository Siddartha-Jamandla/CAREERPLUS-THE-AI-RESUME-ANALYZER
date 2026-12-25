import React, { useState, useEffect } from 'react';
import { Mic, RefreshCw, Award, Bot, Sparkles, Zap } from 'lucide-react';
import { ResumeAnalysisResult, MockInterviewEvaluation } from '../types';
import {
  DifficultyLevel,
  DIFFICULTY_OPTIONS,
  detectDefaultDifficulty,
  resolveQuestionsForDifficulty,
} from '../utils/levelQuestionBank';

interface MockInterviewRoomProps {
  analysis: ResumeAnalysisResult;
  targetRole: string;
}

const PERSONAS_BY_LEVEL: Record<DifficultyLevel, Array<{ id: string; name: string; desc: string }>> = {
  fresher: [
    { id: 'Supportive Technical Mentor', name: 'Junior Developer Hiring Manager', desc: 'Checks core fundamentals, project clarity, willingness to learn, and debugging mindset.' },
    { id: 'Early-Career HR Recruiter', name: 'Campus / Early-Career Recruiter', desc: 'Evaluates communication, teamwork, academic/personal projects, and curiosity.' },
    { id: 'Engineering Team Lead', name: 'Friendly Engineering Team Lead', desc: 'Focuses on clean basic code, SQL/Git habits, and how you handle getting stuck.' },
  ],
  junior: [
    { id: 'Junior Developer Hiring Manager', name: 'Junior Developer Hiring Manager', desc: 'Checks practical coding, debugging, API basics, and test/edge-case awareness.' },
    { id: 'Early-Career HR Recruiter', name: 'Talent Acquisition Specialist', desc: 'Evaluates collaboration, code reviews, growth mindset, and communication.' },
    { id: 'Engineering Team Lead', name: 'Engineering Team Lead', desc: 'Probes problem decomposition, clean maintainable code, and task ownership.' },
  ],
  mid: [
    { id: 'Engineering Hiring Manager', name: 'Engineering Hiring Manager', desc: 'Probes end-to-end feature ownership, API design, reliability, and trade-offs.' },
    { id: 'Senior Talent Acquisition Lead', name: 'Senior Talent Acquisition Lead', desc: 'Evaluates collaboration, conflict resolution, and stakeholder communication.' },
    { id: 'Product-Minded Tech Lead', name: 'Product-Minded Tech Lead', desc: 'Focuses on pragmatic delivery, performance measurement, and business impact.' },
  ],
  senior: [
    { id: 'Engineering Director', name: 'Engineering Director', desc: 'Probes technical depth, architectural trade-offs, scalability, and failure post-mortems.' },
    { id: 'Senior Talent Acquisition Lead', name: 'Senior Talent Acquisition Lead', desc: 'Evaluates cross-org leadership, mentorship, conflict resolution, and vision.' },
    { id: 'Startup Founder & CEO', name: 'Startup Founder & CEO', desc: 'Focuses on execution speed, business outcome impact, agility, and ownership.' },
  ],
};

export const MockInterviewRoom: React.FC<MockInterviewRoomProps> = ({
  analysis,
  targetRole,
}) => {
  const detectedLevel = detectDefaultDifficulty(
    targetRole,
    analysis?.extractedDetails?.experienceLevel,
    analysis?.extractedDetails?.yearsExperience
  );

  const [selectedLevel, setSelectedLevel] = useState<DifficultyLevel>(detectedLevel);
  const personas = PERSONAS_BY_LEVEL[selectedLevel];
  const [selectedPersona, setSelectedPersona] = useState<string>(personas[0].id);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [candidateAnswer, setCandidateAnswer] = useState<string>('');
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [evaluation, setEvaluation] = useState<MockInterviewEvaluation | null>(null);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setSelectedLevel(detectedLevel);
    setSelectedPersona(PERSONAS_BY_LEVEL[detectedLevel][0].id);
    setCurrentQuestionIndex(0);
    setEvaluation(null);
    setCandidateAnswer('');
    setErrorMsg(null);
  }, [detectedLevel, targetRole]);

  const handleSelectLevel = (level: DifficultyLevel) => {
    setSelectedLevel(level);
    setSelectedPersona(PERSONAS_BY_LEVEL[level][0].id);
    setCurrentQuestionIndex(0);
    setEvaluation(null);
    setCandidateAnswer('');
    setErrorMsg(null);
  };

  const questionsList = resolveQuestionsForDifficulty(
    selectedLevel,
    detectedLevel,
    targetRole,
    analysis?.tailoredInterviewQuestions
  );

  const currentQ = questionsList[currentQuestionIndex] || questionsList[0];
  const isEntryLevel = selectedLevel === 'fresher' || selectedLevel === 'junior';
  const activePersonaLabel = personas.find((p) => p.id === selectedPersona)?.name || selectedPersona;

  const handleSpeechToggle = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      setErrorMsg('Speech recognition is not supported in this browser. Please type your answer.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      setCandidateAnswer((prev) => prev + ' ' + transcript);
    };

    recognition.start();
  };

  const handleEvaluateAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidateAnswer.trim() || isEvaluating) return;

    setIsEvaluating(true);
    setEvaluation(null);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/mock-interview/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: currentQ.question,
          candidateAnswer,
          persona: activePersonaLabel,
          targetRole,
          difficultyLevel: selectedLevel,
        }),
      });

      if (!response.ok) {
        let serverError = 'Failed to evaluate answer.';
        try {
          const body = await response.json();
          if (body?.error) serverError = body.error;
        } catch {}
        throw new Error(serverError);
      }

      const data = await response.json();
      setEvaluation(data);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err?.message || 'Error evaluating answer. Please try again.');
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
            <Mic className="w-4 h-4" />
            <span>Interactive AI Mock Practice Room</span>
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Live Interview Simulator &amp; STAR Method Evaluator
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm mt-1">
            Practice answering questions matched to <strong className="text-slate-800">{targetRole}</strong> ({selectedLevel} level expectations) and receive realistic feedback.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* Difficulty Selector */}
          <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            {DIFFICULTY_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                title={opt.subtitle}
                onClick={() => handleSelectLevel(opt.value)}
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

          <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
            Question {currentQuestionIndex + 1} of {questionsList.length}
          </span>
        </div>
      </div>

      {/* Select Persona Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
          Select Interviewer Persona ({selectedLevel} level):
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {personas.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedPersona(p.id)}
              className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                selectedPersona === p.id
                  ? 'border-blue-600 bg-blue-50/50 shadow-xs'
                  : 'border-slate-200 hover:border-slate-300 bg-slate-50'
              }`}
            >
              <div className="font-bold text-slate-900 text-xs flex items-center justify-between gap-2">
                <span>{p.name}</span>
                {selectedPersona === p.id && <Zap className="w-3.5 h-3.5 text-blue-600 fill-blue-600 shrink-0" />}
              </div>
              <p className="text-[11px] text-slate-500 mt-1 leading-snug">{p.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs font-semibold">
          {errorMsg}
        </div>
      )}

      {/* Question Box & Answer Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-900 text-white border border-slate-800 rounded-2xl p-6 shadow-md space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Bot className="w-5 h-5 text-blue-400 shrink-0" />
                <span className="text-xs font-bold text-blue-300 uppercase tracking-wider">
                  {activePersonaLabel} Asks:
                </span>
              </div>
              <span className="text-[10px] bg-slate-800 text-slate-300 px-2.5 py-1 rounded-full font-mono">
                {selectedLevel.toUpperCase()} • {currentQ.category}
              </span>
            </div>

            <p className="text-base sm:text-lg font-bold text-white leading-relaxed break-words">
              "{currentQ.question}"
            </p>

            <div className="bg-slate-800/80 p-3 rounded-xl text-xs text-slate-300 space-y-1">
              <span className="font-bold text-blue-400 block">Why this question is asked:</span>
              <p className="leading-relaxed">{currentQ.whyAsked}</p>
            </div>

            {/* Questions Switcher */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
              <button
                type="button"
                disabled={currentQuestionIndex === 0}
                onClick={() => {
                  setCurrentQuestionIndex((prev) => prev - 1);
                  setEvaluation(null);
                  setCandidateAnswer('');
                }}
                className="text-slate-400 hover:text-white disabled:opacity-30 cursor-pointer"
              >
                ← Previous Question
              </button>
              <button
                type="button"
                disabled={currentQuestionIndex === questionsList.length - 1}
                onClick={() => {
                  setCurrentQuestionIndex((prev) => prev + 1);
                  setEvaluation(null);
                  setCandidateAnswer('');
                }}
                className="text-blue-400 font-bold hover:text-blue-300 disabled:opacity-30 cursor-pointer"
              >
                Next Question →
              </button>
            </div>
          </div>

          {/* Candidate Response Workspace */}
          <form onSubmit={handleEvaluateAnswer} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Your Spoken / Written Response (STAR Technique)
              </label>
              <button
                type="button"
                onClick={handleSpeechToggle}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  isListening
                    ? 'bg-rose-500 text-white animate-pulse'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                <Mic className="w-3.5 h-3.5" />
                <span>{isListening ? 'Stop Recording' : 'Voice Input'}</span>
              </button>
            </div>

            <textarea
              rows={6}
              value={candidateAnswer}
              onChange={(e) => setCandidateAnswer(e.target.value)}
              placeholder={
                isEntryLevel
                  ? "Structure your answer using STAR (Situation, Task, Action, Result). For example: 'In my college project (Situation), I needed to build a task tracker with Python and SQL (Task). I wrote the backend routes, tested edge cases, and tracked changes with Git (Action). The app worked reliably during our demo and taught me SQL joins (Result).'"
                  : "Structure your answer using STAR (Situation, Task, Action, Result). Focus on the real problem you faced, your responsibility, the concrete steps you took, and the verified outcome."
              }
              className="w-full p-4 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent leading-relaxed"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] text-slate-500">
                {isEntryLevel
                  ? 'Tip: Focus on clear fundamentals, your personal contribution, and what you learned.'
                  : 'Tip: Include concrete trade-offs, tools used, and verified outcomes.'}
              </p>
              <button
                type="submit"
                disabled={!candidateAnswer.trim() || isEvaluating}
                className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm transition-all shadow-xs disabled:opacity-50 flex items-center space-x-2 cursor-pointer"
              >
                {isEvaluating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Evaluating with AI...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-blue-200" />
                    <span>Evaluate My Answer</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Evaluation Output Section */}
        <div className="lg:col-span-5">
          {evaluation ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-blue-600" />
                  <h3 className="font-bold text-slate-900 text-base">
                    STAR Assessment ({selectedLevel.charAt(0).toUpperCase() + selectedLevel.slice(1)})
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-xl font-extrabold text-blue-600">{evaluation.overallAnswerScore}</span>
                  <span className="text-xs text-slate-400">/100</span>
                </div>
              </div>

              {/* STAR Score Breakdown */}
              <div className="grid grid-cols-4 gap-2 text-center bg-slate-50 p-3 rounded-xl border border-slate-200">
                <div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase">Situation</div>
                  <div className="text-sm font-extrabold text-slate-800">{evaluation.starScore.situation}/25</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase">Task</div>
                  <div className="text-sm font-extrabold text-slate-800">{evaluation.starScore.task}/25</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase">Action</div>
                  <div className="text-sm font-extrabold text-slate-800">{evaluation.starScore.action}/25</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase">Result</div>
                  <div className="text-sm font-extrabold text-slate-800">{evaluation.starScore.result}/25</div>
                </div>
              </div>

              {/* Feedback Narrative */}
              <div>
                <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1">
                  Interviewer Feedback:
                </span>
                <p className="text-xs text-slate-700 leading-relaxed bg-blue-50/50 p-3 rounded-xl border border-blue-100">
                  {evaluation.interviewerFeedback}
                </p>
              </div>

              {/* Key Missing Terms */}
              {evaluation.missingKeywords.length > 0 && (
                <div>
                  <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider block mb-1">
                    Helpful Concepts To Mention:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {evaluation.missingKeywords.map((kw, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-bold">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Exemplary Benchmark Answer */}
              <div>
                <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block mb-1">
                  Example {selectedLevel.charAt(0).toUpperCase() + selectedLevel.slice(1)}-Level Answer:
                </span>
                <p className="text-xs text-slate-600 italic bg-emerald-50/50 p-3 rounded-xl border border-emerald-100 leading-relaxed">
                  "{evaluation.exemplaryAnswer}"
                </p>
              </div>

              {/* Follow up Question */}
              <div className="bg-slate-900 text-white p-3.5 rounded-xl text-xs space-y-1">
                <span className="text-blue-400 font-bold block">Likely Follow-Up Question:</span>
                <p>"{evaluation.followUpQuestion}"</p>
              </div>
            </div>
          ) : (
            <div className="bg-slate-50 border border-dashed border-slate-300 rounded-2xl p-8 text-center space-y-3">
              <Bot className="w-10 h-10 text-slate-400 mx-auto" />
              <h4 className="font-bold text-slate-700 text-sm">Ready For Your Response</h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                Type or speak your answer on the left and click "Evaluate My Answer" to get STAR scoring matched to <strong>{selectedLevel}</strong> expectations.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

