import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Database,
  FileCode,
  FilePlus,
  Layers,
  Plus,
  RefreshCw,
  Search,
  Sliders,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import {
  ExamTrack,
  LiveExamMeta,
  MixedSet,
  OwnerContentState,
  Question,
  QuestionFormat,
  Subject,
} from '../types';

interface OwnerAdminPortalProps {
  isOpen: boolean;
  onClose: () => void;
  activeTrack: ExamTrack;
  ownerContent: OwnerContentState;
  onAddQuestion: (q: Omit<Question, 'id'>) => Question;
  onAddBulkQuestions: (qs: Omit<Question, 'id'>[]) => number;
  onDeleteQuestion: (id: string) => void;
  onAddLiveExam: (exam: Omit<LiveExamMeta, 'id'>) => LiveExamMeta;
  onDeleteLiveExam: (id: string) => void;
  onToggleExamStatus: (id: string, status: 'live' | 'upcoming' | 'completed') => void;
  onAddMixedSet: (set: Omit<MixedSet, 'id'>) => MixedSet;
  onDeleteMixedSet: (id: string) => void;
  onResetOwnerContent: () => void;
  onToast: (msg: string) => void;
}

type AdminTab = 'single_q' | 'bulk_q' | 'schedule_exam' | 'mixed_set' | 'manage';

