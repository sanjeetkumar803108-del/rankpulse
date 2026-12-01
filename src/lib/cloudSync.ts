import { deleteDoc, doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db } from './firebase';
import { AppState, DailyProgressStat, ExamAttempt, PlanTier } from '../types';

const TIER_RANK: Record<PlanTier, number> = {
  FREE: 0,
  PYQ_49: 1,
  PRO_499: 2,
  ULTRA_999: 3,
};

/**
 * Derives a stable Firestore document ID for the signed-in user.
 * Prefers Firebase Auth UID when available; falls back to normalized email key.
 */
export function getCloudUserKey(email?: string): string | null {
  const uid = auth.currentUser?.uid;
  if (uid) return uid;
  const clean = email?.trim().toLowerCase();
  if (!clean) return null;
  return `email_${clean.replace(/[^a-z0-9]/g, '_')}`;
}

/**
 * Loads the user's cloud state from Firestore `users/{userKey}`.
 */
export async function loadCloudState(userKey: string): Promise<Partial<AppState> | null> {
  try {
    const snap = await getDoc(doc(db, 'users', userKey));
    if (!snap.exists()) return null;
    return snap.data() as Partial<AppState>;
  } catch {
    return null;
  }
}

/**
 * Persists user profile, progress, bookmarks, mistakes, attempts, and daily goals to Firestore.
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
      updatedAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'users', userKey), payload, { merge: true });
  } catch {
    // Offline or Firestore rules restricted — keep localStorage as seamless fallback
  }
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
