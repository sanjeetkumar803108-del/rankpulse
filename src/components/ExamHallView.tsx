import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Delete,
  Eraser,
  FileSpreadsheet,
  Flag,
  LayoutGrid,
  Maximize2,
  Sparkles,
  X,
} from 'lucide-react';
import { LiveExamMeta, Question, Subject } from '../types';
import { extractExpectedUnit } from '../utils/numericalAnswer';
import { MathText } from './MathText';

interface ExamHallViewProps {
  exam: LiveExamMeta;
  questions: Question[];
  timeFormat?: 'hms' | 'ms';
  onFinishExam: (responses: Record<string, string | number>, timeSpentMin: number) => void;
  onExitExam: () => void;
}

export const ExamHallView: React.FC<ExamHallViewProps> = ({
  exam,
  questions,
  timeFormat = 'hms',
  onFinishExam,
  onExitExam,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [responses, setResponses] = useState<Record<string, string | number>>({});
  const [markedReview, setMarkedReview] = useState<Record<string, boolean>>({});
  const [visited, setVisited] = useState<Record<string, boolean>>(() =>
    questions[0] ? { [questions[0].id]: true } : {}
  );
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [omrOpen, setOmrOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [exitConfirmOpen, setExitConfirmOpen] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [evalStep, setEvalStep] = useState(1);
  const [fullscreenImg, setFullscreenImg] = useState<string | null>(null);
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});
  const isExitingRef = useRef(false);

  useEffect(() => {
    window.history.pushState({ examHallGuard: true }, '');

    const handlePopState = () => {
      if (isExitingRef.current) return;
      setFullscreenImg((prev) => {
        window.history.pushState({ examHallGuard: true }, '');
        if (prev) return null;
        setExitConfirmOpen(true);
        return null;
      });
    };

    const handleHardwareBack = (e: Event) => {
      e.preventDefault();
      if (!isExitingRef.current) {
        setExitConfirmOpen(true);
      }
    };

    window.addEventListener('popstate', handlePopState);
    document.addEventListener('backbutton', handleHardwareBack);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      document.removeEventListener('backbutton', handleHardwareBack);
    };
  }, []);

  const handleConfirmedExit = () => {
    isExitingRef.current = true;
    setExitConfirmOpen(false);
    onExitExam();
  };

  const totalSeconds = exam.durationMin * 60;
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);

  useEffect(() => {
    if (evaluating) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [evaluating]);

  useEffect(() => {
    const q = questions[currentIdx];
    if (q) {
      setVisited((v) => (v[q.id] ? v : { ...v, [q.id]: true }));
    }
  }, [currentIdx, questions]);

  const subjects = useMemo<Subject[]>(() => {
    const present = Array.from(new Set(questions.map((q) => q.subject)));
    if (present.length === 1) return present;
    return exam.track === 'NEET'
      ? ['Physics', 'Chemistry', 'Biology']
      : ['Physics', 'Chemistry', 'Mathematics'];
  }, [exam.track, questions]);

  const currentQ = questions[currentIdx];
  const expectedUnit = currentQ ? extractExpectedUnit(currentQ.numericalAnswer) : null;
  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const answeredCount = useMemo(
    () => questions.filter((q) => responses[q.id] !== undefined && responses[q.id] !== '').length,
    [questions, responses]
  );
  const reviewCount = useMemo(
    () => questions.filter((q) => markedReview[q.id]).length,
    [questions, markedReview]
  );

  const jumpToSubject = (subj: Subject) => {
    const idx = questions.findIndex((q) => q.subject === subj);
    if (idx !== -1) setCurrentIdx(idx);
  };

  const handleSelectOption = (qId: string, optIdx: number) => {
    setResponses((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const handleClear = () => {
    if (!currentQ) return;
    setResponses((prev) => {
      const copy = { ...prev };
      delete copy[currentQ.id];
      return copy;
    });
  };

  const handleToggleMark = () => {
    if (!currentQ) return;
    setMarkedReview((prev) => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }));
  };

  const handleSaveAndNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1);
    } else {
      setConfirmOpen(true);
    }
  };

  const handleConfirmSubmit = () => {
    setConfirmOpen(false);
    setEvaluating(true);
    setEvalStep(1);
    window.setTimeout(() => setEvalStep(2), 650);
    window.setTimeout(() => setEvalStep(3), 1300);
  };

  const handleViewResultNow = () => {
    const spentMin = Math.max(1, Math.round((totalSeconds - secondsLeft) / 60));
    onFinishExam(responses, spentMin);
  };

  // Post-Submit Mentor & AI Evaluation Screen
  if (evaluating) {
    return (
      <div className="min-h-screen bg-[#FAFAFB] dark:bg-[#0B0D10] text-[#0F172A] dark:text-[#F8FAFC] flex items-center justify-center p-4">
        <div className="w-full max-w-md p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] space-y-6">
          <div className="text-center">
            <div className="w-12 h-12 rounded-2xl bg-accent-soft text-accent flex items-center justify-center mx-auto mb-3">
              <Sparkles className="w-6 h-6" />
            </div>
            <h2 className="font-display text-xl font-bold">Copy Submitted! Evaluating...</h2>
            <p className="text-xs text-[#64748B] mt-1">
              Real exam mein full All-India Rank aur teacher copy review 2 hours ke andar aata hai.
            </p>
          </div>

          <div className="space-y-3">
            {[
              { step: 1, text: 'Scanning OMR / CBT responses & negative markings' },
              {
                step: 2,
                text: `Mapping All-India Rank in ${exam.track === 'NEET' ? '24 Lakh' : '14 Lakh'} curve`,
              },
              { step: 3, text: 'AI building your personalized 3-Day Recovery Plan' },
            ].map((item) => {
              const done = evalStep >= item.step;
              return (
                <div
                  key={item.step}
                  className={`p-3.5 rounded-xl border flex items-center gap-3 text-xs font-medium transition-colors ${
                    done
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                      : 'bg-[#FAFAFB] dark:bg-[#0B0D10] border-[#E5E7EB] dark:border-[#222834] text-[#64748B]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{item.text}</span>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleViewResultNow}
            className="w-full py-3 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-semibold transition-colors"
          >
            View Result &amp; Rank Now (Demo Preview) →
          </button>
        </div>
      </div>
    );
  }

  if (!currentQ) return null;

  return (
    <div className="h-full w-full bg-[#FAFAFB] dark:bg-[#0B0D10] text-[#0F172A] dark:text-[#F8FAFC] flex flex-col relative overflow-hidden">
      {/* Slim Exam Hall Top Bar */}
      <header className="shrink-0 h-14 px-3 sm:px-5 bg-white dark:bg-[#14181F] border-b border-[#E5E7EB] dark:border-[#222834] flex items-center justify-between gap-2 z-20">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FAFAFB] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222834] font-mono text-xs font-bold tabular-nums shrink-0">
          <Clock className="w-3.5 h-3.5 text-accent" />
          <span>
            {timeFormat === 'ms'
              ? `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${secs}`
              : `${hrs}:${mins}:${secs}`}
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {exam.track === 'NEET' && (
            <button
              type="button"
              onClick={() => setOmrOpen(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-accent bg-accent-soft text-accent text-xs font-semibold whitespace-nowrap"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 shrink-0" />
              <span>OMR</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E5E7EB] dark:border-[#222834] text-xs font-semibold whitespace-nowrap"
          >
            <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
            <span className="font-mono tabular-nums">
              {currentIdx + 1}/{questions.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="px-3 py-1.5 rounded-lg bg-accent hover:bg-accent-hover text-white text-xs font-semibold whitespace-nowrap"
          >
            Submit
          </button>
        </div>
      </header>

      {/* Main Question Area */}
      <main className="flex-1 w-full overflow-y-auto overscroll-contain px-3.5 py-4 pb-24">
        <div className="p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] space-y-5">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono font-bold text-[#0F172A] dark:text-white">
                Question {currentIdx + 1}
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-[#1E293B] text-[#0F172A] dark:text-slate-200 font-semibold text-[11px]">
                {currentQ.subject === 'Chemistry'
                  ? 'Chem'
                  : currentQ.subject === 'Physics'
                    ? 'Phy'
                    : currentQ.subject === 'Biology'
                      ? 'Bio'
                      : 'Math'}
              </span>
              <span>· {currentQ.format}</span>
              {currentQ.yearTag && (
                <span className="px-2 py-0.5 rounded bg-accent-soft text-accent font-mono text-[10px] font-bold">
                  {currentQ.yearTag}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleToggleMark}
              aria-label={markedReview[currentQ.id] ? 'Unmark for review' : 'Mark for review'}
              title={markedReview[currentQ.id] ? 'Marked for Review' : 'Mark for Review'}
              className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-all shrink-0 ${
                markedReview[currentQ.id]
                  ? 'bg-violet-500/15 border-violet-500/40 text-violet-600 dark:text-violet-400'
                  : 'border-[#E5E7EB] dark:border-[#222834] text-[#64748B] hover:text-violet-500 hover:border-violet-500/30'
              }`}
            >
              <Flag className={`w-4 h-4 ${markedReview[currentQ.id] ? 'fill-current' : ''}`} />
            </button>
          </div>

          {currentQ.promptImage && !failedImgs[currentQ.promptImage] ? (
            <div className="relative rounded-xl overflow-hidden bg-white p-3 pb-10 border border-[#E5E7EB] dark:border-[#222834] shadow-sm group">
              <img
                src={encodeURI(currentQ.promptImage)}
                alt={`Question ${currentIdx + 1}`}
                onClick={() => setFullscreenImg(encodeURI(currentQ.promptImage!))}
                onError={() => setFailedImgs((prev) => ({ ...prev, [currentQ.promptImage!]: true }))}
                className="w-full h-auto max-h-[360px] object-contain mx-auto select-none cursor-zoom-in"
                draggable={false}
              />
              <button
                type="button"
                onClick={() => setFullscreenImg(encodeURI(currentQ.promptImage!))}
                aria-label="Open image in full screen"
                title="Full Screen Zoom"
                className="absolute bottom-2 right-2 w-8 h-8 rounded-lg bg-slate-900/80 hover:bg-slate-900 text-white backdrop-blur-sm flex items-center justify-center shadow-md ring-1 ring-white/20 active:scale-95 transition-all"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="text-[16px] sm:text-[17px] leading-[1.65] font-medium whitespace-pre-line">
              <MathText text={currentQ.prompt} />
            </div>
          )}

          {currentQ.format === 'Numerical' || !currentQ.options || currentQ.options.length === 0 ? (
            <div className="space-y-2.5 pt-2">
              <label
                htmlFor="exam-answer-typing-box"
                className="block text-xs font-semibold text-[#64748B]"
              >
                Apna Answer Type Karein:
              </label>
              <div className="relative">
                <input
                  id="exam-answer-typing-box"
                  type="text"
                  value={String(responses[currentQ.id] ?? '')}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === '') {
                      handleClear();
                    } else {
                      setResponses((r) => ({ ...r, [currentQ.id]: val }));
                    }
                  }}
                  placeholder="Type your answer here..."
                  className={`w-full px-4 py-3.5 ${
                    expectedUnit ? 'pr-28' : 'pr-16'
                  } rounded-xl bg-[#FAFAFB] dark:bg-[#0B0D10] border-2 border-[#E5E7EB] dark:border-[#222834] focus:border-accent focus:outline-none font-mono text-base font-bold tracking-wide text-[#0F172A] dark:text-white placeholder:font-sans placeholder:font-normal placeholder:text-sm placeholder:text-[#64748B] transition-colors`}
                  autoComplete="off"
                />
                <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                  {responses[currentQ.id] !== undefined && responses[currentQ.id] !== '' && (
                    <button
                      type="button"
                      onClick={handleClear}
                      className="px-2 py-1 rounded-md border border-[#E5E7EB] dark:border-[#222834] text-[11px] font-semibold text-[#64748B] hover:text-rose-500"
                    >
                      Clear
                    </button>
                  )}
                  {expectedUnit && (
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/15 font-mono text-xs font-bold text-slate-600 dark:text-slate-300 select-none">
                      {expectedUnit}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              {(['A', 'B', 'C', 'D'] as const).map((letter, idx) => {
                const optText = currentQ.options?.[idx] || '';
                const optImg = currentQ.optionImages?.[idx];
                const selected = responses[currentQ.id] === idx;
                return (
                  <button
                    key={letter}
                    type="button"
                    onClick={() => handleSelectOption(currentQ.id, idx)}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-xl border flex items-center gap-3.5 transition-all ${
                      selected
                        ? 'border-accent-solid bg-accent-soft'
                        : 'border-[#E5E7EB] dark:border-[#222834] bg-[#FAFAFB] dark:bg-[#0B0D10] hover:border-accent-solid'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 border ${
                        selected
                          ? 'bg-accent text-white border-transparent'
                          : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834]'
                      }`}
                    >
                      {letter}
                    </span>
                    {optImg && !failedImgs[optImg] ? (
                      <div className="flex-1 bg-white rounded-lg px-2.5 py-1.5 border border-slate-200/80 flex items-center">
                        <img
                          src={encodeURI(optImg)}
                          alt={`Option ${letter}`}
                          onError={() => setFailedImgs((prev) => ({ ...prev, [optImg]: true }))}
                          className="max-h-20 w-auto object-contain select-none"
                          draggable={false}
                        />
                      </div>
                    ) : (
                      <span className="text-[15px] leading-relaxed">
                        <MathText text={optText} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Bottom Sticky Exam Bar */}
      <footer className="absolute bottom-0 inset-x-0 z-20 h-16 px-3.5 bg-white dark:bg-[#14181F] border-t border-[#E5E7EB] dark:border-[#222834] flex items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear Response"
          title="Clear Response"
          className="w-10 h-10 rounded-xl border border-[#E5E7EB] dark:border-[#222834] text-[#64748B] hover:text-[#0F172A] dark:hover:text-white flex items-center justify-center shrink-0 transition-colors"
        >
          <Eraser className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 flex-1 justify-end">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            className="h-10 px-4 rounded-xl border border-[#E5E7EB] dark:border-[#222834] text-xs font-semibold whitespace-nowrap shrink-0 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-[#1A2029] transition-colors"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={handleSaveAndNext}
            className="h-10 px-5 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs sm:text-sm font-semibold whitespace-nowrap inline-flex items-center justify-center flex-1 sm:flex-initial transition-colors shadow-sm"
          >
            {currentIdx < questions.length - 1 ? 'Save & Next →' : 'Review & Submit →'}
          </button>
        </div>
      </footer>

      {/* NTA Palette Drawer */}
      {paletteOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 flex justify-end"
          onClick={() => setPaletteOpen(false)}
        >
          <div
            className="w-80 max-w-full bg-white dark:bg-[#14181F] h-full p-5 flex flex-col border-l border-[#E5E7EB] dark:border-[#222834] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="shrink-0">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-base">NTA Question Palette</h3>
                <button type="button" onClick={() => setPaletteOpen(false)}>
                  <X className="w-5 h-5 text-[#64748B]" />
                </button>
              </div>

              {/* Legend */}
              <div className="grid grid-cols-2 gap-2 text-[11px] mb-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-emerald-500" /> Answered ({answeredCount})
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-violet-500" /> Review ({reviewCount})
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-rose-500" /> Not Answered
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-[#E5E7EB] dark:bg-[#222834]" /> Not Visited
                </div>
              </div>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1 py-1">
              <div className="grid grid-cols-4 gap-2.5">
                {questions.map((q, idx) => {
                  const hasAns = responses[q.id] !== undefined && responses[q.id] !== '';
                  const isRev = markedReview[q.id];
                  const isVis = visited[q.id];

                  let cls = 'bg-[#FAFAFB] dark:bg-[#0B0D10] text-[#64748B] border-[#E5E7EB] dark:border-[#222834]';
                  if (isRev) cls = 'bg-violet-500 text-white border-transparent';
                  else if (hasAns) cls = 'bg-emerald-500 text-white border-transparent';
                  else if (isVis) cls = 'bg-rose-500 text-white border-transparent';

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        setCurrentIdx(idx);
                        setPaletteOpen(false);
                      }}
                      className={`h-10 rounded-xl border font-mono text-xs font-bold ${cls} ${
                        currentIdx === idx ? 'ring-2 ring-offset-2 ring-accent' : ''
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setPaletteOpen(false);
                setConfirmOpen(true);
              }}
              className="shrink-0 mt-4 w-full py-3 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-semibold transition-colors"
            >
              Submit Exam
            </button>
          </div>
        </div>
      )}

      {/* Interactive Digital OMR Bubble Sheet Drawer (NEET Track) */}
      {omrOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 flex justify-end">
          <div className="w-80 max-w-full bg-white dark:bg-[#14181F] h-full p-5 flex flex-col border-l border-[#E5E7EB] dark:border-[#222834]">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="font-display font-bold text-base">Digital OMR Sheet</h3>
                <p className="text-[11px] text-[#64748B]">Real NEET bubble filling simulator</p>
              </div>
              <button type="button" onClick={() => setOmrOpen(false)}>
                <X className="w-5 h-5 text-[#64748B]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-[#E5E7EB] dark:divide-[#222834] mt-3">
              {questions.map((q, idx) => {
                const chosen = responses[q.id];
                return (
                  <div key={q.id} className="py-2.5 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentIdx(idx);
                        setOmrOpen(false);
                      }}
                      className="font-mono text-xs font-bold w-8 text-left hover:text-accent"
                    >
                      Q.{idx + 1}
                    </button>
                    <div className="flex items-center gap-2.5">
                      {['A', 'B', 'C', 'D'].map((lbl, optIdx) => {
                        const filled = chosen === optIdx;
                        return (
                          <button
                            key={lbl}
                            type="button"
                            onClick={() => handleSelectOption(q.id, optIdx)}
                            className={`w-8 h-8 rounded-full font-mono text-xs font-bold border-2 transition-all ${
                              filled
                                ? 'bg-[#0F172A] dark:bg-emerald-500 text-white border-[#0F172A] dark:border-emerald-500'
                                : 'border-[#CBD5E1] dark:border-[#334155] text-[#64748B] hover:border-accent-solid'
                            }`}
                          >
                            {lbl}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {confirmOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-sm p-6 rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] space-y-5">
            <div>
              <h3 className="font-display font-bold text-lg">Final Exam Submit Karein?</h3>
              <p className="text-xs text-[#64748B] mt-1">
                Submit ke baad AI aur Mentor tumhara All-India Rank aur 3-Day Study Plan generate karenge.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-2.5 rounded-xl bg-[#FAFAFB] dark:bg-[#0B0D10]">
                <div className="text-[#64748B]">Total Qs</div>
                <div className="font-mono font-bold text-sm">{questions.length}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <div>Answered</div>
                <div className="font-mono font-bold text-sm">{answeredCount}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <div>Remaining</div>
                <div className="font-mono font-bold text-sm">
                  {questions.length - answeredCount}
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="flex-1 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#222834] text-xs font-semibold"
              >
                Wapas Jao
              </button>
              <button
                type="button"
                onClick={handleConfirmSubmit}
                className="flex-1 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-semibold"
              >
                Confirm Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Back Button Exit Confirmation Modal */}
      {exitConfirmOpen && (
        <div className="fixed inset-0 z-[90] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] p-6 space-y-4 shadow-2xl">
            <div className="space-y-1.5">
              <h3 className="font-display font-bold text-base text-[#0F172A] dark:text-white">
                Are you really want to exit?
              </h3>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                Your current exam session will end and unsaved progress will be lost.
              </p>
            </div>
            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={() => setExitConfirmOpen(false)}
                className="flex-1 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#222834] text-xs font-semibold text-[#0F172A] dark:text-white hover:bg-slate-50 dark:hover:bg-[#1A2029] transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmedExit}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition-colors shadow-sm"
              >
                Exit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen Question Figure / Table Lightbox */}
      {fullscreenImg && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-6"
          onClick={() => setFullscreenImg(null)}
        >
          <div
            className="w-full max-w-4xl flex items-center justify-between mb-3 px-1"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-white text-xs sm:text-sm font-semibold flex items-center gap-2">
              <span className="font-mono font-bold">Question {currentIdx + 1}</span>
              {currentQ.yearTag && (
                <span className="px-2 py-0.5 rounded bg-accent/20 text-accent font-mono text-[10px]">
                  {currentQ.yearTag}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => setFullscreenImg(null)}
              aria-label="Close full screen image"
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div
            className="w-full max-w-4xl max-h-[82vh] bg-white rounded-2xl p-3 sm:p-5 overflow-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={fullscreenImg}
              alt={`Question ${currentIdx + 1} Full Screen`}
              className="w-full h-auto object-contain mx-auto select-none"
              draggable={false}
            />
          </div>
        </div>
      )}
    </div>
  );
};
