'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Trophy, Flame, Zap } from 'lucide-react';

export default function LeaderboardPage() {
  const { student } = useAuth();
  const displayName = student?.name || student?.full_name || 'Student';
  const userXp = student?.xp ?? 0;
  const userStreak = student?.streak_days ?? 0;

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#E4E4EE] rounded-lg p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-[#F5C63C] text-[#0C0A3E] flex items-center justify-center shrink-0">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#0C0A3E]">
              Campus &amp; Batch Skill Leaderboard
            </h2>
            <p className="text-xs text-[#0C0A3E]/65 mt-0.5">
              {student?.branch ? `Department of ${student.branch}` : 'Your Department'} • {userXp.toLocaleString()} XP earned
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs font-extrabold">
          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#F7F7FA] border border-[#E4E4EE] text-[#0C0A3E]">
            <Flame className="w-3.5 h-3.5 text-[#D4A61E] fill-[#F5C63C]" />
            {userStreak}d Streak
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#0C0A3E] text-[#F5C63C]">
            <Zap className="w-3.5 h-3.5" />
            {userXp.toLocaleString()} XP
          </span>
        </div>
      </div>

      <div className="bg-white border border-[#E4E4EE] rounded-lg p-10 shadow-xs text-center flex flex-col items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-[#F5C63C]/20 text-[#0C0A3E] flex items-center justify-center">
          <Trophy className="w-6 h-6" />
        </div>
        <h3 className="text-sm font-bold text-[#0C0A3E]">
          No leaderboard history yet
        </h3>
        <p className="text-xs text-[#0C0A3E]/60 max-w-sm">
          {displayName}, complete assessments and coding challenges to earn XP and appear in your cohort leaderboard.
        </p>
        <Link
          href="/app/assessments"
          className="mt-1 px-4 py-2 rounded-md bg-[#F5C63C] hover:bg-[#FFD24C] text-[#0C0A3E] text-xs font-bold transition"
        >
          Start Your First Assessment
        </Link>
      </div>
    </div>
  );
}
