import { deleteDoc, doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db } from './firebase';
import { AppState, DailyProgressStat, ExamAttempt, PlanTier } from '../types';

const TIER_RANK: Record<PlanTier, number> = {
  FREE: 0,
  PYQ_49: 1,
  PRO_499: 2,
  ULTRA_999: 3,
};

export const EXTRA_SYNC_STORAGE_KEYS = {
  starredFormulas: 'rankpulse_starred_formulas_v1',
  revisedSheets: 'rankpulse_revised_sheets_v1',
  topicPacks: 'rankpulse_topic_studio_v1',
  cardStatus: 'rankpulse_topic_studio_card_status_v1',
  prepTracker: 'rp_prep_tracker_v1',
} as const;

export const CLOUD_EXTRAS_SYNCED_EVENT = 'rankpulse:cloud-extras-synced';

export interface CloudRevisionExtras {
  starredFormulas?: Record<string, boolean>;
  revisedSheets?: Record<string, boolean>;
  topicPacks?: Record<string, unknown[]>;
  cardStatus?: Record<string, 'got_it' | 'revise'>;
  prepTracker?: Record<string, unknown>;
}

function readJsonFromLocalStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonToLocalStorage(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Collects revision & tracker extras stored outside main AppState so they survive
 * app uninstall / device change when signed in.
 */
export function collectLocalRevisionExtras(): CloudRevisionExtras {
  const rawTopicPacks = readJsonFromLocalStorage<Record<string, unknown[]>>(
    EXTRA_SYNC_STORAGE_KEYS.topicPacks,
    {}
  );
  const cappedTopicPacks: Record<string, unknown[]> = {};
  for (const [trackKey, arr] of Object.entries(rawTopicPacks)) {
    if (Array.isArray(arr)) {
      cappedTopicPacks[trackKey] = arr.slice(0, 10);
    }
  }

  return {
    starredFormulas: readJsonFromLocalStorage<Record<string, boolean>>(
      EXTRA_SYNC_STORAGE_KEYS.starredFormulas,
      {}
    ),
    revisedSheets: readJsonFromLocalStorage<Record<string, boolean>>(
      EXTRA_SYNC_STORAGE_KEYS.revisedSheets,
      {}
    ),
    topicPacks: cappedTopicPacks,
    cardStatus: readJsonFromLocalStorage<Record<string, 'got_it' | 'revise'>>(
      EXTRA_SYNC_STORAGE_KEYS.cardStatus,
      {}
    ),
    prepTracker: readJsonFromLocalStorage<Record<string, unknown>>(
      EXTRA_SYNC_STORAGE_KEYS.prepTracker,
      {}
    ),
  };
}

/**
 * Merges remote Firestore revision extras into localStorage without overwriting
 * newer local progress, and notifies mounted revision views.
 */
export function mergeCloudRevisionExtrasIntoLocal(remoteExtras?: CloudRevisionExtras): void {
  if (!remoteExtras || typeof remoteExtras !== 'object') return;
  let updated = false;

  if (remoteExtras.starredFormulas && typeof remoteExtras.starredFormulas === 'object') {
    const localStarred = readJsonFromLocalStorage<Record<string, boolean>>(
      EXTRA_SYNC_STORAGE_KEYS.starredFormulas,
      {}
    );
    const merged: Record<string, boolean> = { ...localStarred };
    for (const [k, v] of Object.entries(remoteExtras.starredFormulas)) {
      if (v && merged[k] === undefined) {
        merged[k] = true;
      }
    }
    writeJsonToLocalStorage(EXTRA_SYNC_STORAGE_KEYS.starredFormulas, merged);
    updated = true;
  }

  if (remoteExtras.revisedSheets && typeof remoteExtras.revisedSheets === 'object') {
    const localRevised = readJsonFromLocalStorage<Record<string, boolean>>(
      EXTRA_SYNC_STORAGE_KEYS.revisedSheets,
      {}
    );
    const merged: Record<string, boolean> = { ...localRevised };
    for (const [k, v] of Object.entries(remoteExtras.revisedSheets)) {
      if (v && merged[k] === undefined) {
        merged[k] = true;
      }
    }
    writeJsonToLocalStorage(EXTRA_SYNC_STORAGE_KEYS.revisedSheets, merged);
    updated = true;
  }

  if (remoteExtras.cardStatus && typeof remoteExtras.cardStatus === 'object') {
    const localCardStatus = readJsonFromLocalStorage<Record<string, 'got_it' | 'revise'>>(
      EXTRA_SYNC_STORAGE_KEYS.cardStatus,
      {}
    );
    const merged = { ...remoteExtras.cardStatus, ...localCardStatus };
    writeJsonToLocalStorage(EXTRA_SYNC_STORAGE_KEYS.cardStatus, merged);
    updated = true;
  }

  if (remoteExtras.prepTracker && typeof remoteExtras.prepTracker === 'object') {
    const localTracker = readJsonFromLocalStorage<Record<string, Record<string, unknown>>>(
      EXTRA_SYNC_STORAGE_KEYS.prepTracker,
      {}
    );
    const merged: Record<string, Record<string, unknown>> = { ...localTracker };
    for (const [chapId, rEntry] of Object.entries(remoteExtras.prepTracker)) {
      if (rEntry && typeof rEntry === 'object') {
        merged[chapId] = {
          ...(rEntry as Record<string, unknown>),
          ...(localTracker[chapId] ?? {}),
        };
      }
    }
    writeJsonToLocalStorage(EXTRA_SYNC_STORAGE_KEYS.prepTracker, merged);
    updated = true;
  }

  if (remoteExtras.topicPacks && typeof remoteExtras.topicPacks === 'object') {
    const localPacks = readJsonFromLocalStorage<Record<string, Array<{ id?: string }>>>(
      EXTRA_SYNC_STORAGE_KEYS.topicPacks,
      {}
    );
    const mergedTracks: Record<string, Array<{ id?: string }>> = { ...localPacks };
    for (const [trackKey, remoteArr] of Object.entries(remoteExtras.topicPacks)) {
      if (!Array.isArray(remoteArr)) continue;
      const existingArr = Array.isArray(localPacks[trackKey]) ? localPacks[trackKey] : [];
      const seen = new Set<string>();
      const combined: Array<{ id?: string }> = [];
      for (const item of [...existingArr, ...(remoteArr as Array<{ id?: string }>)]) {
        const id = item?.id;
        if (!id || seen.has(id)) continue;
        seen.add(id);
        combined.push(item);
      }
      mergedTracks[trackKey] = combined.slice(0, 12);
    }
    writeJsonToLocalStorage(EXTRA_SYNC_STORAGE_KEYS.topicPacks, mergedTracks);
    updated = true;
  }

  if (updated && typeof window !== 'undefined') {
    window.dispatchEvent(new Event(CLOUD_EXTRAS_SYNCED_EVENT));
  }
}

export function getLegacyEmailCloudKey(email?: string): string | null {
  const clean = email?.trim().toLowerCase();
  if (!clean) return null;
  return `email_${clean.replace(/[^a-z0-9]/g, '_')}`;
}

/**
 * Derives a stable Firestore document ID for the signed-in user.
 * Prefers Firebase Auth UID when available; falls back to normalized email key.
 */
export function getCloudUserKey(email?: string): string | null {
  const uid = auth.currentUser?.uid;
  if (uid) return uid;
  return getLegacyEmailCloudKey(email);
}

/**
 * Loads the user's cloud state from Firestore `users/{userKey}`, migrating
 * from legacy `email_...` key when needed, and hydrates revision extras locally.
 */
export async function loadCloudState(
  userKey: string,
  fallbackEmail?: string
): Promise<Partial<AppState> | null> {
  try {
    let snap = await getDoc(doc(db, 'users', userKey));
    if (!snap.exists() && fallbackEmail) {
      const legacyKey = getLegacyEmailCloudKey(fallbackEmail);
      if (legacyKey && legacyKey !== userKey) {
        const legacySnap = await getDoc(doc(db, 'users', legacyKey));
        if (legacySnap.exists()) {
          snap = legacySnap;
        }
      }
    }
    if (!snap.exists()) return null;
    const data = snap.data() as Partial<AppState> & { revisionExtras?: CloudRevisionExtras };
    if (data.revisionExtras) {
      mergeCloudRevisionExtrasIntoLocal(data.revisionExtras);
    }
    return data;
  } catch {
    return null;
  }
}

/**
 * Persists user profile, progress, bookmarks, mistakes, attempts, daily goals, and revision extras to Firestore.
 */
export async function saveCloudState(userKey: string, state: AppState): Promise<void> {
  try {
    const payload = {
      studentName: state.studentName,
      userEmail: state.userEmail ?? null,
      authProvider: state.authProvider ?? 'email',
      onboarded: state.onboarded,
      track: state.track,
      targetYear: state.targetYear,
      targetScore: state.targetScore,
      theme: state.theme,
      planTier: state.planTier,
      streakDays: state.streakDays,
      bookmarks: state.bookmarks,
      bookmarkQuestions: state.bookmarkQuestions ?? {},
      bookmarkMeta: state.bookmarkMeta ?? {},
      mistakes: state.mistakes,
      solvedQuestionIds: state.solvedQuestionIds,
      attempts: state.attempts,
      completedTaskIds: state.completedTaskIds,
      dailyProgress: state.dailyProgress,
      dailyGoals: state.dailyGoals ?? { pyqTarget: 0, testTarget: 0 },
      settings: state.settings,
      revisionExtras: collectLocalRevisionExtras(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'users', userKey), payload, { merge: true });
  } catch {
    // Offline or Firestore rules restricted — keep localStorage as seamless fallback
  }
}

let extrasSyncTimer: number | null = null;

/**
 * Debounced lightweight sync for revision extras (starred formulas, revised sheets,
 * AI topic packs, flashcards mastery, prep tracker).
 */
export function triggerExtrasCloudSync(explicitEmail?: string): void {
  let email = explicitEmail;
  if (!email) {
    try {
      const raw = localStorage.getItem('rankpulse_state_v2');
      if (raw) {
        const parsed = JSON.parse(raw) as { userEmail?: string; isAuthenticated?: boolean };
        if (parsed?.isAuthenticated !== false) {
          email = parsed?.userEmail;
        }
      }
    } catch {
      // Ignore parse errors
    }
  }

  const userKey = getCloudUserKey(email);
  if (!userKey) return;

  if (extrasSyncTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(extrasSyncTimer);
  }
  if (typeof window === 'undefined') return;

  extrasSyncTimer = window.setTimeout(async () => {
    try {
      await setDoc(
        doc(db, 'users', userKey),
        {
          revisionExtras: collectLocalRevisionExtras(),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    } catch {
      // Offline or Firestore rules restricted — keep localStorage seamlessly
    }
  }, 1200);
}

/**
 * Deletes the user's Firestore document during full account/data deletion.
 */
export async function deleteCloudState(userKey: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'users', userKey));
  } catch {
    // Ignore cleanup errors
  }
}

