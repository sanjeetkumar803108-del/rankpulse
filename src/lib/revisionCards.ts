import { FORMULA_SHEETS } from '../data/formulaSheets';
import { ExamAttempt, ExamTrack, MistakeEntry } from '../types';
import { getApiEndpoint } from './apiBase';

export interface RevisionKeyPoint {
  label: string;
  expr: string;
}

export interface RevisionCard {
  id: string;
  subject: string;
  chapterName: string;
  chapterId?: string;
  reason: string;
  mistakeCount: number;
  conceptTitle: string;
  keyPoints: RevisionKeyPoint[];
  trapAlert: string;
  memoryTrick: string;
  source: 'ai' | 'local';
}

const CACHE_KEY = 'rankpulse_ai_revision_cards_v3';

export function buildMistakeSignature(
  track: ExamTrack,
  mistakes: Record<string, MistakeEntry>
): string {
  const keys = Object.values(mistakes)
    .sort((a, b) => (b.lastAttemptedAt || 0) - (a.lastAttemptedAt || 0))
    .slice(0, 12)
    .map((m) => `${m.questionId}:${m.reason || 'none'}`)
    .join('|');
  return `${track}::${Object.keys(mistakes).length}::${keys}`;
}

interface ChapterCheatSheetTemplate {
  match: RegExp;
  title: string;
  keyPoints: RevisionKeyPoint[];
  trap: string;
  trick: string;
}

const CHAPTER_CONCEPT_BANK: ChapterCheatSheetTemplate[] = [
  {
    match: /animal kingdom|animal morphology|frog/i,
    title: 'Animal Kingdom & Frog — NCERT High-Yield',
    keyPoints: [
      { label: 'Male vs Female Frog', expr: 'Male frog has sound-producing vocal sacs + copulatory pad on 1st digit of forelimb.' },
      { label: 'Symmetry & Coelom', expr: 'Platyhelminthes: acoelomate; Aschelminthes: pseudocoelomate; Annelida onwards: eucoelomate.' },
      { label: 'Chordata 4 Hallmarks', expr: 'Notochord, dorsal hollow nerve cord, paired pharyngeal gill slits, post-anal tail.' },
    ],
    trap: 'Tympanum (ear) aur webbed feet dono male aur female frog mein hote hain — sirf vocal sacs & copulatory pad male-only hain.',
    trick: 'P-A-A rule: Platy = Acoelomate, Aschel = pseudocoelomate, Annelida+ = All true coelomate.',
  },
  {
    match: /cell cycle|cell division|mitosis|meiosis/i,
    title: 'Cell Cycle & Division — Phase Formulas',
    keyPoints: [
      { label: 'S-Phase DNA vs Chromosome', expr: 'DNA doubles ($2C \\to 4C$), chromosome number stays SAME ($2n \\to 2n$).' },
      { label: 'Meiosis I Prophase I', expr: 'Leptotene $\\to$ Zygotene (synapsis) $\\to$ Pachytene (crossing over) $\\to$ Diplotene (chiasmata) $\\to$ Diakinesis.' },
      { label: 'Anaphase I vs II', expr: 'Anaphase I separates homologous chromosomes; Anaphase II splits centromere (sister chromatids).' },
    ],
    trap: 'G0 (quiescent) cells metabolically active rehte hain, dead nahi hote — sirf divide karna band karte hain.',
    trick: 'L-Z-P-D-D: "Lazy Zebra Painted Dark Dots" — Crossing over hamesha Pachytene mein!',
  },
  {
    match: /plant kingdom|algae|bryophyte|pteridophyte/i,
    title: 'Plant Kingdom — Life Cycles & Pigments',
    keyPoints: [
      { label: 'Algae Classes', expr: 'Chlorophyceae ($a, b$, starch), Phaeophyceae ($a, c$, fucoxanthin, mannitol), Rhodophyceae ($a, d$, phycoerythrin).' },
      { label: 'Dominant Generations', expr: 'Bryophytes: haploid gametophyte dominant; Pteridophytes & Gymnosperms: diploid sporophyte dominant.' },
      { label: 'Double Fertilization', expr: 'Unique to Angiosperms: Syngamy ($2n$ zygote) + Triple fusion ($3n$ PEN).' },
    ],
    trap: 'Rhodophyceae (red algae) mein flagellated/motile gametes aur zoospores COMPLETELY absent hote hain.',
    trick: 'B-G, P-S: Bryo = Gametophyte dominant, Pterido/Gymno/Angio = Sporophyte dominant.',
  },
  {
    match: /gravitation|orbital|kepler|escape/i,
    title: 'Gravitation — Field, Potential & Satellites',
    keyPoints: [
      { label: 'Variation of g', expr: '$g_h = g(1 - \\frac{2h}{R})$ ($h \\ll R$), $g_d = g(1 - \\frac{d}{R})$' },
      { label: 'Escape & Orbital Speed', expr: '$v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2}\\,v_o$, $v_o = \\sqrt{\\frac{GM}{r}}$' },
      { label: 'Kepler 3rd Law', expr: '$T^2 \\propto r^3$, Total satellite energy $E = -\\frac{GMm}{2r}$' },
    ],
    trap: 'Solid sphere ke andar gravitational potential $V = -\\frac{GM}{2R^3}(3R^2 - r^2)$ hota hai — center par $V = 1.5\\,V_{\\text{surface}}$, zero nahi!',
    trick: 'Satellite ki speed $v \\propto 1/\\sqrt{r}$, aur Escape = $\\sqrt{2} \\times$ Orbital speed.',
  },
  {
    match: /work|energy|power|collision/i,
    title: 'Work, Energy, Power & Collisions',
    keyPoints: [
      { label: 'Work-Energy Theorem', expr: '$W_{\\text{all}} = \\Delta K = K_f - K_i$ (valid in all frames with pseudo force)' },
      { label: 'Vertical Circular Motion', expr: 'Lowest point min speed $= \\sqrt{5gR}$, highest point $= \\sqrt{gR}$' },
      { label: 'Elastic Collision (1D)', expr: '$e = 1$: $v_{\\text{sep}} = v_{\\text{app}}$; equal masses exchange velocities' },
    ],
    trap: 'Conservative force ke liye $F = -\\frac{dU}{dx}$ — negative sign aur stable equilibrium ($d^2U/dx^2 > 0$) check karo.',
    trick: 'String loop complete karne ke liye bottom par $\\sqrt{5gR}$, rod ke liye sirf $\\sqrt{4gR}$!',
  },
];

