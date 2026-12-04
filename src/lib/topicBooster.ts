import { CHAPTERS } from '../data/chapters';
import { ExamAttempt, ExamTrack, MistakeEntry, Question } from '../types';
import { getApiEndpoint } from './apiBase';

export interface TopicFlashcard {
  id: string;
  front: string;
  back: string;
  memoryHook: string;
}

export interface TopicBoosterPack {
  id: string;
  track: ExamTrack;
  requestedTopic: string;
  topicTitle: string;
  subject: string;
  matchedChapterIds: string[];
  searchKeywords: string[];
  shortNotes: {
    overview: string;
    importantPoints: string[];
    keyFormulas: { label: string; expr: string }[];
    examTraps: string[];
  };
  flashcards: TopicFlashcard[];
  createdAt: number;
  model?: string;
}

const STORAGE_KEY = 'rankpulse_topic_studio_v1';

export function loadSavedTopicPacks(track: ExamTrack): TopicBoosterPack[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    const list: TopicBoosterPack[] = Array.isArray(parsed?.[track]) ? parsed[track] : [];
    return list;
  } catch {
    return [];
  }
}

export function saveTopicPack(track: ExamTrack, pack: TopicBoosterPack): TopicBoosterPack[] {
  let all: Record<string, TopicBoosterPack[]> = {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) all = JSON.parse(raw) || {};
  } catch {
    all = {};
  }
  const existing = Array.isArray(all[track]) ? all[track] : [];
  const filtered = existing.filter(
    (p) => p.id !== pack.id && p.topicTitle.toLowerCase() !== pack.topicTitle.toLowerCase()
  );
  const nextTrack = [pack, ...filtered].slice(0, 12);
  all[track] = nextTrack;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage quota error
  }
  return nextTrack;
}

export function deleteSavedTopicPack(track: ExamTrack, packId: string): TopicBoosterPack[] {
  let all: Record<string, TopicBoosterPack[]> = {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) all = JSON.parse(raw) || {};
  } catch {
    all = {};
  }
  const existing = Array.isArray(all[track]) ? all[track] : [];
  const nextTrack = existing.filter((p) => p.id !== packId);
  all[track] = nextTrack;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage quota error
  }
  return nextTrack;
}