function mergeDailyProgress(
  localMap: Record<string, DailyProgressStat>,
  remoteMap: Record<string, DailyProgressStat>
): Record<string, DailyProgressStat> {
  const merged: Record<string, DailyProgressStat> = { ...localMap };
  for (const [dateKey, rStat] of Object.entries(remoteMap)) {
    const lStat = merged[dateKey];
    if (!lStat) {
      merged[dateKey] = rStat;
    } else {
      merged[dateKey] = {
        date: dateKey,
        correct: Math.max(lStat.correct ?? 0, rStat.correct ?? 0),
        wrong: Math.max(lStat.wrong ?? 0, rStat.wrong ?? 0),
        timeSpentSec: Math.max(lStat.timeSpentSec ?? 0, rStat.timeSpentSec ?? 0),
        testsTaken: Math.max(lStat.testsTaken ?? 0, rStat.testsTaken ?? 0),
      };
    }
  }
  return merged;
}

function mergeAttempts(local: ExamAttempt[], remote: ExamAttempt[]): ExamAttempt[] {
  const byKey = new Map<string, ExamAttempt>();
  for (const a of [...remote, ...local]) {
    if (!a?.examId) continue;
    const key = `${a.examId}_${a.dateLabel}_${a.score}`;
    if (!byKey.has(key)) {
      byKey.set(key, a);
    }
  }
  return Array.from(byKey.values());
}

