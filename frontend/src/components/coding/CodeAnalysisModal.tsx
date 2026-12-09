'use client';

import React from 'react';
import { ComplexityAnalysis } from '@/lib/codingData';
import {
  X,
  Cpu,
  HardDrive,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Lightbulb
} from 'lucide-react';

interface CodeAnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  analysis: ComplexityAnalysis;
}

export const CodeAnalysisModal: React.FC<CodeAnalysisModalProps> = ({
  isOpen,
  onClose,
  analysis
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#0C0A3E]/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0C0A3E] text-white border border-[#F5C63C]/30 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative space-y-6">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 p-1.5 rounded-lg bg-[#131052] text-white/70 hover:text-[#F5C63C] transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#F5C63C] flex items-center justify-center text-[#0C0A3E]">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-white">
              Integrity &amp; Complexity Inspector
            </h2>
            <p className="text-xs text-white/65">
              Automated static AST analysis &amp; execution profiling
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-[#070528] border border-white/10 space-y-1 text-center">
            <div className="flex items-center justify-center gap-1.5 text-xs text-white/65 font-semibold uppercase">
              <Cpu className="w-4 h-4 text-[#F5C63C]" />
              <span>Time Complexity</span>
            </div>
            <h3 className="text-2xl font-extrabold text-[#F5C63C] font-mono">
              {analysis.timeComplexity}
            </h3>
            <p className="text-[10px] text-white/50">Optimal for N = 10^5</p>
          </div>

          <div className="p-4 rounded-xl bg-[#070528] border border-white/10 space-y-1 text-center">
            <div className="flex items-center justify-center gap-1.5 text-xs text-white/65 font-semibold uppercase">
              <HardDrive className="w-4 h-4 text-[#F5C63C]" />
              <span>Space Complexity</span>
            </div>
            <h3 className="text-2xl font-extrabold text-white font-mono">
              {analysis.spaceComplexity}
            </h3>
            <p className="text-[10px] text-white/50">Memory Allocation</p>
          </div>

          <div className="p-4 rounded-xl bg-[#070528] border border-white/10 space-y-1 text-center">
            <div className="flex items-center justify-center gap-1.5 text-xs text-white/65 font-semibold uppercase">
              <ShieldCheck className="w-4 h-4 text-[#F5C63C]" />
              <span>Code Integrity</span>
            </div>
            <div className="mt-1">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded bg-[#F5C63C] text-[#0C0A3E] text-xs font-extrabold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {analysis.plagiarismRisk} Risk
              </span>
            </div>
            <p className="text-[10px] text-white/50 mt-1">Unique Authorship</p>
          </div>
        </div>

        <div className="p-4 bg-[#070528] rounded-xl border border-white/10 space-y-2">
          <div className="flex justify-between items-center text-xs font-bold">
            <span className="text-white/80">Code Quality &amp; Maintainability Index</span>
            <span className="text-[#F5C63C]">{analysis.qualityScore} / 100</span>
          </div>
          <div className="w-full bg-[#131052] h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-[#F5C63C] h-full rounded-full transition-all duration-300"
              style={{ width: `${analysis.qualityScore}%` }}
            />
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-[#F5C63C]" />
            Optimization &amp; Clean Code Suggestions
          </h4>

          <ul className="space-y-2 text-xs">
            {analysis.refactoringSuggestions.map((suggestion, idx) => (
              <li
                key={idx}
                className="p-3 bg-[#131052] rounded-lg border border-white/10 flex items-start gap-2.5 text-white/85"
              >
                <span className="w-5 h-5 rounded-full bg-[#F5C63C] text-[#0C0A3E] font-extrabold flex items-center justify-center shrink-0 text-[10px]">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{suggestion}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-lg bg-[#F5C63C] hover:bg-[#FFD24C] text-[#0C0A3E] font-extrabold text-xs transition"
          >
            Close Analysis Panel
          </button>
        </div>
      </div>
    </div>
  );
};
