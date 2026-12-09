'use client';

import { useAuth } from '@/context/AuthContext';
import { Trophy, Flame, Zap } from 'lucide-react';

export default function LeaderboardPage() {
  const { student } = useAuth();
  const displayName = student?.name || student?.full_name || 'G. P. P. Saradhi';
  const userXp = student?.xp ?? 1250;

  const rankings = [
    { rank: 1, name: 'Ananya Sharma', branch: 'B.Tech AI & DS', xp: 2450, streak: 18, badge: 'Diamond' },
    { rank: 2, name: 'Karthik Varma', branch: 'B.Tech CSE', xp: 2180, streak: 14, badge: 'Diamond' },
    { rank: 3, name: 'Meghana Reddy', branch: 'B.Tech AI & DS', xp: 1890, streak: 11, badge: 'Gold' },
    { rank: 4, name: displayName, branch: student?.branch || 'B.Tech AI & DS', xp: userXp, streak: student?.streak_days ?? 5, badge: 'Gold', isYou: true },
    { rank: 5, name: 'Rohan Nair', branch: 'B.Tech IT', xp: 1120, streak: 6, badge: 'Silver' },
  ];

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
        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded bg-[#0C0A3E] text-[#F5C63C] text-xs font-extrabold">
            Your Rank: #4
          </span>
        </div>
      </div>

      <div className="bg-white border border-[#E4E4EE] rounded-lg p-5 shadow-xs">
        <div className="overflow-x-auto border border-[#E4E4EE] rounded-md">
          <table className="w-full text-left text-xs text-[#0C0A3E]">
            <thead>
              <tr className="bg-[#F7F7FA] border-b border-[#E4E4EE] text-[#0C0A3E]/70 font-semibold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Rank</th>
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-4">Branch</th>
                <th className="py-3 px-4">Streak</th>
                <th className="py-3 px-4">Tier</th>
                <th className="py-3 px-4 text-right">Total XP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E4EE]">
              {rankings.map((r) => (
                <tr
                  key={r.rank}
                  className={r.isYou ? 'bg-[#F5C63C]/20 font-semibold' : 'hover:bg-[#F7F7FA]/80'}
                >
                  <td className="py-3.5 px-4 font-extrabold">#{r.rank}</td>
                  <td className="py-3.5 px-4 font-bold">
                    {r.name}{' '}
                    {r.isYou && (
                      <span className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded bg-[#0C0A3E] text-[#F5C63C]">
                        YOU
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-[#0C0A3E]/70">{r.branch}</td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1 font-semibold">
                      <Flame className="w-3.5 h-3.5 text-[#D4A61E] fill-[#F5C63C]" />
                      {r.streak}d
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded bg-[#0C0A3E] text-[#F5C63C] text-[11px] font-bold">
                      {r.badge}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right font-extrabold">
                    <span className="inline-flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 text-[#D4A61E]" />
                      {r.xp.toLocaleString()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