/**
 * Merges remote Firestore state with local state without losing progress on either side.
 */
export function mergeCloudAndLocalState(local: AppState, remote: Partial<AppState>): AppState {
  const remoteTier = remote.planTier ?? 'FREE';
  const bestTier =
    TIER_RANK[remoteTier] >= TIER_RANK[local.planTier] ? remoteTier : local.planTier;

  const localGoals = local.dailyGoals ?? { pyqTarget: 0, testTarget: 0 };
  const remoteGoals = remote.dailyGoals ?? { pyqTarget: 0, testTarget: 0 };

  return {
    ...local,
    onboarded: local.onboarded || Boolean(remote.onboarded),
    studentName:
      local.studentName && local.studentName !== 'Student'
        ? local.studentName
        : remote.studentName || local.studentName,
    track: local.onboarded ? local.track : (remote.track ?? local.track),
    targetYear: local.onboarded ? local.targetYear : (remote.targetYear ?? local.targetYear),
    targetScore: local.onboarded ? local.targetScore : (remote.targetScore ?? local.targetScore),
    planTier: bestTier,
    streakDays: Math.max(local.streakDays ?? 0, remote.streakDays ?? 0),
    bookmarks: Array.from(new Set([...(remote.bookmarks ?? []), ...local.bookmarks])),
    bookmarkQuestions: {
      ...(remote.bookmarkQuestions ?? {}),
      ...(local.bookmarkQuestions ?? {}),
    },
    bookmarkMeta: {
      ...(remote.bookmarkMeta ?? {}),
      ...(local.bookmarkMeta ?? {}),
    },
    mistakes: {
      ...(remote.mistakes ?? {}),
      ...local.mistakes,
    },
    solvedQuestionIds: Array.from(
      new Set([...(remote.solvedQuestionIds ?? []), ...local.solvedQuestionIds])
    ),
    attempts: mergeAttempts(local.attempts, remote.attempts ?? []),
    completedTaskIds: Array.from(
      new Set([...(remote.completedTaskIds ?? []), ...local.completedTaskIds])
    ),
    dailyProgress: mergeDailyProgress(local.dailyProgress ?? {}, remote.dailyProgress ?? {}),
    dailyGoals: {
      pyqTarget: localGoals.pyqTarget || remoteGoals.pyqTarget || 0,
      testTarget: localGoals.testTarget || remoteGoals.testTarget || 0,
    },
  };
}
