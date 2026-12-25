'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import {
  Search,
  CheckCircle2,
  Flame,
  ShieldCheck,
  Zap,
  TrendingDown,
  TrendingUp,
  X,
  Play,
  Trophy,
  Award,
} from 'lucide-react';

interface DisplayedSkill {
  id: string;
  name: string;
  category: string;
  selfDeclared: number;
  demonstrated: number | null;
  status: string;
  evidenceSource: string;
  evidenceCount: number;
  lastAssessed: string;
}

export const SkillMatrixTable: React.FC = () => {
  const router = useRouter();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [assessmentModalSkill, setAssessmentModalSkill] = useState<DisplayedSkill | null>(null);

  const displaySkills: DisplayedSkill[] = (user?.skills ?? []).map((s, idx) => {
    const isVerified = s.demonstrated_score !== null && s.demonstrated_score !== undefined;
    return {
      id: `user-skill-${idx}`,
      name: s.name,
      category: s.category || 'Technical',
      selfDeclared: s.self_declared,
      demonstrated: isVerified ? (s.demonstrated_score as number) : null,
      status: isVerified ? s.status || 'Verified' : 'Not Verified Yet',
      evidenceSource: isVerified ? 'Verified Assessment' : 'Self-Declared Registration',
      evidenceCount: isVerified ? 1 : 0,
      lastAssessed: isVerified ? 'Verified' : 'Not assessed yet',
    };
  });

  const verifiedSkills = displaySkills.filter((s) => s.demonstrated !== null);

  const categories = [
    'All',
    'Languages',
    'Database',
    'Mathematics',
    'AI & ML',
    'Analytics',
    'Web Engineering',
  ];

  const filteredSkills = displaySkills.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All' ||
      item.category.toLowerCase().includes(selectedCategory.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  const ratingBuckets = [
    { tier: '0-40%', count: verifiedSkills.filter((s) => (s.demonstrated ?? 0) < 40).length, color: '#CBD5E1' },
    { tier: '40-59%', count: verifiedSkills.filter((s) => (s.demonstrated ?? 0) >= 40 && (s.demonstrated ?? 0) < 60).length, color: '#0C0A3E' },
    { tier: '60-79%', count: verifiedSkills.filter((s) => (s.demonstrated ?? 0) >= 60 && (s.demonstrated ?? 0) < 80).length, color: '#4B4888' },
    { tier: '80-100%', count: verifiedSkills.filter((s) => (s.demonstrated ?? 0) >= 80).length, color: '#F5C63C' },
  ];

  const diamondCount = verifiedSkills.filter((s) => (s.demonstrated ?? 0) >= 80).length;
  const goldCount = verifiedSkills.filter((s) => (s.demonstrated ?? 0) >= 65 && (s.demonstrated ?? 0) < 80).length;
  const silverCount = verifiedSkills.filter((s) => (s.demonstrated ?? 0) >= 45 && (s.demonstrated ?? 0) < 65).length;
  const bronzeCount = verifiedSkills.filter((s) => (s.demonstrated ?? 0) < 45).length;

  const getStatusBadge = (status: string) => {
    if (status === 'Strong' || status === 'Verified') {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-[#0C0A3E] text-[#F5C63C]">
          <CheckCircle2 className="w-3 h-3" />
          Verified
        </span>
      );
    }
    if (status === 'Developing') {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-[#F5C63C]/25 text-[#0C0A3E]">
          <TrendingUp className="w-3 h-3" />
          Developing
        </span>
      );
    }
    if (status === 'Needs Practice' || status === 'Priority Gap') {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-[#F7F7FA] border border-[#0C0A3E]/30 text-[#0C0A3E]">
          <Flame className="w-3 h-3 text-[#D4A61E]" />
          Priority Gap
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-[#F7F7FA] border border-[#E4E4EE] text-[#0C0A3E]/75">
        <ShieldCheck className="w-3 h-3" />
        Not Verified Yet
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Top 2-Column Overview Grid (Screenshot 2 structure) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Card 1: Rating / Proficiency Distribution */}
        <div className="bg-white border border-[#E4E4EE] rounded-lg p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-[#0C0A3E]">
            Proficiency Distribution
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-8 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ratingBuckets} margin={{ top: 10, right: 10, left: -24, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E4E4EE" vertical={false} />
                  <XAxis dataKey="tier" tick={{ fill: '#0C0A3E', fontSize: 11, fontWeight: 600 }} />
                  <YAxis allowDecimals={false} tick={{ fill: '#0C0A3E', fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0C0A3E',
                      borderColor: '#F5C63C',
                      borderRadius: '8px',
                      color: '#FFFFFF',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="count" name="Skills" radius={[4, 4, 0, 0]}>
                    {ratingBuckets.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="sm:col-span-4 space-y-2 text-xs">
              {ratingBuckets.map((b) => (
                <div key={b.tier} className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-xs inline-block shrink-0"
                      style={{ backgroundColor: b.color }}
                    />
                    <span className="text-[#0C0A3E]/80 font-medium">{b.tier}</span>
                  </div>
                  <span className="font-bold text-[#0C0A3E]">{b.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Card 2: Badge Distribution (Screenshot 2 structure) */}
        <div className="bg-white border border-[#E4E4EE] rounded-lg p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-[#0C0A3E]">
            Skill Tier Badge Distribution
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { name: 'Diamond', count: diamondCount, icon: Trophy, desc: '80%+ Verified' },
              { name: 'Gold', count: goldCount, icon: Award, desc: '65–79% Score' },
              { name: 'Silver', count: silverCount, icon: ShieldCheck, desc: '45–64% Score' },
              { name: 'Bronze', count: bronzeCount, icon: Flame, desc: '<45% Gap' },
            ].map((b, idx) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.name}
                  className="border border-[#E4E4EE] rounded-lg p-3 text-center flex flex-col items-center gap-2 bg-[#F7F7FA]/60"
                >
                  <span className="text-[11px] font-medium text-[#0C0A3E]/70">{b.name}</span>
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      idx < 2 ? 'bg-[#F5C63C] text-[#0C0A3E]' : 'bg-[#0C0A3E] text-[#F5C63C]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-lg font-extrabold text-[#0C0A3E] leading-none">{b.count}</p>
                    <p className="text-[10px] text-[#0C0A3E]/60 mt-1">{b.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Skill Matrix Table */}
      <div className="bg-white border border-[#E4E4EE] rounded-lg p-5 shadow-xs space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E4E4EE]">
          <div>
            <h2 className="text-base font-bold text-[#0C0A3E] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#0C0A3E]" />
              Registered Skill Matrix ({displaySkills.length} Skills)
            </h2>
            <p className="text-xs text-[#0C0A3E]/60 mt-0.5">
              Comparing self-declared proficiency against empirical evidence-backed scores
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#0C0A3E]/50 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skill..."
                className="bg-[#F7F7FA] border border-[#E4E4EE] rounded-md pl-9 pr-3 py-1.5 text-xs text-[#0C0A3E] placeholder:text-[#0C0A3E]/45 focus:outline-none focus:border-[#0C0A3E]"
              />
            </div>

            <div className="flex items-center bg-[#F7F7FA] p-1 rounded-md border border-[#E4E4EE] overflow-x-auto">
              {categories.slice(0, 5).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded text-xs font-bold whitespace-nowrap transition ${
                    selectedCategory === cat
                      ? 'bg-[#0C0A3E] text-[#F5C63C]'
                      : 'text-[#0C0A3E]/65 hover:text-[#0C0A3E]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto border border-[#E4E4EE] rounded-md">
          <table className="w-full text-left text-xs text-[#0C0A3E]">
            <thead>
              <tr className="bg-[#F7F7FA] border-b border-[#E4E4EE] text-[#0C0A3E]/70 font-semibold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Skill Name</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">Self-Declared</th>
                <th className="py-3 px-3">Demonstrated Score</th>
                <th className="py-3 px-3">Gap Delta</th>
                <th className="py-3 px-3">Evidence Source</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E4EE]">
              {filteredSkills.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 px-4 text-center text-xs text-[#0C0A3E]/60">
                    No skills match your current filter. Complete onboarding or adjust your search to view your skills.
                  </td>
                </tr>
              ) : (
                filteredSkills.map((item) => {
                  const isVerified = item.demonstrated !== null;
                  const delta = isVerified ? (item.demonstrated as number) - item.selfDeclared : null;
                  return (
                    <tr key={item.id} className="hover:bg-[#F7F7FA]/80 transition">
                      <td className="py-3.5 px-4 font-semibold">
                        <div className="text-sm font-bold text-[#0C0A3E]">{item.name}</div>
                        <div className="mt-1">{getStatusBadge(item.status)}</div>
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#F7F7FA] text-[#0C0A3E] border border-[#E4E4EE]">
                          {item.category}
                        </span>
                      </td>
                      <td className="py-3.5 px-3">
                        <div className="flex items-center gap-2">
                          <span className="font-bold">{item.selfDeclared}%</span>
                          <div className="w-16 bg-[#F7F7FA] h-1.5 rounded-full border border-[#E4E4EE] overflow-hidden">
                            <div
                              className="bg-[#0C0A3E]/50 h-full rounded-full"
                              style={{ width: `${item.selfDeclared}%` }}
                            />
                          </div>
                        </div>
                        <span className="text-[10px] text-[#0C0A3E]/55">Self-Declared</span>
                      </td>
                      <td className="py-3.5 px-3">
                        {isVerified ? (
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-sm">{item.demonstrated}%</span>
                            <div className="w-20 bg-[#F7F7FA] h-2 rounded-full border border-[#E4E4EE] overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  (item.demonstrated as number) >= 75 ? 'bg-[#0C0A3E]' : 'bg-[#F5C63C]'
                                }`}
                                style={{ width: `${item.demonstrated}%` }}
                              />
                            </div>
                          </div>
                        ) : (
                          <span className="text-[11px] font-semibold text-[#0C0A3E]/55">
                            Not Verified Yet
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-3">
                        {delta !== null ? (
                          <div
                            className={`inline-flex items-center gap-1 font-bold text-xs px-2 py-0.5 rounded ${
                              delta >= 0
                                ? 'bg-[#0C0A3E] text-[#F5C63C]'
                                : 'bg-[#F5C63C]/25 text-[#0C0A3E]'
                            }`}
                          >
                            {delta >= 0 ? (
                              <TrendingUp className="w-3 h-3" />
                            ) : (
                              <TrendingDown className="w-3 h-3" />
                            )}
                            <span>{delta >= 0 ? `+${delta}%` : `${delta}%`}</span>
                          </div>
                        ) : (
                          <span className="text-[11px] text-[#0C0A3E]/45">—</span>
                        )}
                      </td>
                      <td className="py-3.5 px-3">
                        <p className="font-semibold text-[#0C0A3E]">{item.evidenceSource}</p>
                        <p className="text-[10px] text-[#0C0A3E]/55">
                          {item.evidenceCount} items • {item.lastAssessed}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => setAssessmentModalSkill(item)}
                          className="px-3 py-1.5 rounded-md bg-[#F5C63C] hover:bg-[#FFD24C] text-[#0C0A3E] font-bold text-xs transition inline-flex items-center gap-1.5"
                        >
                          <Zap className="w-3.5 h-3.5 fill-current" />
                          <span>Verify Skill</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Verification Assessment Modal */}
      {assessmentModalSkill && (
        <div className="fixed inset-0 z-50 bg-[#0C0A3E]/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-[#E4E4EE] rounded-xl max-w-lg w-full p-6 shadow-2xl relative space-y-5 text-[#0C0A3E]">
            <button
              type="button"
              onClick={() => setAssessmentModalSkill(null)}
              className="absolute right-4 top-4 text-[#0C0A3E]/55 hover:text-[#0C0A3E]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-lg bg-[#0C0A3E] flex items-center justify-center text-[#F5C63C]">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#0C0A3E]">
                  Skill Verification Lab: {assessmentModalSkill.name}
                </h3>
                <p className="text-xs text-[#0C0A3E]/60">
                  Category: {assessmentModalSkill.category} • Target Score: 85%
                </p>
              </div>
            </div>

            <div className="bg-[#F7F7FA] p-4 rounded-lg border border-[#E4E4EE] space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#0C0A3E]/65">Current Score:</span>
                <span className="font-bold text-[#0C0A3E]">
                  {assessmentModalSkill.demonstrated !== null
                    ? `${assessmentModalSkill.demonstrated}%`
                    : 'Not Verified Yet'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#0C0A3E]/65">Format:</span>
                <span className="font-bold text-[#0C0A3E]">Adaptive Interactive Quiz &amp; Sandbox Lab</span>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setAssessmentModalSkill(null)}
                className="px-4 py-2 rounded-md bg-[#F7F7FA] border border-[#E4E4EE] text-[#0C0A3E] font-semibold text-xs hover:bg-[#E4E4EE]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  const skillName = assessmentModalSkill.name;
                  setAssessmentModalSkill(null);
                  router.push(`/app/assessments?skill=${encodeURIComponent(skillName)}`);
                }}
                className="px-5 py-2 rounded-md bg-[#F5C63C] hover:bg-[#FFD24C] text-[#0C0A3E] font-bold text-xs flex items-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Start Assessment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
