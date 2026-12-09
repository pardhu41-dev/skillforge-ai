'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { SkillGapChart } from '@/components/dashboard/SkillGapChart';
import { CareerMatchesCard } from '@/components/dashboard/CareerMatchesCard';
import { StudySchedule } from '@/components/dashboard/StudySchedule';
import { AssessmentEvidenceTable } from '@/components/dashboard/AssessmentEvidenceTable';
import {
  mockSkillGaps,
  mockCareerMatches,
  mockStudySchedule,
  mockAssessmentEvidence,
} from '@/lib/mockData';
import { Award, ShieldCheck, Trophy, Flame, Target, ArrowRight } from 'lucide-react';

const COHORT_OPTIONS = [
  'VVITU - AI & DS - 2026',
  'VVITU - CSE - Batch A - 2026',
  'Machine Learning Engineer Track',
  'Data Analyst Career Cohort',
];

const LEARN_COURSES = [
  { sno: 1, course: 'Learn Python & Data Science Foundations', domain: 'Python / Pandas', progress: '78%', href: '/app/career?role=role-ml-engineer' },
  { sno: 2, course: 'SQL Window Functions & Relational Mastery', domain: 'SQL / Databases', progress: '64%', href: '/app/career?role=role-data-analyst' },
  { sno: 3, course: 'Next.js & Full Stack AI Engineering Lab', domain: 'React / FastAPI', progress: '55%', href: '/app/career?role=role-fullstack-dev' },
];

