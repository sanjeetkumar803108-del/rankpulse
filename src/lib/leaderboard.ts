import {
  collection,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { db } from './firebase';
import { ExamAttempt, ExamTrack } from '../types';
import { AntiCheatReport } from '../utils/antiCheat';

export interface LeaderboardEntry {
  userKey: string;
  studentName: string;
  track: ExamTrack;
  score: number;
  maxScore: number;
  accuracyPercent: number;
  timeSpentMin: number;
  rank?: number;
  flagged?: boolean;
  tabSwitches?: number;
  attemptedCount?: number;
  deviceId?: string;
}

const DEVICE_ID_KEY = 'rp_device_id_v1';
const DEVICE_LOCK_KEY = 'rp_lb_device_lock_v1';

function getOrCreateDeviceId(): string {
  try {
    const existing = localStorage.getItem(DEVICE_ID_KEY);
    if (existing) return existing;
    const generated = `dev_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
    localStorage.setItem(DEVICE_ID_KEY, generated);
    return generated;
  } catch {
    return 'dev_unknown';
  }
}

function hasDeviceSubmittedExam(examId: string): boolean {
  try {
    const raw = localStorage.getItem(DEVICE_LOCK_KEY);
    if (!raw) return false;
    const locked = JSON.parse(raw) as string[];
    return Array.isArray(locked) && locked.includes(examId);
  } catch {
    return false;
  }
}

function markDeviceSubmittedExam(examId: string): void {
  try {
    const raw = localStorage.getItem(DEVICE_LOCK_KEY);
    const locked = raw ? (JSON.parse(raw) as string[]) : [];
    const next = Array.isArray(locked) ? Array.from(new Set([...locked, examId])) : [examId];
    localStorage.setItem(DEVICE_LOCK_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
}

export interface LeaderboardSnapshot {
  examId: string;
  topEntries: LeaderboardEntry[];
  totalParticipants: number;
  myEntry: LeaderboardEntry | null;
  myRank: number | null;
  myPercentile: number | null;
  topperEntry: LeaderboardEntry | null;
  error?: string;
}

const CACHE_TTL_MS = 2 * 60 * 1000;
const leaderboardCache = new Map<string, { expiresAt: number; data: LeaderboardSnapshot }>();

function formatPublicName(name: string): string {
  const trimmed = (name || '').trim();
  if (!trimmed) return 'Student';
  return trimmed.slice(0, 24);
}

function clearExamCache(examId: string): void {
  for (const key of leaderboardCache.keys()) {
    if (key.startsWith(`${examId}:`)) {
      leaderboardCache.delete(key);
    }
  }
}

/**
 * Publishes the student's first attempt for an exam to Firestore `leaderboards/{examId}/entries/{userKey}`.
 * Returns true if published, false if skipped (already submitted or offline/restricted).
 */
export async function submitLeaderboardEntry(
  examId: string,
  userKey: string,
  studentName: string,
  attempt: ExamAttempt,
  antiCheat?: AntiCheatReport
): Promise<boolean> {
  if (antiCheat?.flagged) {
    return false;
  }
  if (hasDeviceSubmittedExam(examId)) {
    return false;
  }

  const attemptedCount = Math.max(0, (attempt.correctCount ?? 0) + (attempt.wrongCount ?? 0));
  const isMega = examId.includes('sunday-mega');
  if (isMega) {
    if (attemptedCount < 20 || attempt.timeSpentMin < 10) {
      return false;
    }
  } else if (attemptedCount < 10 || attempt.timeSpentMin < 3) {
    return false;
  }

  try {
    const ref = doc(db, 'leaderboards', examId, 'entries', userKey);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      markDeviceSubmittedExam(examId);
      return false;
    }

    const deviceId = getOrCreateDeviceId();
    await setDoc(ref, {
      userKey,
      studentName: formatPublicName(studentName),
      track: attempt.track,
      score: attempt.score,
      maxScore: attempt.maxScore,
      accuracyPercent: attempt.accuracyPercent,
      timeSpentMin: attempt.timeSpentMin,
      attemptedCount,
      deviceId,
      tabSwitches: antiCheat?.tabSwitches ?? 0,
      flagged: false,
      submittedAt: serverTimestamp(),
    });

    markDeviceSubmittedExam(examId);
    clearExamCache(examId);
    return true;
  } catch {
    return false;
  }
}

/**
 * Fetches Top 50 rankings, total participant count, user's real rank & percentile for an exam.
 */
export async function fetchExamLeaderboard(
  examId: string,
  myUserKey?: string | null,
  forceRefresh = false
): Promise<LeaderboardSnapshot> {
  const cacheKey = `${examId}:${myUserKey ?? ''}`;
  if (!forceRefresh) {
    const cached = leaderboardCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.data;
    }
  }

  try {
    const entriesCol = collection(db, 'leaderboards', examId, 'entries');
    const [topSnap, countSnap] = await Promise.all([
      getDocs(query(entriesCol, orderBy('score', 'desc'), limit(50))),
      getCountFromServer(entriesCol),
    ]);

    const rawTop: LeaderboardEntry[] = topSnap.docs
      .filter((d) => !(d.data() as Partial<LeaderboardEntry>).flagged)
      .map((d) => {
        const data = d.data() as Partial<LeaderboardEntry>;
        return {
          userKey: data.userKey || d.id,
          studentName: formatPublicName(data.studentName || 'Student'),
          track: (data.track as ExamTrack) || 'NEET',
          score: Number(data.score ?? 0),
          maxScore: Number(data.maxScore ?? 720),
          accuracyPercent: Number(data.accuracyPercent ?? 0),
          timeSpentMin: Number(data.timeSpentMin ?? 1),
        };
      });

    // Tie-break same scores by lower timeSpentMin first in JS to avoid composite index requirement
    rawTop.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.timeSpentMin - b.timeSpentMin;
    });

    const topEntries: LeaderboardEntry[] = rawTop.map((entry, idx) => ({
      ...entry,
      rank: idx + 1,
    }));

    const totalParticipants = countSnap.data().count;
    const topperEntry = topEntries[0] ?? null;

    let myEntry: LeaderboardEntry | null = null;
    let myRank: number | null = null;

    if (myUserKey) {
      const idxInTop = topEntries.findIndex((e) => e.userKey === myUserKey);
      if (idxInTop >= 0) {
        myEntry = topEntries[idxInTop];
        myRank = idxInTop + 1;
      } else {
        const mySnap = await getDoc(doc(entriesCol, myUserKey));
        if (mySnap.exists() && !(mySnap.data() as Partial<LeaderboardEntry>).flagged) {
          const data = mySnap.data() as Partial<LeaderboardEntry>;
          myEntry = {
            userKey: data.userKey || mySnap.id,
            studentName: formatPublicName(data.studentName || 'Student'),
            track: (data.track as ExamTrack) || 'NEET',
            score: Number(data.score ?? 0),
            maxScore: Number(data.maxScore ?? 720),
            accuracyPercent: Number(data.accuracyPercent ?? 0),
            timeSpentMin: Number(data.timeSpentMin ?? 1),
          };
          const higherSnap = await getCountFromServer(
            query(entriesCol, where('score', '>', myEntry.score))
          );
          myRank = higherSnap.data().count + 1;
          myEntry.rank = myRank;
        }
      }
    }

    const myPercentile =
      totalParticipants > 0 && myRank
        ? Number((((totalParticipants - myRank + 1) / totalParticipants) * 100).toFixed(2))
        : null;

    const snapshot: LeaderboardSnapshot = {
      examId,
      topEntries,
      totalParticipants,
      myEntry,
      myRank,
      myPercentile,
      topperEntry,
    };

    leaderboardCache.set(cacheKey, {
      expiresAt: Date.now() + CACHE_TTL_MS,
      data: snapshot,
    });

    return snapshot;
  } catch {
    return {
      examId,
      topEntries: [],
      totalParticipants: 0,
      myEntry: null,
      myRank: null,
      myPercentile: null,
      topperEntry: null,
      error: 'Unable to load leaderboard',
    };
  }
}