function findExactChapterSheet(
  trackSheets: typeof FORMULA_SHEETS,
  chapterId?: string,
  chapterName?: string
) {
  const normName = (chapterName || '').toLowerCase().trim();
  return trackSheets.find((s) => {
    if (chapterId && s.chapterId === chapterId) return true;
    if (!normName) return false;
    const sheetNorm = s.chapterName.toLowerCase().trim();
    return (
      sheetNorm === normName ||
      (normName.length >= 8 && sheetNorm.includes(normName.slice(0, 10))) ||
      (sheetNorm.length >= 8 && normName.includes(sheetNorm.slice(0, 10)))
    );
  });
}

function getDominantReason(reasons: (string | undefined)[]): string {
  const counts: Record<string, number> = {};
  reasons.forEach((r) => {
    const label = r || 'Weak Concept';
    counts[label] = (counts[label] || 0) + 1;
  });
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Weak Concept';
}

function getSubjectSpecificTrap(subject: string, chapterName: string, reasonLabel: string): string {
  const s = subject.toLowerCase();
  if (s === 'biology') {
    return `Check NCERT exact terms, exceptions & "correct vs incorrect" statements in ${chapterName}.`;
  }
  if (s === 'chemistry') {
    if (/organic|goc|hydrocarbon|aldehyde|alcohol|amine|halo/i.test(chapterName)) {
      return `Watch out for stereochemistry, reagent selectivity & carbocation rearrangement in ${chapterName}.`;
    }
    return `Verify stoichiometry, units ($R = 8.314$ vs $0.0821$), and sign conventions in ${chapterName}.`;
  }
  if (s === 'mathematics') {
    return `Always check domain restrictions, boundary values, and extraneous roots in ${chapterName}.`;
  }
  if (reasonLabel === 'Silly Mistake') {
    return `Re-check SI units, direction/sign conventions, and factor of $2$ or $\\pi$ in ${chapterName}.`;
  }
  return `Draw a clean FBD/diagram first and verify direction, limits & SI units in ${chapterName}.`;
}

function getSubjectSpecificTrick(subject: string, chapterName: string, reasonLabel: string): string {
  const s = subject.toLowerCase();
  if (reasonLabel === 'Forgot Formula') {
    return `Write the core ${chapterName} equations 3 times from memory before solving the next 3 PYQs.`;
  }
  if (s === 'biology') {
    return `Highlight high-yield NCERT exceptions in ${chapterName} and test yourself with Blur Mode ON.`;
  }
  if (s === 'chemistry') {
    return `Group similar ${chapterName} trends/reagents into a 1-line comparison rule for instant recall.`;
  }
  if (s === 'mathematics') {
    return `Test special values ($0, 1$) or symmetry in ${chapterName} to sanity-check your result.`;
  }
  return `Identify known vs unknown quantities first, then pick the single ${chapterName} conservation/base law.`;
}