export default function DashboardPage() {
  const { student } = useAuth();
  const [selectedCohort, setSelectedCohort] = useState(COHORT_OPTIONS[0]);

  const targetRole = student?.target_role || 'Machine Learning Engineer';
  const skills = student?.skills ?? [];
  const masteredCount = skills.filter((s) => s.demonstrated_score >= 80).length || 2;
  const proficientCount = skills.filter((s) => s.demonstrated_score >= 65 && s.demonstrated_score < 80).length || 3;
  const developingCount = skills.filter((s) => s.demonstrated_score >= 45 && s.demonstrated_score < 65).length || 2;
  const gapCount = skills.filter((s) => s.demonstrated_score < 45).length || 1;

  return (
    <div className="space-y-7">
      {/* Filter Bar Row (Screenshots 2 & 3) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <label
            htmlFor="cohort-select"
            className="text-xs sm:text-sm font-bold text-[#0C0A3E]"
          >
            Select Cohort:
          </label>
          <select
            id="cohort-select"
            value={selectedCohort}
            onChange={(e) => setSelectedCohort(e.target.value)}
            className="appearance-none bg-white border border-[#E4E4EE] rounded-md px-3.5 py-2 text-xs font-medium text-[#0C0A3E] shadow-xs focus:outline-none focus:border-[#0C0A3E]"
          >
            {COHORT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/app/skills"
            className="px-4 py-2 rounded-md bg-[#F5C63C] hover:bg-[#FFD24C] text-[#0C0A3E] text-xs font-bold transition flex items-center gap-1.5 shadow-xs"
          >
            <span>Analyse Skill Gaps</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/app/interview"
            className="px-4 py-2 rounded-md bg-[#0C0A3E] hover:bg-[#191566] text-[#F5C63C] text-xs font-bold transition"
          >
            Mock Interview
          </Link>
        </div>
      </div>

      {/* Top Summary Strip + Badge Distribution Card (Screenshot 2 structure) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Learn Table + Key Stats (Screenshot 3 'Learn' card) */}
        <div className="lg:col-span-7 bg-white border border-[#E4E4EE] rounded-lg p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#0C0A3E]">Learn</h2>
              <p className="text-xs text-[#0C0A3E]/60">
                Active pathways aligned to <strong className="text-[#0C0A3E]">{targetRole}</strong>
              </p>
            </div>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded bg-[#F5C63C]/25 text-[#0C0A3E]">
              CGPA {student?.cgpa ?? '8.8'} • {student?.streak_days ?? 5}d Streak
            </span>
          </div>

          <div className="overflow-x-auto border border-[#E4E4EE] rounded-md">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#F7F7FA] border-b border-[#E4E4EE] text-[#0C0A3E]/70 font-semibold">
                  <th className="py-3 px-4 w-16">S.No</th>
                  <th className="py-3 px-4">Course</th>
                  <th className="py-3 px-4">Progress</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E4EE]">
                {LEARN_COURSES.map((row) => (
                  <tr key={row.sno} className="hover:bg-[#F7F7FA]/70 transition">
                    <td className="py-3.5 px-4 font-medium text-[#0C0A3E]/80">{row.sno}</td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-[#0C0A3E]">{row.course}</p>
                      <p className="text-[11px] text-[#0C0A3E]/55">{row.domain}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2 py-0.5 rounded bg-[#0C0A3E] text-[#F5C63C] font-bold text-[11px]">
                        {row.progress}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Link
                        href={row.href}
                        className="font-semibold text-[#0C0A3E] underline decoration-[#F5C63C] decoration-2 underline-offset-4 hover:text-[#D4A61E]"
                      >
                        View Path
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Badge Distribution Card (Exact Screenshot 2 4-badge + legend structure) */}
        <div className="lg:col-span-5 bg-white border border-[#E4E4EE] rounded-lg p-5 shadow-xs flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#0C0A3E]">
              Skill Badge Distribution
            </h2>
            <span className="text-[11px] font-semibold text-[#0C0A3E]/60">
              {skills.length || 8} Tracked
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Diamond', count: masteredCount, icon: Trophy, sub: '80%+' },
              { label: 'Gold', count: proficientCount, icon: Award, sub: '65%+' },
              { label: 'Silver', count: developingCount, icon: ShieldCheck, sub: '45%+' },
              { label: 'Bronze', count: gapCount, icon: Flame, sub: '<45%' },
            ].map((tier, idx) => {
              const Icon = tier.icon;
              return (
                <div
                  key={tier.label}
                  className="border border-[#E4E4EE] rounded-lg p-3 text-center flex flex-col items-center justify-between gap-2 bg-[#F7F7FA]/50"
                >
                  <span className="text-[11px] font-medium text-[#0C0A3E]/70">
                    {tier.label}
                  </span>
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      idx === 0 || idx === 1
                        ? 'bg-[#F5C63C] text-[#0C0A3E]'
                        : 'bg-[#0C0A3E] text-[#F5C63C]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-lg font-extrabold text-[#0C0A3E] leading-none">
                      {tier.count}
                    </p>
                    <p className="text-[10px] text-[#0C0A3E]/60 mt-1">Skills ({tier.sub})</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#E4E4EE] grid grid-cols-2 gap-2 text-[11px] text-[#0C0A3E]/70">
            <div><strong className="text-[#0C0A3E]">Diamond:</strong> 80%+ verified mastery</div>
            <div><strong className="text-[#0C0A3E]">Gold:</strong> 65–79% benchmark ready</div>
            <div><strong className="text-[#0C0A3E]">Silver:</strong> 45–64% developing skill</div>
            <div><strong className="text-[#0C0A3E]">Bronze:</strong> Priority gap to close</div>
          </div>
        </div>
      </div>

      {/* Ongoing/Upcoming Assessments Strip (Screenshot 3 structure) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#0C0A3E]">
            Ongoing/Upcoming Assessments
          </h2>
          <Link
            href="/app/assessments"
            className="text-xs font-bold text-[#0C0A3E] underline decoration-[#F5C63C] decoration-2 underline-offset-4"
          >
            Launch Adaptive Quiz →
          </Link>
        </div>
        <div className="bg-white border border-[#E4E4EE] rounded-lg px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-md bg-[#F5C63C]/25 text-[#0C0A3E] flex items-center justify-center">
              <Target className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#0C0A3E]">
                Adaptive Skill Diagnostic: {targetRole} Benchmark
              </p>
              <p className="text-[11px] text-[#0C0A3E]/60">
                10-minute timed diagnostic • Updates verified skill matrix &amp; XP
              </p>
            </div>
          </div>
          <Link
            href="/app/assessments"
            className="px-4 py-1.5 rounded-md bg-[#F5C63C] hover:bg-[#FFD24C] text-[#0C0A3E] text-xs font-bold transition self-start sm:self-auto"
          >
            Start Assessment
          </Link>
        </div>
      </div>

      {/* Middle Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SkillGapChart data={mockSkillGaps} targetRole={targetRole} />
        <CareerMatchesCard matches={mockCareerMatches} />
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StudySchedule initialItems={mockStudySchedule} />
        <AssessmentEvidenceTable evidenceList={mockAssessmentEvidence} />
      </div>
    </div>
  );
}
