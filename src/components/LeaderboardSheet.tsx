import React, { useCallback, useEffect, useState } from 'react';
import { Crown, RefreshCw, Trophy, Users, X } from 'lucide-react';
import { getCloudUserKey } from '../lib/cloudSync';
import {
  fetchExamLeaderboard,
  LeaderboardEntry,
  LeaderboardSnapshot,
} from '../lib/leaderboard';

interface LeaderboardSheetProps {
  examId: string;
  examTitle: string;
  maxScore: number;
  userEmail?: string;
  onClose: () => void;
}

export const LeaderboardSheet: React.FC<LeaderboardSheetProps> = ({
  examId,
  examTitle,
  maxScore,
  userEmail,
  onClose,
}) => {
  const myUserKey = getCloudUserKey(userEmail);
  const [snapshot, setSnapshot] = useState<LeaderboardSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(
    async (forceRefresh = false) => {
      if (forceRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      const data = await fetchExamLeaderboard(examId, myUserKey, forceRefresh);
      setSnapshot(data);
      setLoading(false);
      setRefreshing(false);
    },
    [examId, myUserKey]
  );

  useEffect(() => {
    void loadData(false);
  }, [loadData]);

  const topEntries = snapshot?.topEntries ?? [];
  const first = topEntries[0];
  const second = topEntries[1];
  const third = topEntries[2];
  const restEntries = topEntries.slice(3);
  const myEntry = snapshot?.myEntry ?? null;
  const myRank = snapshot?.myRank ?? null;
  const topperScore = snapshot?.topperEntry?.score ?? null;

  const renderPodiumCard = (
    entry: LeaderboardEntry | undefined,
    rank: 1 | 2 | 3
  ) => {
    if (!entry) {
      return <div key={rank} className="min-w-0" />;
    }
    const isFirst = rank === 1;
    const isMe = myUserKey && entry.userKey === myUserKey;
    const initial = (entry.studentName.trim()[0] || 'S').toUpperCase();
    const ringClass =
      rank === 1
        ? 'bg-amber-500/15 border-amber-400/50 text-amber-500'
        : rank === 2
          ? 'bg-slate-400/15 border-slate-400/40 text-slate-400'
          : 'bg-orange-500/15 border-orange-400/40 text-orange-400';

    return (
      <div
        key={entry.userKey}
        className={`rounded-2xl border p-2.5 flex flex-col items-center text-center min-w-0 ${
          isFirst ? '-mt-2 pb-3' : 'mt-2'
        } ${
          isMe
            ? 'bg-accent/10 border-accent/50'
            : 'bg-white dark:bg-[#14181F] border-[#E5E7EB] dark:border-[#222834]'
        }`}
      >
        <div className="relative mb-1.5">
          <div
            className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-display font-bold text-sm ${ringClass}`}
          >
            {initial}
          </div>
          {isFirst && (
            <Crown className="w-3.5 h-3.5 text-amber-400 absolute -top-2 -right-1.5" />
          )}
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-1.5 py-0.2 rounded-full text-[9px] font-mono font-bold bg-slate-900 text-white dark:bg-white dark:text-slate-900">
            #{rank}
          </span>
        </div>
        <div className="text-[11px] font-semibold text-[#0F172A] dark:text-white truncate w-full mt-1">
          {entry.studentName}
        </div>
        <div className="font-mono text-xs font-bold text-accent tabular-nums mt-0.5">
          {entry.score}
          <span className="text-[10px] font-normal text-[#64748B]">/{entry.maxScore || maxScore}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4">
      <div className="w-full max-w-md h-[88vh] sm:h-auto sm:max-h-[85vh] rounded-t-3xl sm:rounded-3xl bg-[#FAFAFB] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222834] flex flex-col overflow-hidden shadow-2xl">
        {/* Clean Single Header */}
        <div className="px-4 py-3 bg-white dark:bg-[#14181F] border-b border-[#E5E7EB] dark:border-[#222834] flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0F172A] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
            <h2 className="font-display font-bold text-sm text-[#0F172A] dark:text-white truncate">
              {examTitle}
            </h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {snapshot && snapshot.totalParticipants > 0 && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 dark:bg-white/[0.06] text-[11px] font-mono font-semibold text-[#64748B] dark:text-slate-300">
                <Users className="w-3 h-3" />
                {snapshot.totalParticipants}
              </span>
            )}
            <button
              type="button"
              onClick={() => void loadData(true)}
              disabled={refreshing || loading}
              aria-label="Refresh"
              className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0F172A] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {loading ? (
            <div className="h-56 flex items-center justify-center">
              <div className="w-7 h-7 rounded-full border-2 border-accent border-t-transparent animate-spin" />
            </div>
          ) : snapshot?.error ? (
            <div className="h-56 flex flex-col items-center justify-center text-center gap-2 text-[#64748B]">
              <Trophy className="w-8 h-8 opacity-40" />
              <span className="text-xs font-medium">Firestore access required</span>
            </div>
          ) : topEntries.length === 0 ? (
            <div className="h-56 flex flex-col items-center justify-center text-center gap-2 text-[#64748B]">
              <Trophy className="w-8 h-8 opacity-40" />
              <span className="text-xs font-medium">No entries yet</span>
            </div>
          ) : (
            <>
              {/* Top 3 Podium */}
              <div className="grid grid-cols-3 gap-2 pt-2">
                {renderPodiumCard(second, 2)}
                {renderPodiumCard(first, 1)}
                {renderPodiumCard(third, 3)}
              </div>

              {/* You vs Topper Stat Bar */}
              {myEntry && myRank && (
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2.5 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-center">
                    <div className="text-[10px] text-[#64748B]">Your Rank</div>
                    <div className="font-mono text-sm font-bold text-[#0F172A] dark:text-white mt-0.5">
                      #{myRank}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-center">
                    <div className="text-[10px] text-[#64748B]">Percentile</div>
                    <div className="font-mono text-sm font-bold text-accent mt-0.5">
                      {snapshot?.myPercentile !== null && snapshot?.myPercentile !== undefined
                        ? `${snapshot.myPercentile}%`
                        : '—'}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] text-center">
                    <div className="text-[10px] text-[#64748B]">Topper</div>
                    <div className="font-mono text-sm font-bold text-emerald-500 mt-0.5">
                      {topperScore ?? '—'}
                      <span className="text-[10px] font-normal text-[#64748B]">/{maxScore}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Rankings List (#4+) */}
              {restEntries.length > 0 && (
                <div className="rounded-2xl bg-white dark:bg-[#14181F] border border-[#E5E7EB] dark:border-[#222834] divide-y divide-[#E5E7EB] dark:divide-[#222834] overflow-hidden">
                  {restEntries.map((entry) => {
                    const isMe = Boolean(myUserKey && entry.userKey === myUserKey);
                    return (
                      <div
                        key={entry.userKey}
                        className={`px-3.5 py-2.5 flex items-center justify-between gap-3 ${
                          isMe ? 'bg-accent/10' : ''
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-7 text-xs font-mono font-bold text-[#64748B] shrink-0">
                            #{entry.rank}
                          </span>
                          <span className="text-xs font-semibold text-[#0F172A] dark:text-white truncate">
                            {entry.studentName}
                          </span>
                          {isMe && (
                            <span className="px-1.5 py-0.5 rounded bg-accent/20 text-accent text-[9px] font-bold shrink-0">
                              You
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-3 shrink-0 font-mono text-xs tabular-nums">
                          <span className="text-[11px] text-[#64748B]">{entry.accuracyPercent}%</span>
                          <span className="font-bold text-[#0F172A] dark:text-white">
                            {entry.score}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>

        {/* Pinned User Footer if outside Top 3 */}
        {!loading && myEntry && myRank && myRank > 3 && (
          <div className="px-4 py-2.5 bg-white dark:bg-[#14181F] border-t border-accent/30 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-xs font-mono font-bold text-accent shrink-0">#{myRank}</span>
              <span className="text-xs font-bold text-[#0F172A] dark:text-white truncate">
                {myEntry.studentName}
              </span>
            </div>
            <div className="flex items-center gap-3 shrink-0 font-mono text-xs tabular-nums">
              <span className="text-[11px] text-[#64748B]">{myEntry.accuracyPercent}%</span>
              <span className="font-bold text-accent">
                {myEntry.score}/{myEntry.maxScore || maxScore}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
