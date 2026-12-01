/// <reference types="vite/client" />
import { ExamTrack, Question } from '../types';

export interface RecoveryNotesSheet {
  title: string;
  keyConcepts: string[];
  formulas: string[];
  examTraps: string[];
  quickTrick: string;
}

function getCacheKey(track: ExamTrack, chapterId: string | undefined, chapterName: string): string {
  const slug = (chapterId || chapterName).toLowerCase().replace(/[^a-z0-9_-]+/g, '-');
  return `rp_ai_recovery_notes_v1_${track}_${slug}`;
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

export function sanitizeNoteLine(raw: string): string {
  let line = String(raw ?? '')
    .replace(/```[a-zA-Z]*\r?\n?/g, ' ')
    .replace(/```/g, '')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<sup>(.*?)<\/sup>/gi, '^{$1}')
    .replace(/<sub>(.*?)<\/sub>/gi, '_{$1}')
    .replace(/<[^>]+>/g, '')
    .replace(/\\ce\{/g, '\\mathrm{')
    .replace(/\\begin\{(?:tabular|array)\}(?:\{[^}]*\})?/g, '')
    .replace(/\\end\{(?:tabular|array)\}/g, '')
    .replace(/\\hline/g, '')
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, inner) => `$${String(inner).replace(/\s+/g, ' ').trim()}$`)
    .replace(/\\\[([\s\S]+?)\\\]/g, (_, inner) => `$${String(inner).replace(/\s+/g, ' ').trim()}$`)
    .replace(/\\\(([\s\S]+?)\\\)/g, (_, inner) => `$${String(inner).replace(/\s+/g, ' ').trim()}$`)
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/^#{1,6}\s+/, '')
    .trim();

  if (/^\|?[\s:-]+(?:\|[\s:-]+)+\|?$/.test(line)) {
    return '';
  }

  if (line.startsWith('|') && line.endsWith('|')) {
    line = line
      .slice(1, -1)
      .split('|')
      .map((c) => c.trim())
      .filter(Boolean)
      .join(' • ');
  }

  return balanceInlineDollars(line).replace(/\s{2,}/g, ' ').trim();
}

function sanitizeNotesSheet(sheet: RecoveryNotesSheet): RecoveryNotesSheet {
  return {
    title: sanitizeNoteLine(sheet.title),
    keyConcepts: sheet.keyConcepts.map(sanitizeNoteLine).filter(Boolean),
    formulas: sheet.formulas.map(sanitizeNoteLine).filter(Boolean),
    examTraps: sheet.examTraps.map(sanitizeNoteLine).filter(Boolean),
    quickTrick: sanitizeNoteLine(sheet.quickTrick),
  };
}

export function getCachedRecoveryNotes(
  track: ExamTrack,
  chapterId: string | undefined,
  chapterName: string
): RecoveryNotesSheet | null {
  try {
    const raw = localStorage.getItem(getCacheKey(track, chapterId, chapterName));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as RecoveryNotesSheet;
    if (!parsed || !Array.isArray(parsed.keyConcepts)) return null;
    return sanitizeNotesSheet(parsed);
  } catch {
    return null;
  }
}

async function buildOfflineChapterSheet(
  chapterId: string | undefined,
  chapterName: string
): Promise<RecoveryNotesSheet | null> {
  if (!chapterId) return null;
  try {
    const res = await fetch(`/chapter_questions/${chapterId}.json`);
    const isJson = res.headers.get('content-type')?.includes('application/json');
    if (!res.ok || !isJson) return null;
    const qs = (await res.json()) as Question[];
    if (!Array.isArray(qs) || qs.length === 0) return null;

    const concepts: string[] = [];
    const formulas: string[] = [];
    const traps: string[] = [];
    let quickTrick = '';

    for (const q of qs) {
      const note = q.hinglishMentorNote?.trim();
      if (note && concepts.length < 4 && !concepts.includes(note)) {
        concepts.push(note);
      }

      if (Array.isArray(q.solutionSteps)) {
        for (const step of q.solutionSteps) {
          const s = step?.trim();
          if (
            s &&
            formulas.length < 3 &&
            (s.includes('$') || s.includes('=') || s.includes('^')) &&
            !formulas.includes(s)
          ) {
            formulas.push(s);
          }
        }
      }

      const trick = q.shortcutTrick?.trim();
      if (trick) {
        if (!quickTrick) {
          quickTrick = trick;
        } else if (traps.length < 3 && !traps.includes(trick)) {
          traps.push(trick);
        }
      }

      if (concepts.length >= 4 && formulas.length >= 3 && traps.length >= 3 && quickTrick) {
        break;
      }
    }

    if (traps.length === 0) {
      traps.push(
        `Har question mein units aur sign convention (+ / -) dhyan se check karo taaki -1 negative na ho.`,
        `Options eliminate karne ke liye extreme cases aur dimensional check zaroor lagao.`
      );
    }

    if (concepts.length === 0 && formulas.length === 0) return null;

    return sanitizeNotesSheet({
      title: `${chapterName} — Offline NCERT Hinglish Sheet`,
      keyConcepts: concepts,
      formulas,
      examTraps: traps,
      quickTrick,
    });
  } catch {
    return null;
  }
}

export async function fetchRecoveryNotes(params: {
  track: ExamTrack;
  chapterId?: string;
  chapterName: string;
  subject?: string;
  forceRefresh?: boolean;
}): Promise<{ notes: RecoveryNotesSheet; cached: boolean; offlineFallback?: boolean }> {
  const { track, chapterId, chapterName, subject, forceRefresh = false } = params;

  if (!forceRefresh) {
    const cached = getCachedRecoveryNotes(track, chapterId, chapterName);
    if (cached) {
      return { notes: cached, cached: true };
    }
  }

  const apiBase = (import.meta.env.VITE_API_BASE_URL as string | undefined)
    ?.trim()
    .replace(/\/+$/, '');
  const endpoint = apiBase ? `${apiBase}/api/recovery-notes` : '/api/recovery-notes';

  const controller = new AbortController();
  const timerId = window.setTimeout(() => controller.abort(), 16000);

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ track, chapterId, chapterName, subject }),
      signal: controller.signal,
    });

    const data = (await res.json().catch(() => ({}))) as {
      notes?: RecoveryNotesSheet;
      error?: string;
    };

    if (!res.ok || !data.notes) {
      throw new Error(data.error || 'Unable to generate 2-Min NCERT Cheat-Sheet right now.');
    }

    const sanitized = sanitizeNotesSheet(data.notes);
    try {
      localStorage.setItem(getCacheKey(track, chapterId, chapterName), JSON.stringify(sanitized));
    } catch {
      // Ignore storage quota errors
    }

    return { notes: sanitized, cached: false };
  } catch (err: any) {
    const offlineSheet = await buildOfflineChapterSheet(chapterId, chapterName);
    if (offlineSheet) {
      return { notes: offlineSheet, cached: false, offlineFallback: true };
    }
    throw new Error(
      err?.name === 'AbortError'
        ? 'Network slow hai — please Retry dabao.'
        : err?.message || 'Internet connection check karke Retry dabao.'
    );
  } finally {
    window.clearTimeout(timerId);
  }
}
