'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { SkillGapChart } from '@/components/dashboard/SkillGapChart';
import { CareerMatchesCard } from '@/components/dashboard/CareerMatchesCard';
import { StudySchedule } from '@/components/dashboard/StudySchedule';
import { AssessmentEvidenceTable } from '@/components/dashboard/AssessmentEvidenceTable';
import { Award, ShieldCheck, Trophy, Flame, Target, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';

export default function DashboardPage() {
  const { student } = useAuth();

  const displayName = student?.name || student?.full_name || 'Student';
  const college = student?.college || '—';
  const branch = student?.branch || '—';
  const semester = student?.semester ? String(student.semester) : '—';
  const cgpa = student?.cgpa !== undefined && student?.cgpa !== null ? String(student.cgpa) : '—';
  const targetRole = student?.target_role || 'Not selected';
  const xp = student?.xp ?? 0;
  const streakDays = student?.streak_days ?? 0;
  const assessments = student?.assessments ?? [];
  const assessmentsCompleted = student?.assessments_completed ?? assessments.length;

  const skills = student?.skills ?? [];
  const verifiedSkills = skills.filter(
    (s) => s.demonstrated_score !== null && s.demonstrated_score !== undefined
  );
  const masteredCount = verifiedSkills.filter((s) => (s.demonstrated_score ?? 0) >= 80).length;
  const proficientCount = verifiedSkills.filter(
    (s) => (s.demonstrated_score ?? 0) >= 65 && (s.demonstrated_score ?? 0) < 80
  ).length;
  const developingCount = verifiedSkills.filter(
    (s) => (s.demonstrated_score ?? 0) >= 45 && (s.demonstrated_score ?? 0) < 65
  ).length;
  const gapCount = verifiedSkills.filter((s) => (s.demonstrated_score ?? 0) < 45).length;

  return (
    <div className="space-y-7">
      {/* Real Registration Summary & Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-extrabold text-[#0C0A3E]">
            Welcome, {displayName}
          </h2>
          <p className="text-xs text-[#0C0A3E]/65 mt-0.5">
            {college} • {branch} • Semester {semester} • Target: <strong className="text-[#0C0A3E]">{targetRole}</strong>
          </p>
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

      {/* Zero-State Key Stats Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E4E4EE] rounded-lg p-4 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#F5C63C]/25 text-[#0C0A3E] flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-[#0C0A3E]/60">Total XP</p>
            <p className="text-lg font-extrabold text-[#0C0A3E]">{xp.toLocaleString()} XP</p>
          </div>
        </div>
        <div className="bg-white border border-[#E4E4EE] rounded-lg p-4 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#F5C63C]/25 text-[#0C0A3E] flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-[#0C0A3E]/60">Learning Streak</p>
            <p className="text-lg font-extrabold text-[#0C0A3E]">{streakDays} Day Streak</p>
          </div>
        </div>
        <div className="bg-white border border-[#E4E4EE] rounded-lg p-4 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#0C0A3E] text-[#F5C63C] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-[#0C0A3E]/60">Assessments Completed</p>
            <p className="text-lg font-extrabold text-[#0C0A3E]">{assessmentsCompleted}</p>
          </div>
        </div>
        <div className="bg-white border border-[#E4E4EE] rounded-lg p-4 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#0C0A3E] text-[#F5C63C] flex items-center justify-center shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-[#0C0A3E]/60">Academic CGPA</p>
            <p className="text-lg font-extrabold text-[#0C0A3E]">{cgpa}</p>
          </div>
        </div>
      </div>

      {/* Top Summary Strip + Badge Distribution Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Registered Skills Overview */}
        <div className="lg:col-span-7 bg-white border border-[#E4E4EE] rounded-lg p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#0C0A3E]">Declared Skills</h2>
              <p className="text-xs text-[#0C0A3E]/60">
                Skills selected during onboarding for <strong className="text-[#0C0A3E]">{targetRole}</strong>
              </p>
            </div>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded bg-[#F5C63C]/25 text-[#0C0A3E]">
              {verifiedSkills.length} / {skills.length} Verified
            </span>
          </div>

          {skills.length === 0 ? (
            <div className="border border-dashed border-[#E4E4EE] rounded-md p-6 text-center text-xs text-[#0C0A3E]/60">
              No skills added yet. Visit the{' '}
              <Link href="/app/skills" className="font-bold text-[#0C0A3E] underline decoration-[#F5C63C] decoration-2">
                Skills &amp; Gaps
              </Link>{' '}
              tab to track your skills.
            </div>
          ) : (
            <div className="overflow-x-auto border border-[#E4E4EE] rounded-md">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-[#F7F7FA] border-b border-[#E4E4EE] text-[#0C0A3E]/70 font-semibold">
                    <th className="py-3 px-4 w-16">S.No</th>
                    <th className="py-3 px-4">Skill</th>
                    <th className="py-3 px-4">Self-Declared</th>
                    <th className="py-3 px-4 text-right">Verification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E4EE]">
                  {skills.map((skill, idx) => (
                    <tr key={`${skill.name}-${idx}`} className="hover:bg-[#F7F7FA]/70 transition">
                      <td className="py-3 px-4 font-medium text-[#0C0A3E]/80">{idx + 1}</td>
                      <td className="py-3 px-4">
                        <p className="font-semibold text-[#0C0A3E]">{skill.name}</p>
                        <p className="text-[11px] text-[#0C0A3E]/55">{skill.category}</p>
                      </td>
                      <td className="py-3 px-4 font-bold text-[#0C0A3E]">
                        {skill.self_declared}%
                      </td>
                      <td className="py-3 px-4 text-right">
                        {skill.demonstrated_score !== null && skill.demonstrated_score !== undefined ? (
                          <span className="inline-block px-2 py-0.5 rounded bg-[#0C0A3E] text-[#F5C63C] font-bold text-[11px]">
                            {skill.demonstrated_score}% Verified
                          </span>
                        ) : (
                          <span className="inline-block px-2 py-0.5 rounded bg-[#F7F7FA] border border-[#E4E4EE] text-[#0C0A3E]/70 font-semibold text-[11px]">
                            Not Verified Yet
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Right: Badge Distribution Card (verified skills only) */}
        <div className="lg:col-span-5 bg-white border border-[#E4E4EE] rounded-lg p-5 shadow-xs flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#0C0A3E]">
              Skill Badge Distribution
            </h2>
            <span className="text-[11px] font-semibold text-[#0C0A3E]/60">
              {verifiedSkills.length} Verified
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

      {/* Ongoing/Upcoming Assessments Strip */}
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
                10-minute timed diagnostic • Earn verified skill evidence &amp; XP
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
        <SkillGapChart data={[]} targetRole={targetRole} />
        <CareerMatchesCard matches={[]} />
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StudySchedule initialItems={[]} />
        <AssessmentEvidenceTable evidenceList={assessments} />
      </div>
    </div>
  );
}
