import React, { useEffect, useRef, useState } from 'react';
import { Crown, Lightbulb, Send, Sparkles, X } from 'lucide-react';
import { askAiDoubt, DoubtChatTurn, getRemainingDoubts } from '../lib/aiMentor';
import { PlanTier, Question } from '../types';
import { MathText } from './MathText';

interface AskAiMentorSheetProps {
  question: Question;
  planTier: PlanTier;
  onOpenPricing?: () => void;
  onClose: () => void;
}

const QUICK_CHIPS = [
  'Explain in simple Hinglish',
  'Why are other options wrong?',
  'Give a quick exam trick',
];

interface ParsedAiReply {
  steps: string[];
  takeaway?: { label: string; body: string };
}

function balanceInlineDollars(line: string): string {
  const unescapedIndices: number[] = [];
  for (let i = 0; i < line.length; i++) {
    if (line[i] === '$' && (i === 0 || line[i - 1] !== '\\')) {
      unescapedIndices.push(i);
    }
  }
  if (unescapedIndices.length % 2 === 1) {
    const lastIdx = unescapedIndices[unescapedIndices.length - 1];
    return line.slice(0, lastIdx) + line.slice(lastIdx + 1);
  }
  return line;
}

function sanitizeAiLine(rawLine: string): string {
  let line = rawLine
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<sup>(.*?)<\/sup>/gi, '^{$1}')
    .replace(/<sub>(.*?)<\/sub>/gi, '_{$1}')
    .replace(/<[^>]+>/g, '')
    .replace(/\\ce\{/g, '\\mathrm{')
    .replace(/\\begin\{(?:tabular|array)\}(?:\{[^}]*\})?/g, '')
    .replace(/\\end\{(?:tabular|array)\}/g, '')
    .replace(/\\hline/g, '')
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, inner) => `$${String(inner).trim()}$`)
    .replace(/\\\[([\s\S]+?)\\\]/g, (_, inner) => `$${String(inner).trim()}$`)
    .replace(/\\\(([\s\S]+?)\\\)/g, (_, inner) => `$${String(inner).trim()}$`)
    .replace(/^#{1,6}\s+/, '')
    .trim();

  if (!line || /^```/.test(line)) return '';

  // Skip markdown table divider rows (e.g. |---|---|)
  if (/^\|?[\s:-]+(?:\|[\s:-]+)+\|?$/.test(line)) {
    return '';
  }

  // Flatten markdown table rows into readable inline bullets
  if (line.startsWith('|') && line.endsWith('|')) {
    const cells = line
      .slice(1, -1)
      .split('|')
      .map((c) => c.trim())
      .filter(Boolean);
    line = cells.join(' • ');
  }

  return balanceInlineDollars(line).replace(/\s{2,}/g, ' ').trim();
}

function parseAiReply(raw: string): ParsedAiReply {
  const preCleaned = String(raw ?? '')
    .replace(/```[a-zA-Z]*\r?\n?/g, '\n')
    .replace(/```/g, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, inner) => `$${String(inner).replace(/\s+/g, ' ').trim()}$`)
    .replace(/\\\[([\s\S]+?)\\\]/g, (_, inner) => `$${String(inner).replace(/\s+/g, ' ').trim()}$`)
    .replace(/\\\(([\s\S]+?)\\\)/g, (_, inner) => `$${String(inner).replace(/\s+/g, ' ').trim()}$`);

  const lines = preCleaned
    .split(/\r?\n/)
    .map(sanitizeAiLine)
    .filter(Boolean);

  const steps: string[] = [];
  let takeaway: { label: string; body: string } | undefined;

  const takeawayRe =
    /^(?:[-*•]\s*)?\*{0,2}(Final Answer|Exam Tip|Shortcut|Key Takeaway)\*{0,2}\s*:\s*\*{0,2}\s*(.+)$/i;
  const stepPrefixRe =
    /^(?:\*{0,2}Step\s*\d+\s*[:.)\-]?\*{0,2}\s*|\*{0,2}\d+\s*[.)]\*{0,2}\s*|[-*•]\s+)/i;

  for (const line of lines) {
    const takeawayMatch = line.match(takeawayRe);
    if (takeawayMatch) {
      const label = takeawayMatch[1].trim();
      const body = takeawayMatch[2].trim();
      if (body) {
        takeaway = { label, body };
        continue;
      }
    }

    const stripped = line.replace(stepPrefixRe, '').replace(/^[:\-]\s*/, '').trim();
    if (stripped) {
      steps.push(stripped);
    }
  }

  if (steps.length === 0 && !takeaway && raw.trim()) {
    steps.push(balanceInlineDollars(raw.trim()));
  }

  return { steps, takeaway };
}

const RichMathLine: React.FC<{ text: string }> = ({ text }) => {
  const segments = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {segments.map((seg, i) => {
        if (seg.startsWith('**') && seg.endsWith('**') && seg.length > 4) {
          const inner = seg.slice(2, -2);
          return (
            <strong key={i} className="font-semibold text-[#0F172A] dark:text-white">
              <MathText text={inner} />
            </strong>
          );
        }
        return <MathText key={i} text={seg} />;
      })}
    </>
  );
};

export const AskAiMentorSheet: React.FC<AskAiMentorSheetProps> = ({
  question,
  planTier,
  onOpenPricing,
  onClose,
}) => {
  const [messages, setMessages] = useState<DoubtChatTurn[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [quota, setQuota] = useState(() => getRemainingDoubts(planTier));
  const containerRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuota(getRemainingDoubts(planTier));
  }, [planTier]);

  useEffect(() => {
    containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, []);

  useEffect(() => {
    if (messages.length > 0 || loading) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messages, loading]);

  const handleAsk = async (text: string) => {
    const clean = text.trim();
    if (!clean || loading) return;

    const currentQuota = getRemainingDoubts(planTier);
    setQuota(currentQuota);
    if (currentQuota.remaining <= 0) {
      return;
    }

    const nextHistory: DoubtChatTurn[] = [...messages, { role: 'user', text: clean }];
    setMessages(nextHistory);
    setInput('');
    setErrorMsg(null);
    setLoading(true);

    try {
      const { answer } = await askAiDoubt({
        question,
        userDoubt: clean,
        history: messages,
      });
      setMessages([...nextHistory, { role: 'model', text: answer }]);
      setQuota(getRemainingDoubts(planTier));
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unable to connect to AI Mentor.');
    } finally {
      setLoading(false);
    }
  };

  const isLimitReached = quota.remaining <= 0;

  return (
    <div
      ref={containerRef}
      className="rounded-2xl bg-[#FAFAFB] dark:bg-[#0B0D10] border border-accent/30 overflow-hidden shadow-sm"
    >
      {/* Inline Header */}
      <div className="px-4 py-2.5 bg-white dark:bg-[#14181F] border-b border-[#E5E7EB] dark:border-[#222834] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-6 h-6 rounded-lg bg-accent-soft text-accent flex items-center justify-center shrink-0">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <span className="font-display font-bold text-xs sm:text-sm text-[#0F172A] dark:text-white truncate">
            AI Mentor — Step-by-Step Doubt Solver
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-white/[0.06] text-[11px] font-mono font-semibold text-[#64748B] dark:text-slate-300">
            {quota.remaining}/{quota.limit} left
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Hide AI Mentor"
            className="p-1 rounded-lg text-[#64748B] hover:text-[#0F172A] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Quick Chips + Step-by-Step Conversation Body */}
      <div className="p-3.5 sm:p-4 space-y-3">
        {messages.length === 0 && !isLimitReached && (
          <div className="flex flex-wrap gap-2">
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => void handleAsk(chip)}
                className="px-3 py-2 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] hover:border-accent text-left text-xs font-medium text-[#0F172A] dark:text-slate-200 transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>
        )}

        {messages.map((m, idx) => {
          if (m.role === 'user') {
            return (
              <div key={idx} className="flex justify-end">
                <div className="max-w-[88%] rounded-2xl rounded-br-sm px-3.5 py-2 bg-accent text-white text-xs sm:text-sm font-medium">
                  {m.text}
                </div>
              </div>
            );
          }

          const parsed = parseAiReply(m.text);
          return (
            <div
              key={idx}
              className="rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] p-3.5 space-y-3 overflow-x-auto"
            >
              <div className="space-y-2.5">
                {parsed.steps.map((stepText, stepIdx) => (
                  <div key={stepIdx} className="flex items-start gap-2.5">
                    <span className="w-6 h-6 rounded-lg bg-accent/10 text-accent font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {stepIdx + 1}
                    </span>
                    <div className="flex-1 min-w-0 text-xs sm:text-sm leading-[1.7] text-[#1E293B] dark:text-slate-200 break-words">
                      <RichMathLine text={stepText} />
                    </div>
                  </div>
                ))}
              </div>

              {parsed.takeaway && (
                <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/25 flex items-start gap-2 text-xs text-[#0F172A] dark:text-slate-100">
                  <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0 leading-relaxed break-words">
                    <span className="font-bold text-amber-600 dark:text-amber-400">
                      {parsed.takeaway.label}:{' '}
                    </span>
                    <RichMathLine text={parsed.takeaway.body} />
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {loading && (
          <div className="rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] px-3.5 py-2.5 inline-flex items-center gap-2 text-xs text-[#64748B]">
            <span className="w-3.5 h-3.5 rounded-full border-2 border-accent border-t-transparent animate-spin" />
            <span>Step-by-step Hinglish explanation ban raha hai...</span>
          </div>
        )}

        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-500">
            {errorMsg}
          </div>
        )}

        {isLimitReached && (
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-2.5">
            <div className="text-xs font-semibold text-[#0F172A] dark:text-white">
              Daily limit reached ({quota.limit}/{quota.limit})
            </div>
            {onOpenPricing && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenPricing();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors shrink-0"
              >
                <Crown className="w-3.5 h-3.5" />
                <span>Upgrade Pass</span>
              </button>
            )}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Inline Doubt Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void handleAsk(input);
        }}
        className="px-3.5 pb-3.5 pt-1 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading || isLimitReached}
          placeholder={isLimitReached ? 'Daily limit reached' : 'Apna doubt Hinglish mein poochho...'}
          className="flex-1 h-10 px-3.5 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-xs sm:text-sm text-[#0F172A] dark:text-white placeholder-[#64748B] focus:outline-none focus:border-accent disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={loading || isLimitReached || !input.trim()}
          aria-label="Send"
          className="w-10 h-10 rounded-xl bg-accent hover:bg-accent-hover text-white flex items-center justify-center shrink-0 disabled:opacity-40 transition-colors"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