function buildDeterministicCardsFromMistakes(
  track: ExamTrack,
  mistakes: Record<string, MistakeEntry>,
  attempts: ExamAttempt[]
): RevisionCard[] {
  const entries = Object.values(mistakes).sort(
    (a, b) => (b.lastAttemptedAt || 0) - (a.lastAttemptedAt || 0)
  );
  const trackSheets = FORMULA_SHEETS.filter((s) => s.tracks.includes(track));

  // Group mistakes by chapterName so we build NON-REPETITIVE chapter/concept cheat-sheets!
  const chapterGroups = new Map<
    string,
    { subject: string; chapterName: string; chapterId?: string; items: MistakeEntry[] }
  >();

  entries.forEach((m) => {
    const key = `${m.subject}::${m.chapterName || 'General'}`;
    const existing = chapterGroups.get(key);
    if (existing) {
      existing.items.push(m);
    } else {
      chapterGroups.set(key, {
        subject: m.subject,
        chapterName: m.chapterName || 'General Revision',
        chapterId: m.chapterId,
        items: [m],
      });
    }
  });

  const sortedGroups = Array.from(chapterGroups.values()).sort(
    (a, b) => b.items.length - a.items.length
  );

  const cards: RevisionCard[] = sortedGroups.slice(0, 6).map((grp, idx) => {
    const dominantReason = getDominantReason(grp.items.map((i) => i.reason));
    const matchedSheet = findExactChapterSheet(trackSheets, grp.chapterId, grp.chapterName);
    const matchedTemplate = CHAPTER_CONCEPT_BANK.find((t) => t.match.test(grp.chapterName));

    let conceptTitle = `${grp.chapterName} — Core Cheat Sheet`;
    let keyPoints: RevisionKeyPoint[] = [];
    let trapAlert = '';
    let memoryTrick = '';

    if (matchedSheet) {
      conceptTitle = matchedSheet.chapterName;
      keyPoints = matchedSheet.formulas.slice(0, 3);
      trapAlert = matchedSheet.examTraps[0] || getSubjectSpecificTrap(grp.subject, grp.chapterName, dominantReason);
      memoryTrick = getSubjectSpecificTrick(grp.subject, grp.chapterName, dominantReason);
    } else if (matchedTemplate) {
      conceptTitle = matchedTemplate.title;
      keyPoints = matchedTemplate.keyPoints;
      trapAlert = matchedTemplate.trap;
      memoryTrick = matchedTemplate.trick;
    } else {
      // Extract non-repetitive concept takeaways from solution steps (never raw question prompts)
      const uniqueSteps: RevisionKeyPoint[] = [];
      grp.items.forEach((item) => {
        const step = item.question?.solutionSteps?.[0]?.trim();
        if (step && uniqueSteps.length < 3 && !uniqueSteps.some((u) => u.expr === step)) {
          uniqueSteps.push({
            label: `Key Concept #${uniqueSteps.length + 1}`,
            expr: step.length > 160 ? `${step.slice(0, 157)}...` : step,
          });
        }
      });
      keyPoints =
        uniqueSteps.length > 0
          ? uniqueSteps
          : [
              {
                label: 'Core Focus',
                expr: `Revise fundamental definitions, governing equations, and NCERT examples from ${grp.chapterName}.`,
              },
            ];
      trapAlert = getSubjectSpecificTrap(grp.subject, grp.chapterName, dominantReason);
      memoryTrick = getSubjectSpecificTrick(grp.subject, grp.chapterName, dominantReason);
    }

    return {
      id: `concept-card-${idx + 1}-${grp.chapterId || grp.chapterName}`,
      subject: grp.subject,
      chapterName: grp.chapterName,
      chapterId: grp.chapterId,
      reason: dominantReason,
      mistakeCount: grp.items.length,
      conceptTitle,
      keyPoints,
      trapAlert,
      memoryTrick,
      source: 'local',
    };
  });

  // If user has 0 saved mistakes but has mock attempt mistakeSummaries, group those by chapter too
  if (cards.length === 0 && attempts.length > 0) {
    const latest = attempts[0];
    const seenChap = new Set<string>();
    (latest.mistakeSummaries ?? []).forEach((ms, i) => {
      if (seenChap.has(ms.chapterName) || cards.length >= 4) return;
      seenChap.add(ms.chapterName);
      const sheet = findExactChapterSheet(trackSheets, ms.chapterId, ms.chapterName);
      const template = CHAPTER_CONCEPT_BANK.find((t) => t.match.test(ms.chapterName));
      cards.push({
        id: `attempt-concept-${i + 1}`,
        subject: ms.subject,
        chapterName: ms.chapterName,
        chapterId: ms.chapterId,
        reason: ms.status === 'wrong' ? 'Weak Concept' : 'Time Pressure',
        mistakeCount: 1,
        conceptTitle: sheet?.chapterName || template?.title || `${ms.chapterName} — Rapid Sheet`,
        keyPoints: sheet?.formulas.slice(0, 3) ||
          template?.keyPoints || [
            { label: 'Core Principle', expr: `Revise key formulas and NCERT traps of ${ms.chapterName}.` },
          ],
        trapAlert:
          sheet?.examTraps[0] ||
          template?.trap ||
          getSubjectSpecificTrap(ms.subject, ms.chapterName, 'Weak Concept'),
        memoryTrick:
          template?.trick ||
          `From ${latest.examTitle}: revise this sheet with Blur Mode ON before your next mock.`,
        source: 'local',
      });
    });
  }

  return cards;
}

