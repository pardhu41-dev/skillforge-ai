'use client';

import React from 'react';
import Link from 'next/link';
import { Briefcase, CheckCircle, AlertCircle, ChevronRight } from 'lucide-react';
import { CareerMatch } from '@/lib/mockData';

interface CareerMatchesCardProps {
  matches: CareerMatch[];
}

export const CareerMatchesCard: React.FC<CareerMatchesCardProps> = ({ matches }) => {
  return (
    <div className="bg-white border border-[#E4E4EE] rounded-lg p-5 shadow-xs flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#E4E4EE]">
        <div>
          <h2 className="text-base font-bold text-[#0C0A3E] flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-[#0C0A3E]" />
            Active Career Matches
          </h2>
          <p className="text-xs text-[#0C0A3E]/60 mt-0.5">
            Role alignment powered by real-time skill evidence
          </p>
        </div>
        <span className="text-[11px] font-bold px-2.5 py-1 bg-[#F5C63C]/25 text-[#0C0A3E] rounded">
          {matches.length} {matches.length === 1 ? 'Role' : 'Roles'} Analyzed
        </span>
      </div>

      {/* Career Match Cards List or Empty State */}
      {matches.length === 0 ? (
        <div className="py-12 px-4 flex-1 flex flex-col items-center justify-center text-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#F5C63C]/20 text-[#0C0A3E] flex items-center justify-center">
            <Briefcase className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-[#0C0A3E]">
              Readiness scores not calculated yet
            </h3>
            <p className="text-xs text-[#0C0A3E]/60 max-w-xs">
              Complete your first skill assessment to generate verified role match percentages.
            </p>
          </div>
          <Link
            href="/app/assessments"
            className="mt-1 px-4 py-2 rounded-md bg-[#F5C63C] hover:bg-[#FFD24C] text-[#0C0A3E] text-xs font-bold transition"
          >
            Start Your First Assessment
          </Link>
        </div>
      ) : (
        <div className="py-4 space-y-3 flex-1 overflow-y-auto max-h-[340px] pr-1">
          {matches.map((item) => (
          <div
            key={item.id}
            className="p-4 rounded-lg bg-[#F7F7FA]/70 border border-[#E4E4EE] hover:border-[#0C0A3E]/30 transition group"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-[#0C0A3E] flex flex-wrap items-center gap-2">
                  {item.title}
                  <span className="text-xs font-medium text-[#0C0A3E]/55">
                    ({item.salaryRange})
                  </span>
                </h3>
                <p className="text-xs text-[#0C0A3E]/60 mt-0.5">
                  {item.company} • {item.openings} Openings
                </p>
              </div>

              <div className="shrink-0">
                <span className="inline-flex items-center px-2.5 py-1 bg-[#0C0A3E] text-[#F5C63C] rounded text-xs font-extrabold">
                  {item.matchScore}% Match
                </span>
              </div>
            </div>

            {/* Top Gaps Pills */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-[#0C0A3E]/70 text-[11px] font-semibold flex items-center gap-1">
                <AlertCircle className="w-3 h-3 text-[#D4A61E]" />
                Key Gaps:
              </span>
              {item.topGaps.map((gap, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded bg-[#F5C63C]/25 text-[#0C0A3E] text-[11px] font-semibold"
                >
                  {gap}
                </span>
              ))}
            </div>

            {/* Action Row */}
            <div className="mt-3.5 pt-3 border-t border-[#E4E4EE] flex items-center justify-between">
              <div className="flex items-center gap-1 text-[11px] text-[#0C0A3E]/70">
                <CheckCircle className="w-3 h-3 text-[#0C0A3E]" />
                <span>Strengths: {item.keyStrengths.slice(0, 2).join(', ')}</span>
              </div>

              <Link
                href={
                  item.title.toLowerCase().includes('analyst')
                    ? '/app/career?role=role-data-analyst'
                    : item.title.toLowerCase().includes('ai') || item.title.toLowerCase().includes('ml')
                    ? '/app/career?role=role-ml-engineer'
                    : '/app/career?role=role-fullstack-dev'
                }
                className="flex items-center gap-1 text-xs font-bold text-[#0C0A3E] hover:text-[#D4A61E] transition group/btn"
              >
                <span>Start Roadmap</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        ))}
        </div>
      )}

      {/* Footer */}
      <div className="pt-3 border-t border-[#E4E4EE] flex items-center justify-between text-xs text-[#0C0A3E]/60">
        <span>Updated daily based on learning telemetry</span>
        <Link href="/app/career" className="text-[#0C0A3E] font-bold underline decoration-[#F5C63C] decoration-2 underline-offset-4">
          Explore All Roadmaps →
        </Link>
      </div>
    </div>
  );
};
