'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { TopNavbar } from '@/components/layout/TopNavbar';
import { MinimalFooter } from '@/components/layout/MinimalFooter';
import { SiteFooter } from '@/components/layout/SiteFooter';

const SUB_TABS = [
  { id: 'dashboard', label: 'Dashboard', href: '/app/dashboard' },
  { id: 'skills', label: 'Overview', href: '/app/skills' },
  { id: 'career', label: 'Courses & Roadmaps', href: '/app/career' },
  { id: 'assessments', label: 'Assessments', href: '/app/assessments' },
  { id: 'coding', label: 'Coding Lab', href: '/app/coding' },
  { id: 'interview', label: 'Mock Interview', href: '/app/interview' },
  { id: 'academic', label: 'Reports', href: '/app/academic' },
  { id: 'leaderboard', label: 'Leaderboard', href: '/app/leaderboard' },
];

export default function AppShellLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { student } = useAuth();

  const isRoadmapView = pathname?.startsWith('/app/career');
  const activeTabId = SUB_TABS.find((t) => pathname?.startsWith(t.href))?.id ?? 'dashboard';
  const institutionName = student?.college || 'Vasireddy Venkatadri Institute of Technology, Nambur';
  const branchLabel = student?.branch
    ? `${student.branch}${student?.semester ? ` • Sem ${student.semester}` : ''}`
    : 'Integrated Career Program';

  if (isRoadmapView) {
    return (
      <div className="min-h-screen flex flex-col bg-[#0C0A3E] text-white selection:bg-[#F5C63C] selection:text-[#0C0A3E]">
        <TopNavbar variant="dark" />

        <div className="bg-[#070528] border-b border-white/10">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-6 overflow-x-auto">
            {SUB_TABS.map((tab) => {
              const isActive = activeTabId === tab.id;
              return (
                <Link
                  key={tab.id}
                  href={tab.href}
                  className={`py-3 text-xs font-semibold whitespace-nowrap border-b-2 transition ${
                    isActive
                      ? 'border-[#F5C63C] text-[#F5C63C]'
                      : 'border-transparent text-white/65 hover:text-white'
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </div>
        </div>

        <main className="flex-1">{children}</main>

        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7FA] text-[#0C0A3E] selection:bg-[#F5C63C] selection:text-[#0C0A3E]">
      <TopNavbar variant="light" />

      {/* Full-width Institution Banner Strip */}
      <div className="bg-[#0C0A3E] text-white border-b border-[#F5C63C]/20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-base sm:text-lg font-bold tracking-tight text-white">
              Student Dashboard - <span className="text-[#F5C63C]">{institutionName}</span>
            </h1>
            <p className="text-xs text-white/75 mt-0.5">
              SkillForge AI has collaborated with your college for an integrated career readiness program ({branchLabel})
            </p>
          </div>
          <Link
            href="/app/career"
            className="text-xs font-semibold text-[#F5C63C] underline underline-offset-4 hover:text-[#FFD24C] shrink-0"
          >
            View Your Career Roadmap
          </Link>
        </div>
      </div>

      {/* Horizontal Sub-Tab Bar */}
      <div className="bg-white border-b border-[#E4E4EE] sticky top-16 z-30">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-6 lg:gap-8 overflow-x-auto">
          {SUB_TABS.map((tab) => {
            const isActive = activeTabId === tab.id;
            return (
              <Link
                key={tab.id}
                href={tab.href}
                className={`py-3.5 text-[13px] font-semibold whitespace-nowrap border-b-2 transition ${
                  isActive
                    ? 'border-[#F5C63C] text-[#0C0A3E]'
                    : 'border-transparent text-[#0C0A3E]/60 hover:text-[#0C0A3E]'
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Main Content Workspace */}
      <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {children}
      </main>

      <MinimalFooter />
    </div>
  );
}