export const OwnerAdminPortal: React.FC<OwnerAdminPortalProps> = ({
  isOpen,
  onClose,
  activeTrack,
  ownerContent,
  onAddQuestion,
  onAddBulkQuestions,
  onDeleteQuestion,
  onAddLiveExam,
  onDeleteLiveExam,
  onToggleExamStatus,
  onAddMixedSet,
  onDeleteMixedSet,
  onResetOwnerContent,
  onToast,
}) => {
  const [tab, setTab] = useState<AdminTab>('single_q');
  const [selectedTrack, setSelectedTrack] = useState<ExamTrack>(activeTrack);

  // Single Question Form State
  const [qSubject, setQSubject] = useState<Subject>(
    selectedTrack === 'NEET' ? 'Biology' : 'Physics'
  );
  const [qChapterId, setQChapterId] = useState<string>('');
  const [qFormat, setQFormat] = useState<QuestionFormat>('MCQ');
  const [qDifficulty, setQDifficulty] = useState<'Easy' | 'Moderate' | 'Tough'>('Moderate');
  const [qYearTag, setQYearTag] = useState('NEET 2024');
  const [qNcertRef, setQNcertRef] = useState('NCERT Class 12 Ch. 4');
  const [qPrompt, setQPrompt] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [correctIdx, setCorrectIdx] = useState<number>(0);
  const [numericalAns, setNumericalAns] = useState<string>('');
  const [solutionSteps, setSolutionSteps] = useState('');
  const [hinglishNote, setHinglishNote] = useState('');
  const [shortcutTrick, setShortcutTrick] = useState('');

  // Bulk JSON State
  const [bulkJson, setBulkJson] = useState('');
  const [bulkError, setBulkError] = useState<string | null>(null);

  // Schedule Exam Form State
  const [examNumber, setExamNumber] = useState<number>(1);
  const [examTitle, setExamTitle] = useState('All-India Real Mock #1');
  const [examDate, setExamDate] = useState('LIVE NOW · Free Demo');
  const [examGap, setExamGap] = useState('Series Opener');
  const [examSyllabus, setExamSyllabus] = useState('Full Syllabus NCERT Balanced Blueprint');
  const [examDuration, setExamDuration] = useState<number>(180);
  const [examMarks, setExamMarks] = useState<number>(selectedTrack === 'NEET' ? 720 : 300);
  const [examStatus, setExamStatus] = useState<'live' | 'upcoming'>('live');
  const [teacherTitle, setTeacherTitle] = useState('Post-Exam Audio Breakdown #1');
  const [teacherSummary, setTeacherSummary] = useState(
    'Exam submit hone ke baad teacher ka personal analysis aur 3-day recovery sprint instructions.'
  );

  // Mixed Set Form State
  const [setTitle, setSetTitle] = useState('Top 30 High-Yield Mixed Traps');
  const [setSubtitle, setSetSubtitle] = useState('Mixed high-probability PYQ patterns');
  const [setBadge, setSetBadge] = useState('HIGH YIELD');
  const [setQCount, setSetQCount] = useState<number>(30);
  const [setDuration, setSetDuration] = useState<number>(45);
  const [setSubjectFilter, setSetSubjectFilter] = useState<Subject | 'ALL'>('ALL');

  // Search in manage tab
  const [searchManage, setSearchManage] = useState('');

  if (!isOpen) return null;

  const availableChapters = CHAPTERS.filter((c) => c.track === selectedTrack);
  const activeChapterObj = availableChapters.find((c) => c.id === qChapterId) || availableChapters[0];

  const handlePublishSingleQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qPrompt.trim()) {
      onToast('Question prompt cannot be empty!');
      return;
    }

    const chapter = activeChapterObj;
    const finalOptions =
      qFormat === 'Numerical' ? undefined : [optA || 'Option A', optB || 'Option B', optC || 'Option C', optD || 'Option D'];

    onAddQuestion({
      track: selectedTrack,
      subject: qSubject,
      chapterId: chapter?.id ?? `${selectedTrack.toLowerCase()}-custom-ch`,
      chapterName: chapter?.name ?? `${qSubject} Core Topic`,
      ncertRef: qNcertRef.trim() || 'NCERT Line Reference',
      yearTag: qYearTag.trim() || 'Real Exam PYQ',
      format: qFormat,
      difficulty: qDifficulty,
      prompt: qPrompt.trim(),
      options: finalOptions,
      correctIndex: qFormat === 'Numerical' ? undefined : correctIdx,
      numericalAnswer: qFormat === 'Numerical' ? numericalAns.trim() : undefined,
      solutionSteps: solutionSteps.trim()
        ? solutionSteps.split('\n').filter((s) => s.trim())
        : ['Direct NCERT fact & formula application.'],
      hinglishMentorNote:
        hinglishNote.trim() || 'Dhyan se question read karo aur silly mistakes se bacho!',
      shortcutTrick: shortcutTrick.trim() || 'Eliminate extreme options first.',
    });

    onToast('Question uploaded successfully to Real Bank!');
    setQPrompt('');
    setOptA('');
    setOptB('');
    setOptC('');
    setOptD('');
    setNumericalAns('');
    setSolutionSteps('');
    setHinglishNote('');
    setShortcutTrick('');
  };

  const handleBulkUpload = () => {
    setBulkError(null);
    if (!bulkJson.trim()) {
      setBulkError('Please paste a JSON array of questions.');
      return;
    }

    try {
      const parsed = JSON.parse(bulkJson);
      if (!Array.isArray(parsed)) {
        setBulkError('JSON must be an array of question objects ([{...}, {...}]).');
        return;
      }

      const validList: Omit<Question, 'id'>[] = [];
      for (const item of parsed) {
        if (!item.prompt) {
          setBulkError('Each question must have a "prompt" field.');
          return;
        }
        validList.push({
          track: item.track || selectedTrack,
          subject: item.subject || 'Physics',
          chapterId: item.chapterId || `${selectedTrack.toLowerCase()}-ch`,
          chapterName: item.chapterName || 'Uploaded Chapter',
          ncertRef: item.ncertRef || 'NCERT Line Reference',
          yearTag: item.yearTag || 'Real Exam PYQ',
          format: item.format || 'MCQ',
          difficulty: item.difficulty || 'Moderate',
          prompt: item.prompt,
          options: item.options || ['Option A', 'Option B', 'Option C', 'Option D'],
          correctIndex: item.correctIndex !== undefined ? Number(item.correctIndex) : 0,
          numericalAnswer: item.numericalAnswer ? String(item.numericalAnswer) : undefined,
          solutionSteps: Array.isArray(item.solutionSteps)
            ? item.solutionSteps
            : [String(item.solutionSteps || 'Solution step 1')],
          hinglishMentorNote: item.hinglishMentorNote || 'Mentor note on concept clarity.',
          shortcutTrick: item.shortcutTrick || 'Formula shortcut.',
        });
      }

      const count = onAddBulkQuestions(validList);
      onToast(`Successfully uploaded ${count} real questions!`);
      setBulkJson('');
    } catch (err: unknown) {
      setBulkError(`Invalid JSON format: ${(err as Error).message}`);
    }
  };

  const handleLoadSampleJson = () => {
    const sample = [
      {
        track: selectedTrack,
        subject: selectedTrack === 'NEET' ? 'Biology' : 'Physics',
        chapterId: selectedTrack === 'NEET' ? 'neet-bio-mol' : 'jee-phy-elec',
        chapterName:
          selectedTrack === 'NEET'
            ? 'Molecular Basis of Inheritance'
            : 'Electrostatics & Capacitance',
        ncertRef: 'NCERT Class 12 Page 112',
        yearTag: `${selectedTrack} 2024`,
        format: 'MCQ',
        difficulty: 'Moderate',
        prompt:
          selectedTrack === 'NEET'
            ? 'If a double stranded DNA has 20% of cytosine, calculate the percentage of adenine in the DNA.'
            : 'Two point charges +4q and +q are placed at distance L apart. Where should a third charge Q be placed on the line connecting them so that the system is in equilibrium?',
        options:
          selectedTrack === 'NEET'
            ? ['20%', '30%', '40%', '60%']
            : ['L/3 from +q', '2L/3 from +4q', 'L/4 from +q', 'L/2 from +4q'],
        correctIndex: selectedTrack === 'NEET' ? 1 : 1,
        solutionSteps: [
          'According to Chargaff rule: A = T and G = C.',
          'Given C = 20%, so G = 20%. Total (G + C) = 40%.',
          'Hence (A + T) = 100% - 40% = 60%. Since A = T, A = 30%.',
        ],
        hinglishMentorNote:
          'Chargaff rule hamesha double-stranded DNA par hi lagta hai! Single stranded par nahi.',
        shortcutTrick: '%A = 50% - %C = 50 - 20 = 30%. Direct 5-second trick!',
      },
      {
        track: selectedTrack,
        subject: selectedTrack === 'NEET' ? 'Physics' : 'Mathematics',
        chapterId: selectedTrack === 'NEET' ? 'neet-phy-curr' : 'jee-math-calc',
        chapterName:
          selectedTrack === 'NEET' ? 'Current Electricity' : 'Definite Integration & Area',
        ncertRef: 'NCERT Class 12 Ch. 3',
        yearTag: `${selectedTrack} 2023`,
        format: selectedTrack === 'NEET' ? 'MCQ' : 'Numerical',
        difficulty: 'Tough',
        prompt:
          selectedTrack === 'NEET'
            ? 'The resistance of a wire is R ohm. If it is melted and stretched to n times its original length, its new resistance will be:'
            : 'Evaluate the value of definite integral from 0 to pi/2 of [sin(x)/(sin(x) + cos(x))] dx.',
        options:
          selectedTrack === 'NEET'
            ? ['n R', 'R / n', 'n² R', 'R / n²']
            : undefined,
        correctIndex: selectedTrack === 'NEET' ? 2 : undefined,
        numericalAnswer: selectedTrack === 'NEET' ? undefined : '0.785',
        solutionSteps: [
          'Volume remains constant: A1 * L1 = A2 * L2.',
          'Resistance formula: R = rho * L / A.',
          'When length is multiplied by n, area becomes A/n, so resistance becomes n² * R.',
        ],
        hinglishMentorNote:
          'Stretching aur wire cutting ke questions mein volume conservation formula yaad rakhein.',
        shortcutTrick: 'Stretching to n times => R_new = n² * R directly.',
      },
    ];

    setBulkJson(JSON.stringify(sample, null, 2));
  };

  const handlePublishLiveExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!examTitle.trim()) {
      onToast('Exam title is required!');
      return;
    }

    onAddLiveExam({
      track: selectedTrack,
      number: examNumber,
      title: examTitle.trim(),
      dateLabel: examDate.trim(),
      gapLabel: examGap.trim(),
      syllabus: examSyllabus.trim(),
      durationMin: examDuration,
      totalMarks: examMarks,
      status: examStatus,
      isFreeDemo: examNumber === 1,
      aspirantsLive: 15000 + Math.floor(Math.random() * 5000),
      teacherNoteTitle: teacherTitle.trim(),
      teacherNoteDuration: '03:15',
      teacherNoteSummary: teacherSummary.trim(),
    });

    onToast(`Scheduled ${examTitle} successfully!`);
    setExamNumber((n) => n + 1);
    setExamTitle(`All-India Real Mock #${examNumber + 1}`);
  };

  const handlePublishMixedSet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!setTitle.trim()) {
      onToast('Set title is required!');
      return;
    }

    onAddMixedSet({
      track: selectedTrack,
      title: setTitle.trim(),
      subtitle: setSubtitle.trim(),
      badge: setBadge.trim() || 'PRACTICE',
      questionCount: setQCount,
      durationMin: setDuration,
      filterSubject: setSubjectFilter,
    });

    onToast(`Practice Set "${setTitle}" published!`);
    setSetTitle('');
  };

  const filteredCustomQuestions = ownerContent.customQuestions.filter((q) => {
    if (q.track !== selectedTrack) return false;
    if (!searchManage.trim()) return true;
    const s = searchManage.toLowerCase();
    return (
      q.prompt.toLowerCase().includes(s) ||
      q.chapterName.toLowerCase().includes(s) ||
      q.subject.toLowerCase().includes(s)
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-[#E5E7EB] dark:border-[#222834] flex items-center justify-between gap-3 bg-[#FAFAFB] dark:bg-[#0E1116]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-accent text-white flex items-center justify-center shadow-sm">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display font-bold text-base sm:text-lg">
                  Owner / Admin Control Portal
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 uppercase tracking-wide">
                  Live DB
                </span>
              </div>
              <p className="text-xs text-[#64748B]">
                Upload real questions, schedule live 15-exam papers, and create practice sets.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Track Switcher */}
            <div className="flex bg-white dark:bg-[#1A2029] border border-[#E5E7EB] dark:border-[#222834] rounded-lg p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => {
                  setSelectedTrack('NEET');
                  setQSubject('Biology');
                  setExamMarks(720);
                }}
                className={`px-3 py-1 rounded-md transition-colors ${
                  selectedTrack === 'NEET'
                    ? 'bg-accent text-white'
                    : 'text-[#64748B] hover:text-[#0F172A] dark:hover:text-white'
                }`}
              >
                NEET
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedTrack('JEE');
                  setQSubject('Physics');
                  setExamMarks(300);
                }}
                className={`px-3 py-1 rounded-md transition-colors ${
                  selectedTrack === 'JEE'
                    ? 'bg-accent text-white'
                    : 'text-[#64748B] hover:text-[#0F172A] dark:hover:text-white'
                }`}
              >
                JEE
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0F172A] dark:hover:text-white hover:bg-[#E5E7EB] dark:hover:bg-[#222834] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-1 px-4 sm:px-5 border-b border-[#E5E7EB] dark:border-[#222834] overflow-x-auto bg-white dark:bg-[#14181F]">
          {(
            [
              { id: 'single_q', label: 'Upload Single Question', icon: Plus },
              { id: 'bulk_q', label: 'Bulk JSON Import', icon: Upload },
              { id: 'schedule_exam', label: 'Schedule Live Exam', icon: Sliders },
              { id: 'mixed_set', label: 'Create Mixed Set', icon: Layers },
              {
                id: 'manage',
                label: `Repository (${ownerContent.customQuestions.length} Qs, ${ownerContent.customLiveExams.length} Exams)`,
                icon: Database,
              },
            ] as { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[]
          ).map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-1.5 py-3 px-3 text-xs font-semibold whitespace-nowrap border-b-2 transition-colors ${
                  active
                    ? 'border-accent text-accent'
                    : 'border-transparent text-[#64748B] hover:text-[#0F172A] dark:hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#FAFAFB] dark:bg-[#0B0D10]">
          {/* TAB 1: SINGLE QUESTION UPLOAD */}
          {tab === 'single_q' && (
            <form onSubmit={handlePublishSingleQuestion} className="space-y-4 max-w-2xl mx-auto">
              <div className="p-3.5 rounded-xl bg-accent-soft border border-accent/20 flex items-start gap-2.5 text-xs text-accent">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  Question uploaded here will immediately appear in <strong>{selectedTrack}</strong> Chapter PYQs, Practice Sessions and Mock Tests!
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#64748B]">Subject</label>
                  <select
                    value={qSubject}
                    onChange={(e) => setQSubject(e.target.value as Subject)}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs font-medium"
                  >
                    {selectedTrack === 'NEET' ? (
                      <>
                        <option value="Biology">Biology</option>
                        <option value="Chemistry">Chemistry</option>
                        <option value="Physics">Physics</option>
                      </>
                    ) : (
                      <>
                        <option value="Physics">Physics</option>
                        <option value="Chemistry">Chemistry</option>
                        <option value="Mathematics">Mathematics</option>
                      </>
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#64748B]">Chapter</label>
                  <select
                    value={qChapterId}
                    onChange={(e) => setQChapterId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs font-medium"
                  >
                    {availableChapters.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#64748B]">Pattern / Format</label>
                  <select
                    value={qFormat}
                    onChange={(e) => setQFormat(e.target.value as QuestionFormat)}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs font-medium"
                  >
                    <option value="MCQ">Single Choice MCQ</option>
                    <option value="Assertion-Reason">Assertion-Reason</option>
                    <option value="Statement">Statement I & II</option>
                    <option value="Match">Match the Column</option>
                    <option value="Numerical">Numerical (Section-B)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#64748B]">Year Tag</label>
                  <input
                    type="text"
                    value={qYearTag}
                    onChange={(e) => setQYearTag(e.target.value)}
                    placeholder="e.g. NEET 2024 Re-Exam"
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#64748B]">NCERT Reference</label>
                  <input
                    type="text"
                    value={qNcertRef}
                    onChange={(e) => setQNcertRef(e.target.value)}
                    placeholder="e.g. Class 12 Page 45"
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#64748B]">Difficulty</label>
                  <select
                    value={qDifficulty}
                    onChange={(e) => setQDifficulty(e.target.value as 'Easy' | 'Moderate' | 'Tough')}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs font-medium"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Moderate">Moderate</option>
                    <option value="Tough">Tough</option>
                  </select>
                </div>
              </div>

              {/* Question Prompt */}
              <div>
                <label className="block text-xs font-semibold mb-1 text-[#64748B]">
                  Question Statement / Prompt <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={3}
                  value={qPrompt}
                  onChange={(e) => setQPrompt(e.target.value)}
                  placeholder="Enter the complete question text or problem statement..."
                  className="w-full p-3 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs focus:outline-none focus:border-accent-solid font-mono"
                  required
                />
              </div>

              {/* Options or Numerical */}
              {qFormat !== 'Numerical' ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-[#64748B]">
                      Options &amp; Correct Answer (Click Radio to select Correct)
                    </label>
                  </div>
                  {[
                    { label: 'A', val: optA, set: setOptA, idx: 0 },
                    { label: 'B', val: optB, set: setOptB, idx: 1 },
                    { label: 'C', val: optC, set: setOptC, idx: 2 },
                    { label: 'D', val: optD, set: setOptD, idx: 3 },
                  ].map((o) => (
                    <div
                      key={o.label}
                      className={`flex items-center gap-2 p-2 rounded-xl border ${
                        correctIdx === o.idx
                          ? 'border-emerald-500/50 bg-emerald-500/5'
                          : 'border-[#E5E7EB] dark:border-[#222834] bg-white dark:bg-[#14181F]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setCorrectIdx(o.idx)}
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                          correctIdx === o.idx
                            ? 'bg-emerald-500 text-white'
                            : 'bg-[#E5E7EB] dark:bg-[#222834] text-[#64748B]'
                        }`}
                      >
                        {o.label}
                      </button>
                      <input
                        type="text"
                        value={o.val}
                        onChange={(e) => o.set(e.target.value)}
                        placeholder={`Option ${o.label} text`}
                        className="flex-1 bg-transparent text-xs focus:outline-none"
                      />
                      {correctIdx === o.idx && (
                        <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          Correct Option
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#64748B]">
                    Numerical Answer Value
                  </label>
                  <input
                    type="text"
                    value={numericalAns}
                    onChange={(e) => setNumericalAns(e.target.value)}
                    placeholder="e.g. 24 or 3.14"
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs font-mono"
                  />
                </div>
              )}

              {/* Solution & Teacher Notes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#64748B]">
                    Step-by-Step Solution
                  </label>
                  <textarea
                    rows={2}
                    value={solutionSteps}
                    onChange={(e) => setSolutionSteps(e.target.value)}
                    placeholder="Step 1: Formula...&#10;Step 2: Substitution..."
                    className="w-full p-2.5 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#64748B]">
                    Hinglish Mentor Hint / Explanation
                  </label>
                  <textarea
                    rows={2}
                    value={hinglishNote}
                    onChange={(e) => setHinglishNote(e.target.value)}
                    placeholder="NCERT Line yaad rakhein... yahan trap tha!"
                    className="w-full p-2.5 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1 text-[#64748B]">
                  Shortcut / 30-Sec Elimination Trick
                </label>
                <input
                  type="text"
                  value={shortcutTrick}
                  onChange={(e) => setShortcutTrick(e.target.value)}
                  placeholder="e.g. Dimensions check karo ya direct formula trick"
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-bold transition-colors shadow-md flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Publish Question to Real Database
              </button>
            </form>
          )}

          {/* TAB 2: BULK JSON IMPORT */}
          {tab === 'bulk_q' && (
            <div className="space-y-4 max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-display font-bold text-sm">Bulk JSON Question Importer</h3>
                  <p className="text-xs text-[#64748B]">
                    Paste an array of 10, 50 or 100 questions to upload entire test series at once.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleLoadSampleJson}
                  className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent-soft text-accent text-xs font-semibold"
                >
                  <FileCode className="w-3.5 h-3.5" />
                  Load Sample Template
                </button>
              </div>

              {bulkError && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-xs">
                  {bulkError}
                </div>
              )}

              <textarea
                rows={12}
                value={bulkJson}
                onChange={(e) => setBulkJson(e.target.value)}
                placeholder="[&#10;  {&#10;    &quot;prompt&quot;: &quot;...&quot;,&#10;    &quot;options&quot;: [&quot;A&quot;, &quot;B&quot;, &quot;C&quot;, &quot;D&quot;],&#10;    &quot;correctIndex&quot;: 1&#10;  }&#10;]"
                className="w-full p-3 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs font-mono focus:outline-none focus:border-accent-solid"
              />

              <button
                type="button"
                onClick={handleBulkUpload}
                className="w-full py-3 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-bold transition-colors shadow-md flex items-center justify-center gap-2"
              >
                <Upload className="w-4 h-4" />
                Validate &amp; Bulk Upload Questions
              </button>
            </div>
          )}

          {/* TAB 3: SCHEDULE LIVE EXAM */}
          {tab === 'schedule_exam' && (
            <form onSubmit={handlePublishLiveExam} className="space-y-4 max-w-2xl mx-auto">
              <div className="p-3.5 rounded-xl bg-accent-soft border border-accent/20 text-xs text-accent">
                Owner scheduled exams will appear directly on the <strong>Live Tests</strong> timeline for students with real count-down timers and post-exam analysis!
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#64748B]">Exam Number</label>
                  <input
                    type="number"
                    min={1}
                    max={25}
                    value={examNumber}
                    onChange={(e) => setExamNumber(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#64748B]">Exam Title</label>
                  <input
                    type="text"
                    value={examTitle}
                    onChange={(e) => setExamTitle(e.target.value)}
                    placeholder="e.g. All-India Real Mock #1"
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs font-medium"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#64748B]">Date / Time Label</label>
                  <input
                    type="text"
                    value={examDate}
                    onChange={(e) => setExamDate(e.target.value)}
                    placeholder="e.g. Nov 24, 2026 · 02:00 PM"
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#64748B]">Gap Label</label>
                  <input
                    type="text"
                    value={examGap}
                    onChange={(e) => setExamGap(e.target.value)}
                    placeholder="e.g. +4 Days Gap"
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#64748B]">Exam Status</label>
                  <select
                    value={examStatus}
                    onChange={(e) => setExamStatus(e.target.value as 'live' | 'upcoming')}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs font-medium"
                  >
                    <option value="live">Live Now (Aspirants can attempt)</option>
                    <option value="upcoming">Upcoming (Opens on date)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1 text-[#64748B]">Syllabus Covered</label>
                <textarea
                  rows={4}
                  value={examSyllabus}
                  onChange={(e) => setExamSyllabus(e.target.value)}
                  placeholder={'Physics: Kinematics, Laws of Motion, Work Power Energy\nChemistry: Atomic Structure, Chemical Bonding\nBiology: Cell Biology, Human Physiology'}
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs leading-relaxed resize-y"
                  required
                />
                <p className="text-[11px] text-[#64748B] mt-1">
                  Tip: Subject-wise lines (e.g. Physics: Ch1, Ch2) automatically Exam Instructions page par colourful badges &amp; topic chips mein design ho jayengi.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#64748B]">Duration (Minutes)</label>
                  <input
                    type="number"
                    value={examDuration}
                    onChange={(e) => setExamDuration(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#64748B]">Total Marks</label>
                  <input
                    type="number"
                    value={examMarks}
                    onChange={(e) => setExamMarks(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1 text-[#64748B]">
                  Teacher Post-Exam Audio Briefing Title
                </label>
                <input
                  type="text"
                  value={teacherTitle}
                  onChange={(e) => setTeacherTitle(e.target.value)}
                  placeholder="e.g. Post-Exam Mentor Briefing #1"
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1 text-[#64748B]">
                  Teacher Audio Summary / Advice
                </label>
                <textarea
                  rows={2}
                  value={teacherSummary}
                  onChange={(e) => setTeacherSummary(e.target.value)}
                  placeholder="Summary of post-test review and 3-day recovery instructions..."
                  className="w-full p-2.5 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-bold transition-colors shadow-md flex items-center justify-center gap-2"
              >
                <Sliders className="w-4 h-4" />
                Schedule &amp; Publish Live Exam
              </button>
            </form>
          )}

          {/* TAB 4: CREATE MIXED SET */}
          {tab === 'mixed_set' && (
            <form onSubmit={handlePublishMixedSet} className="space-y-4 max-w-2xl mx-auto">
              <div className="p-3.5 rounded-xl bg-accent-soft border border-accent/20 text-xs text-accent">
                Create custom timed drills for students (e.g. "Assertion-Reason Marathon", "Formula Speed Drill").
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#64748B]">Set Title</label>
                  <input
                    type="text"
                    value={setTitle}
                    onChange={(e) => setSetTitle(e.target.value)}
                    placeholder="e.g. Top 30 High-Yield Mixed Traps"
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs font-medium"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#64748B]">Badge Label</label>
                  <input
                    type="text"
                    value={setBadge}
                    onChange={(e) => setSetBadge(e.target.value)}
                    placeholder="e.g. HIGH YIELD"
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1 text-[#64748B]">Subtitle / Description</label>
                <input
                  type="text"
                  value={setSubtitle}
                  onChange={(e) => setSetSubtitle(e.target.value)}
                  placeholder="e.g. Mixed high-probability PYQ patterns across NCERT"
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#64748B]">Subject Filter</label>
                  <select
                    value={setSubjectFilter}
                    onChange={(e) => setSetSubjectFilter(e.target.value as Subject | 'ALL')}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs font-medium"
                  >
                    <option value="ALL">All Subjects</option>
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    {selectedTrack === 'NEET' ? (
                      <option value="Biology">Biology</option>
                    ) : (
                      <option value="Mathematics">Mathematics</option>
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#64748B]">Questions Count</label>
                  <input
                    type="number"
                    value={setQCount}
                    onChange={(e) => setSetQCount(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1 text-[#64748B]">Duration (Mins)</label>
                  <input
                    type="number"
                    value={setDuration}
                    onChange={(e) => setSetDuration(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs font-mono"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-bold transition-colors shadow-md flex items-center justify-center gap-2"
              >
                <Layers className="w-4 h-4" />
                Publish Practice Set to App
              </button>
            </form>
          )}

          {/* TAB 5: REPOSITORY & MANAGE */}
          {tab === 'manage' && (
            <div className="space-y-6 max-w-3xl mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchManage}
                    onChange={(e) => setSearchManage(e.target.value)}
                    placeholder="Search custom uploaded questions..."
                    className="w-full pl-9 pr-4 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs focus:outline-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('Reset all owner uploaded questions and exams to default?')) {
                      onResetOwnerContent();
                      onToast('Owner content cleared.');
                    }
                  }}
                  className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20 text-xs font-semibold hover:bg-red-500/20 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Reset Custom DB
                </button>
              </div>

              {/* Custom Live Exams Section */}
              <div className="space-y-2">
                <h3 className="font-display font-bold text-xs uppercase tracking-wider text-[#64748B]">
                  Owner Scheduled Live Exams ({ownerContent.customLiveExams.length})
                </h3>
                {ownerContent.customLiveExams.length === 0 ? (
                  <p className="text-xs text-[#64748B] p-3 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834]">
                    No custom live exams created yet. Use the "Schedule Live Exam" tab to add real exams.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {ownerContent.customLiveExams.map((ex) => (
                      <div
                        key={ex.id}
                        className="p-3.5 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-accent-soft text-accent">
                              {ex.track} #{ex.number}
                            </span>
                            <span className="text-xs font-semibold">{ex.title}</span>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                ex.status === 'live'
                                  ? 'bg-emerald-500/10 text-emerald-600'
                                  : 'bg-amber-500/10 text-amber-600'
                              }`}
                            >
                              {ex.status.toUpperCase()}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#64748B] mt-1">
                            {ex.dateLabel} · {ex.syllabus}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              onToggleExamStatus(
                                ex.id,
                                ex.status === 'live' ? 'upcoming' : 'live'
                              )
                            }
                            className="px-2.5 py-1 rounded-lg text-xs font-medium border border-[#E5E7EB] dark:border-[#222834] hover:bg-[#FAFAFB] dark:hover:bg-[#1A2029]"
                          >
                            Toggle Status
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteLiveExam(ex.id)}
                            className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Custom Questions Section */}
              <div className="space-y-2">
                <h3 className="font-display font-bold text-xs uppercase tracking-wider text-[#64748B]">
                  Owner Uploaded Questions ({filteredCustomQuestions.length} for {selectedTrack})
                </h3>
                {filteredCustomQuestions.length === 0 ? (
                  <p className="text-xs text-[#64748B] p-3 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834]">
                    No custom questions found. Use "Upload Single Question" or "Bulk JSON Import" to add authentic questions.
                  </p>
                ) : (
                  <div className="space-y-2.5 max-h-96 overflow-y-auto">
                    {filteredCustomQuestions.map((q) => (
                      <div
                        key={q.id}
                        className="p-3.5 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] flex items-start justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-accent-soft text-accent">
                              {q.subject}
                            </span>
                            <span className="text-[11px] font-medium text-[#64748B]">
                              {q.chapterName}
                            </span>
                            <span className="text-[10px] font-mono text-amber-600 dark:text-amber-400">
                              {q.yearTag}
                            </span>
                          </div>
                          <p className="text-xs line-clamp-2">{q.prompt}</p>
                          {q.options && (
                            <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                              Correct: Option {String.fromCharCode(65 + (q.correctIndex ?? 0))} ({q.options[q.correctIndex ?? 0]})
                            </p>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => onDeleteQuestion(q.id)}
                          className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10 shrink-0"
                          title="Delete question"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