export async function getPersonalizedRevisionCards(params: {
  track: ExamTrack;
  studentName?: string;
  mistakes: Record<string, MistakeEntry>;
  attempts: ExamAttempt[];
  forceRefresh?: boolean;
}): Promise<{ cards: RevisionCard[]; source: 'ai' | 'local' }> {
  const { track, studentName, mistakes, attempts, forceRefresh = false } = params;
  const sig = buildMistakeSignature(track, mistakes);

  if (!forceRefresh && typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.sig === sig && Array.isArray(parsed?.cards) && parsed.cards.length > 0) {
          return { cards: parsed.cards, source: parsed.source || 'ai' };
        }
      }
    } catch {
      // Ignore cache read error
    }
  }

  const entries = Object.values(mistakes)
    .sort((a, b) => (b.lastAttemptedAt || 0) - (a.lastAttemptedAt || 0))
    .slice(0, 12);

  if (entries.length === 0) {
    const localOnly = buildDeterministicCardsFromMistakes(track, mistakes, attempts);
    return { cards: localOnly, source: 'local' };
  }

  try {
    const chapterCountMap: Record<string, number> = {};
    entries.forEach((m) => {
      chapterCountMap[m.chapterName] = (chapterCountMap[m.chapterName] || 0) + 1;
    });

    const payload = {
      track,
      studentName: studentName || 'Student',
      mistakes: entries.map((m) => {
        const q = m.question;
        const correctAns =
          q?.options && typeof q.correctIndex === 'number'
            ? q.options[q.correctIndex]
            : q?.numericalAnswer ?? '';
        return {
          questionId: m.questionId,
          subject: m.subject,
          chapterId: m.chapterId,
          chapterName: m.chapterName,
          reason: m.reason,
          promptSnippet: q?.prompt ? q.prompt.replace(/\s+/g, ' ').trim().slice(0, 140) : '',
          correctAnswer: correctAns,
        };
      }),
    };

    const res = await fetch(getApiEndpoint('/api/revision-cards'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(16000),
    });

    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data?.cards) && data.cards.length > 0) {
        const aiCards: RevisionCard[] = data.cards.map((c: any, idx: number) => {
          const rawFormula = String(c.formulaOrRule || '').trim();
          const parts = rawFormula
            .split(/\s*\|\|\s*/)
            .map((p: string) => p.trim())
            .filter(Boolean);
          const keyPoints: RevisionKeyPoint[] =
            parts.length > 0
              ? parts.slice(0, 3).map((expr: string, pIdx: number) => ({
                  label: `Key Point ${pIdx + 1}`,
                  expr,
                }))
              : [{ label: 'Core Rule', expr: rawFormula || `Revise ${c.chapterName}` }];

          return {
            id: c.id || `ai-concept-${idx + 1}`,
            subject: c.subject || 'Physics',
            chapterName: c.chapterName || 'Core Revision',
            reason: c.reason || 'Weak Concept',
            mistakeCount: chapterCountMap[c.chapterName] || 1,
            conceptTitle: c.frontPrompt || `${c.chapterName} — Concept Cheat Sheet`,
            keyPoints,
            trapAlert: c.trapAlert || 'Verify NCERT exceptions, sign conventions & SI units.',
            memoryTrick: c.memoryTrick || 'Test yourself with Blur Mode ON before next mock.',
            source: 'ai' as const,
          };
        });
        try {
          localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ sig, cards: aiCards, source: 'ai', updatedAt: Date.now() })
          );
        } catch {
          // Ignore quota errors
        }
        return { cards: aiCards, source: 'ai' };
      }
    }
  } catch {
    // Fallback cleanly below
  }

  const fallback = buildDeterministicCardsFromMistakes(track, mistakes, attempts);
  try {
    if (fallback.length > 0) {
      localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({ sig, cards: fallback, source: 'local', updatedAt: Date.now() })
      );
    }
  } catch {
    // Ignore
  }
  return { cards: fallback, source: 'local' };
}