export async function generateTopicBoosterPack(params: {
  track: ExamTrack;
  studentName?: string;
  topic: string;
  mistakes: Record<string, MistakeEntry>;
}): Promise<TopicBoosterPack> {
  const { track, studentName, topic, mistakes } = params;
  const trimmed = topic.trim();
  if (trimmed.length < 2) {
    throw new Error('Please enter at least 2 characters for your weak topic.');
  }

  const availableChapters = CHAPTERS.filter((c) => c.track === track).map((c) => ({
    id: c.id,
    name: c.name,
    subject: c.subject,
  }));

  const mistakeContext = Array.from(
    new Set(
      Object.values(mistakes)
        .sort((a, b) => (b.lastAttemptedAt || 0) - (a.lastAttemptedAt || 0))
        .slice(0, 8)
        .map((m) => `${m.chapterName} (${m.reason || 'Weak Concept'})`)
    )
  );

  const res = await fetch(getApiEndpoint('/api/topic-booster'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      track,
      studentName: studentName || 'Student',
      topic: trimmed,
      availableChapters,
      mistakeContext,
    }),
    signal: AbortSignal.timeout(25000),
  });

  const data = await res.json().catch(() => null);
  if (!res.ok || !data || !data.shortNotes) {
    throw new Error(
      data?.error || 'Could not generate AI notes right now. Check internet/server and retry.'
    );
  }

  return {
    id: `pack-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    track,
    requestedTopic: trimmed,
    topicTitle: data.topicTitle || trimmed,
    subject: data.subject || 'Physics',
    matchedChapterIds: Array.isArray(data.matchedChapterIds) ? data.matchedChapterIds : [],
    searchKeywords: Array.isArray(data.searchKeywords) ? data.searchKeywords : [],
    shortNotes: {
      overview: data.shortNotes.overview || '',
      importantPoints: Array.isArray(data.shortNotes.importantPoints)
        ? data.shortNotes.importantPoints
        : [],
      keyFormulas: Array.isArray(data.shortNotes.keyFormulas) ? data.shortNotes.keyFormulas : [],
      examTraps: Array.isArray(data.shortNotes.examTraps) ? data.shortNotes.examTraps : [],
    },
    flashcards: Array.isArray(data.flashcards) ? data.flashcards : [],
    createdAt: Date.now(),
    model: data.model,
  };
}

const GENERIC_STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'from', 'into', 'that', 'this', 'what', 'when', 'where',
  'class', 'chapter', 'topic', 'neet', 'jee', 'main', 'cell', 'cells', 'theory',
  'law', 'laws', 'force', 'forces', 'motion', 'energy', 'power', 'reaction',
  'system', 'body', 'unit', 'units', 'value', 'number', 'process', 'structure',
  'function', 'history', 'historical', 'discoveries', 'discovery', 'introduction',
  'concept', 'concepts', 'basic', 'basics', 'general', 'type', 'types', 'form',
  'forms', 'plant', 'animal', 'human', 'acid', 'base', 'metal', 'wave', 'light',
  'current', 'field', 'charge', 'rate', 'order', 'state',
]);

const chapterQuestionsCache = new Map<string, Question[]>();

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildSearchTerms(requestedTopic: string | undefined, topic: string, searchKeywords: string[]) {
  const exactPhrases = new Set<string>();
  const reqNorm = (requestedTopic || '').toLowerCase().trim().replace(/\s+/g, ' ');
  if (reqNorm.length >= 4 && !GENERIC_STOP_WORDS.has(reqNorm)) {
    exactPhrases.add(reqNorm);
  }

  for (const kw of searchKeywords) {
    const k = kw.toLowerCase().trim().replace(/\s+/g, ' ');
    if (k.includes(' ') && k.length >= 6) {
      exactPhrases.add(k);
    }
  }

  const topicWords = topic
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 3);

  for (let i = 0; i < topicWords.length - 1; i++) {
    const pair = `${topicWords[i]} ${topicWords[i + 1]}`;
    const hasSpecific =
      !GENERIC_STOP_WORDS.has(topicWords[i]) || !GENERIC_STOP_WORDS.has(topicWords[i + 1]);
    if (hasSpecific && pair.length >= 7) {
      exactPhrases.add(pair);
    }
  }

  const specificTokens = Array.from(
    new Set(
      [requestedTopic || '', topic, ...searchKeywords]
        .join(' ')
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .map((t) => t.trim())
        .filter((t) => t.length >= 3 && !GENERIC_STOP_WORDS.has(t))
    )
  );

  return {
    exactPhrases: Array.from(exactPhrases),
    specificTokens,
  };
}

export async function matchVerifiedPyqsForTopic(params: {
  track: ExamTrack;
  requestedTopic?: string;
  topic: string;
  subject?: string;
  matchedChapterIds: string[];
  searchKeywords: string[];
  solvedQuestionIds: string[];
  maxCount?: number;
}): Promise<{ questions: Question[]; matchedChapterNames: string[]; matchType: 'exact' | 'chapter' }> {
  const {
    track,
    requestedTopic,
    topic,
    subject,
    matchedChapterIds,
    searchKeywords,
    solvedQuestionIds,
    maxCount = 10,
  } = params;

  const trackChapters = CHAPTERS.filter((c) => c.track === track);
  const solvedSet = new Set(solvedQuestionIds);
  const matchedChapIdSet = new Set(matchedChapterIds);
  const { exactPhrases, specificTokens } = buildSearchTerms(requestedTopic, topic, searchKeywords);

  // Subject-wide search chapters (so PYQs stored in adjacent chapters are found too)
  let searchChapters = subject
    ? trackChapters.filter((c) => c.subject.toLowerCase() === subject.toLowerCase())
    : [];

  if (searchChapters.length === 0) {
    searchChapters = matchedChapterIds
      .map((id) => trackChapters.find((c) => c.id === id))
      .filter((c): c is NonNullable<typeof c> => Boolean(c));
  }

  if (searchChapters.length === 0 && specificTokens.length > 0) {
    searchChapters = trackChapters
      .map((c) => {
        const hay = `${c.name} ${c.subject}`.toLowerCase();
        let score = 0;
        for (const tok of specificTokens) {
          if (hay.includes(tok)) score += 3;
        }
        return { chap: c, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((x) => x.chap);
  }

  if (searchChapters.length === 0) {
    return { questions: [], matchedChapterNames: [], matchType: 'chapter' };
  }

  const fetchedResults = await Promise.all(
    searchChapters.map(async (chap) => {
      const cached = chapterQuestionsCache.get(chap.id);
      if (cached) return { chap, qs: cached };
      try {
        const res = await fetch(`/chapter_questions/${chap.id}.json`);
        if (!res.ok) return { chap, qs: [] as Question[] };
        const data: Question[] = await res.json();
        const qs = Array.isArray(data) ? data : [];
        chapterQuestionsCache.set(chap.id, qs);
        return { chap, qs };
      } catch {
        return { chap, qs: [] as Question[] };
      }
    })
  );

  const phraseRegexes = exactPhrases.map((p) => new RegExp(`\\b${escapeRegex(p)}\\b`, 'i'));
  const tokenRegexes = specificTokens.map((t) => new RegExp(`\\b${escapeRegex(t)}\\b`, 'i'));

  const isUnsolvableBrokenMcq = (q: Question): boolean => {
    if (q.format !== 'Numerical') return false;
    const hasTextOpts = Array.isArray(q.options) && q.options.length >= 2;
    const hasImgOpts = Array.isArray(q.optionImages) && q.optionImages.length >= 2;
    if (hasTextOpts || hasImgOpts) return false;
    const p = q.prompt || '';
    const isIntegerCount =
      /\b(number of|how many|sum of|total number|value of|find the|calculate|integer|nearest integer|____+)\b/i.test(
        p
      );
    if (isIntegerCount) return false;
    return /\b(which (?:one|of the following|amongst|among)|correct (?:option|order|statement|match|sequence|plot|graph)|match list\s*i)\b/i.test(
      p
    );
  };

  const scored: {
    q: Question;
    chapName: string;
    inMatchedChapter: boolean;
    relevanceScore: number;
    totalScore: number;
  }[] = [];
  const seenIds = new Set<string>();

  for (const { chap, qs } of fetchedResults) {
    const inMatchedChapter = matchedChapIdSet.has(chap.id);
    for (const q of qs) {
      if (!q?.id || seenIds.has(q.id)) continue;
      if (isUnsolvableBrokenMcq(q)) continue;
      seenIds.add(q.id);

      const hay = `${q.prompt || ''} ${(q.options || []).join(' ')} ${(q.solutionSteps || []).join(' ')}`;
      let relevanceScore = 0;

      for (const re of phraseRegexes) {
        if (re.test(hay)) relevanceScore += 15;
      }
      for (const re of tokenRegexes) {
        if (re.test(hay)) relevanceScore += 6;
      }

      const chapterBonus = inMatchedChapter ? 2 : 0;
      const unsolvedBonus = relevanceScore > 0 && !solvedSet.has(q.id) ? 1 : 0;

      scored.push({
        q,
        chapName: chap.name,
        inMatchedChapter,
        relevanceScore,
        totalScore: relevanceScore + chapterBonus + unsolvedBonus,
      });
    }
  }

  const hasMatchedChapFilter = matchedChapIdSet.size > 0;
  const exactMatches = scored
    .filter((s) =>
      hasMatchedChapFilter
        ? s.inMatchedChapter
          ? s.relevanceScore >= 6
          : s.relevanceScore >= 15
        : s.relevanceScore >= 6
    )
    .sort((a, b) => b.totalScore - a.totalScore)
    .slice(0, maxCount);

  if (exactMatches.length > 0) {
    const matchedChapterNames = Array.from(new Set(exactMatches.map((m) => m.chapName)));
    return {
      questions: exactMatches.map((m) => m.q),
      matchedChapterNames,
      matchType: 'exact',
    };
  }

  // Fallback to matched chapter PYQs (prioritizing unsolved) when no specific keyword match existed
  const chapterFallback = scored
    .filter((s) => matchedChapIdSet.has(s.q.chapterId))
    .sort((a, b) => {
      const aUnsolved = solvedSet.has(a.q.id) ? 0 : 1;
      const bUnsolved = solvedSet.has(b.q.id) ? 0 : 1;
      return bUnsolved - aUnsolved;
    })
    .slice(0, maxCount);

  return {
    questions: chapterFallback.map((m) => m.q),
    matchedChapterNames: Array.from(new Set(chapterFallback.map((m) => m.chapName))),
    matchType: 'chapter',
  };
}

const HARD_TOPICS_NEET = [
  'Rotational Motion & Rolling',
  'Electrostatic Potential & Gauss Law',
  'AC Circuits & LCR Resonance',
  'Semiconductors & Logic Gates',
  'Ionic Equilibrium & Buffer',
  'Electrochemistry & Nernst Eq',
  'Aldol & Cannizzaro Reaction',
  'Coordination Compounds & CFT',
  'Lac Operon & Gene Regulation',
  'C4 Pathway & Photorespiration',
  'Human Cardiac Cycle & ECG',
  'Counter-Current Nephron',
];

const HARD_TOPICS_JEE = [
  'Rolling Motion on Incline',
  'Gauss Law & Self Energy',
  'RC & LR Transient Circuits',
  'YDSE & Thin Film Interference',
  'Buffer & Solubility Equilibrium',
  'Crystal Field Splitting & Isomers',
  'SN1 vs SN2 vs E1 vs E2',
  'Aldol & Perkin Condensation',
  'Definite Integration Properties',
  '3D Planes & Skew Lines',
  'Bayes Theorem & Distributions',
  'Differential Equations (Linear)',
];

export function getRandomHardTopics(track: ExamTrack, count = 5): string[] {
  const pool = [...(track === 'JEE' ? HARD_TOPICS_JEE : HARD_TOPICS_NEET)];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

const QUICK_PICKS_CACHE_KEY = 'rankpulse_ai_quick_picks_v1';

export async function fetchAiWeakQuickPicks(params: {
  track: ExamTrack;
  mistakes: Record<string, MistakeEntry>;
  attempts: ExamAttempt[];
}): Promise<{ picks: string[]; source: 'ai' | 'fallback' | 'none' }> {
  const { track, mistakes, attempts } = params;
  const wrongItems: {
    idKey: string;
    subject: string;
    chapterName: string;
    reason?: string;
    promptSnippet?: string;
  }[] = [];

  Object.values(mistakes)
    .sort((a, b) => (b.lastAttemptedAt || 0) - (a.lastAttemptedAt || 0))
    .slice(0, 10)
    .forEach((m) => {
      wrongItems.push({
        idKey: `${m.questionId}:${m.reason || ''}`,
        subject: m.subject,
        chapterName: m.chapterName,
        reason: m.reason,
        promptSnippet: m.question?.prompt
          ? m.question.prompt.replace(/\s+/g, ' ').trim().slice(0, 120)
          : undefined,
      });
    });

  attempts.slice(0, 3).forEach((att, aIdx) => {
    (att.mistakeSummaries || [])
      .filter((ms) => ms.status === 'wrong')
      .slice(0, 4)
      .forEach((ms, mIdx) => {
        if (wrongItems.length < 15) {
          wrongItems.push({
            idKey: `att-${aIdx}-${mIdx}-${ms.chapterId}`,
            subject: ms.subject,
            chapterName: ms.chapterName,
            promptSnippet: ms.promptSnippet,
          });
        }
      });

    if (wrongItems.length === 0 && Array.isArray(att.weakChapterNames)) {
      att.weakChapterNames.slice(0, 5).forEach((chapName, cIdx) => {
        wrongItems.push({
          idKey: `wchap-${aIdx}-${cIdx}-${chapName}`,
          subject: track === 'JEE' ? 'Physics' : 'Biology',
          chapterName: chapName,
        });
      });
    }
  });

  const buildLocalQuickPicks = (): string[] => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const item of wrongItems) {
      const name = (item.chapterName || '').trim();
      if (name && !seen.has(name.toLowerCase())) {
        seen.add(name.toLowerCase());
        list.push(name);
        if (list.length >= 5) return list;
      }
    }
    for (const fallback of getRandomHardTopics(track, 5)) {
      if (!seen.has(fallback.toLowerCase())) {
        seen.add(fallback.toLowerCase());
        list.push(fallback);
        if (list.length >= 5) break;
      }
    }
    return list;
  };

  if (wrongItems.length === 0) {
    return { picks: getRandomHardTopics(track, 5), source: 'fallback' };
  }

  const sig = `${track}::${wrongItems.length}::${wrongItems
    .slice(0, 8)
    .map((w) => w.idKey)
    .join('|')}`;

  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem(QUICK_PICKS_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.[track]?.sig === sig && Array.isArray(parsed[track].picks) && parsed[track].picks.length > 0) {
          return { picks: parsed[track].picks, source: 'ai' };
        }
      }
    } catch {
      // Ignore cache error
    }
  }

  try {
    const res = await fetch(getApiEndpoint('/api/topic-booster'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: 'suggest_picks',
        track,
        wrongItems: wrongItems.map(({ subject, chapterName, reason, promptSnippet }) => ({
          subject,
          chapterName,
          reason,
          promptSnippet,
        })),
      }),
      signal: AbortSignal.timeout(16000),
    });

    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data?.picks) && data.picks.length > 0) {
        try {
          const prevRaw = localStorage.getItem(QUICK_PICKS_CACHE_KEY);
          const all = prevRaw ? JSON.parse(prevRaw) : {};
          all[track] = { sig, picks: data.picks, updatedAt: Date.now() };
          localStorage.setItem(QUICK_PICKS_CACHE_KEY, JSON.stringify(all));
        } catch {
          // Ignore quota error
        }
        return { picks: data.picks, source: 'ai' };
      }
    }
  } catch {
    // Graceful local fallback if offline/error
  }

  return { picks: buildLocalQuickPicks(), source: 'fallback' };
}
