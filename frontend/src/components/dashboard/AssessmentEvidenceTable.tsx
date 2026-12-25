'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, ExternalLink, CheckCircle2, AlertTriangle, AlertCircle } from 'lucide-react';
import { AssessmentEvidence } from '@/lib/mockData';

interface AssessmentEvidenceTableProps {
  evidenceList: AssessmentEvidence[];
}

export const AssessmentEvidenceTable: React.FC<AssessmentEvidenceTableProps> = ({ evidenceList }) => {
  const getConfidenceBadge = (confidence: AssessmentEvidence['confidence']) => {
    switch (confidence) {
      case 'High':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-[#0C0A3E] text-[#F5C63C]">
            <CheckCircle2 className="w-3 h-3" />
            High
          </span>
        );
      case 'Medium':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-[#F5C63C]/25 text-[#0C0A3E]">
            <AlertTriangle className="w-3 h-3" />
            Medium
          </span>
        );
      case 'Low':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-[#F7F7FA] border border-[#0C0A3E]/25 text-[#0C0A3E]">
            <AlertCircle className="w-3 h-3" />
            Needs Audit
          </span>
        );
    }
  };

  return (
    <div className="bg-white border border-[#E4E4EE] rounded-lg p-5 shadow-xs flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#E4E4EE]">
        <div>
          <h2 className="text-base font-bold text-[#0C0A3E] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#0C0A3E]" />
            Recent Assessment Evidence
          </h2>
          <p className="text-xs text-[#0C0A3E]/60 mt-0.5">
            Verified skill assertions backed by practical evaluations
          </p>
        </div>
        <span className="text-xs font-semibold text-[#0C0A3E]/60">
          {evidenceList.length} {evidenceList.length === 1 ? 'Verification' : 'Verifications'}
        </span>
      </div>

      {/* Table or Empty State */}
      {evidenceList.length === 0 ? (
        <div className="py-12 px-4 flex-1 flex flex-col items-center justify-center text-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#F5C63C]/20 text-[#0C0A3E] flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-[#0C0A3E]">
              No assessments completed yet
            </h3>
            <p className="text-xs text-[#0C0A3E]/60 max-w-xs">
              Complete an adaptive quiz or coding assessment to build verified skill evidence.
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
        <div className="py-2 flex-1 overflow-x-auto">
          <table className="w-full text-left text-xs text-[#0C0A3E]">
            <thead>
              <tr className="border-b border-[#E4E4EE] text-[#0C0A3E]/60 font-semibold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-2">Topic &amp; Assessment</th>
                <th className="py-3 px-2">Score</th>
                <th className="py-3 px-2">Confidence</th>
                <th className="py-3 px-2">Timestamp</th>
                <th className="py-3 px-2 text-right">Audit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E4EE]">
              {evidenceList.map((item) => (
                <tr key={item.id} className="hover:bg-[#F7F7FA] transition">
                  <td className="py-3 px-2">
                    <p className="font-semibold text-[#0C0A3E]">{item.topic}</p>
                    <p className="text-[10px] text-[#0C0A3E]/55">{item.category} • {item.evidenceType}</p>
                  </td>
                  <td className="py-3 px-2 font-extrabold text-sm text-[#0C0A3E]">
                    {item.score}%
                  </td>
                  <td className="py-3 px-2">
                    {getConfidenceBadge(item.confidence)}
                  </td>
                  <td className="py-3 px-2 text-[#0C0A3E]/60 text-[11px]">
                    {item.timestamp}
                  </td>
                  <td className="py-3 px-2 text-right">
                    <Link href="/app/assessments" className="text-[#0C0A3E]/60 hover:text-[#0C0A3E] p-1 inline-block transition">
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Footer */}
      <div className="pt-3 border-t border-[#E4E4EE] flex items-center justify-between text-xs text-[#0C0A3E]/60">
        <span>Evidence cryptographically hashed &amp; stored</span>
        <Link href="/app/assessments" className="text-[#0C0A3E] font-bold underline decoration-[#F5C63C] decoration-2 underline-offset-4">
          Take Skill Assessment →
        </Link>
      </div>
    </div>
  );
};
