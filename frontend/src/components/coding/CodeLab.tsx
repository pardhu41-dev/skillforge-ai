'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  CodingProblem,
  mockCodingProblem,
  ExecutionResult,
  ComplexityAnalysis
} from '@/lib/codingData';
import { CodeAnalysisModal } from '@/components/coding/CodeAnalysisModal';
import {
  Play,
  CheckCircle2,
  Clock,
  HardDrive,
  RotateCcw,
  Sparkles,
  Terminal,
  FileCode2,
  Cpu,
} from 'lucide-react';

export const CodeLab: React.FC = () => {
  const { student } = useAuth();
  const submissions = student?.submissions ?? [];
  const searchParams = useSearchParams();
  const langParam = searchParams.get('lang');
  const initialLang: 'python' | 'javascript' | 'java' =
    langParam === 'javascript' || langParam === 'java' ? langParam : 'python';

  const [problem] = useState<CodingProblem>(mockCodingProblem);
  const [language, setLanguage] = useState<'python' | 'javascript' | 'java'>(initialLang);
  const [code, setCode] = useState<string>(problem.starterCode[initialLang]);
  const [activeTabLeft, setActiveTabLeft] = useState<'description' | 'cases'>('description');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [executionResult, setExecutionResult] = useState<ExecutionResult | null>(null);
  const [isAnalysisOpen, setIsAnalysisOpen] = useState<boolean>(false);

  const mockAnalysis: ComplexityAnalysis = {
    timeComplexity: 'O(N log K)',
    spaceComplexity: 'O(N)',
    qualityScore: 92,
    plagiarismRisk: 'Low',
    keyInsights: [
      'Using a Hash Map (Counter) with a Min-Heap yields O(N log K) time complexity.',
      'Optimal memory allocation adhering to 256MB limit.'
    ],
    refactoringSuggestions: [
      'Consider Bucket Sort algorithm to achieve pure linear O(N) time complexity for frequency counting.',
      'Add type annotations for function return type safety.',
      'Ensure input empty array edge cases return an empty list gracefully.'
    ]
  };

  const handleLanguageChange = (lang: 'python' | 'javascript' | 'java') => {
    setLanguage(lang);
    setCode(problem.starterCode[lang]);
    setExecutionResult(null);
  };

  const handleRunCode = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setExecutionResult({
        status: 'Accepted',
        totalPassed: 2,
        totalCases: 2,
        runtimeMs: 42,
        memoryMb: 14.8,
        outputLog: [
          'Sample Case 1: Input: [1, 1, 1, 2, 2, 3], k = 2 => Output: [1, 2] (PASSED)',
          'Sample Case 2: Input: [1], k = 1 => Output: [1] (PASSED)'
        ],
        cases: [
          { id: 1, passed: true, input: 'skills = [1, 1, 1, 2, 2, 3], k = 2', output: '[1, 2]', expected: '[1, 2]' },
          { id: 2, passed: true, input: 'skills = [1], k = 1', output: '[1]', expected: '[1]' }
        ]
      });
    }, 800);
  };

  const handleSubmitCode = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setExecutionResult({
        status: 'Accepted',
        totalPassed: 5,
        totalCases: 5,
        runtimeMs: 64,
        memoryMb: 16.2,
        outputLog: [
          'Sample Case 1: PASSED',
          'Sample Case 2: PASSED',
          'Hidden Case 3 (Large Dataset N=10^5): PASSED (18ms)',
          'Hidden Case 4 (All Unique Elements): PASSED (22ms)',
          'Hidden Case 5 (Negative Skill IDs): PASSED (12ms)'
        ],
        cases: [
          { id: 1, passed: true, input: 'skills = [1, 1, 1, 2, 2, 3], k = 2', output: '[1, 2]', expected: '[1, 2]' },
          { id: 2, passed: true, input: 'skills = [1], k = 1', output: '[1]', expected: '[1]' },
          { id: 3, passed: true, input: '[Hidden Large Dataset]', output: '[Verified]', expected: '[Verified]', isHidden: true },
          { id: 4, passed: true, input: '[Hidden Edge Cases]', output: '[Verified]', expected: '[Verified]', isHidden: true },
          { id: 5, passed: true, input: '[Hidden Negative IDs]', output: '[Verified]', expected: '[Verified]', isHidden: true }
        ]
      });
    }, 1200);
  };

  const getDifficultyBadge = (diff: CodingProblem['difficulty']) => {
    switch (diff) {
      case 'Easy':
        return <span className="px-2.5 py-0.5 rounded bg-[#F5C63C]/25 text-[#0C0A3E] text-[11px] font-bold">Easy</span>;
      case 'Medium':
        return <span className="px-2.5 py-0.5 rounded bg-[#0C0A3E] text-[#F5C63C] text-[11px] font-bold">Medium</span>;
      case 'Hard':
        return <span className="px-2.5 py-0.5 rounded bg-[#0C0A3E] text-white border border-[#F5C63C] text-[11px] font-bold">Hard</span>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[640px]">
        {/* Left Pane: Problem Description & Test Cases */}
        <div className="lg:col-span-5 bg-white border border-[#E4E4EE] rounded-lg p-6 shadow-xs flex flex-col justify-between">
          <div className="space-y-5">
            <div className="pb-4 border-b border-[#E4E4EE]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wide text-[#0C0A3E] bg-[#F5C63C] px-2.5 py-0.5 rounded">
                  {problem.domain}
                </span>
                {getDifficultyBadge(problem.difficulty)}
              </div>

              <h2 className="text-lg font-extrabold text-[#0C0A3E] mt-2">
                {problem.title}
              </h2>

              <div className="flex items-center gap-4 mt-2 text-xs text-[#0C0A3E]/65 font-medium">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {problem.timeLimit}
                </span>
                <span className="flex items-center gap-1">
                  <HardDrive className="w-3.5 h-3.5" />
                  {problem.memoryLimit}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 border-b border-[#E4E4EE] pb-2">
              <button
                type="button"
                onClick={() => setActiveTabLeft('description')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition ${
                  activeTabLeft === 'description'
                    ? 'bg-[#0C0A3E] text-[#F5C63C]'
                    : 'text-[#0C0A3E]/65 hover:text-[#0C0A3E]'
                }`}
              >
                Problem Description
              </button>
              <button
                type="button"
                onClick={() => setActiveTabLeft('cases')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition ${
                  activeTabLeft === 'cases'
                    ? 'bg-[#0C0A3E] text-[#F5C63C]'
                    : 'text-[#0C0A3E]/65 hover:text-[#0C0A3E]'
                }`}
              >
                Sample Test Cases ({problem.sampleCases.length})
              </button>
            </div>

            {activeTabLeft === 'description' && (
              <div className="space-y-4 text-xs text-[#0C0A3E]/85 leading-relaxed max-h-[420px] overflow-y-auto pr-1">
                <div className="whitespace-pre-line">{problem.description}</div>

                <div className="space-y-2 pt-2">
                  <h4 className="font-bold text-[#0C0A3E] uppercase tracking-wider text-[11px]">
                    Constraints:
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-[#0C0A3E]/70 font-mono">
                    {problem.constraints.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTabLeft === 'cases' && (
              <div className="space-y-3 text-xs max-h-[420px] overflow-y-auto pr-1">
                {problem.sampleCases.map((tc) => (
                  <div key={tc.id} className="p-3.5 rounded-md bg-[#F7F7FA] border border-[#E4E4EE] space-y-2 font-mono">
                    <span className="text-[10px] font-bold text-[#0C0A3E] uppercase">Case {tc.id}</span>
                    <div>
                      <span className="text-[#0C0A3E]/55 text-[11px] block">Input:</span>
                      <code className="text-[#0C0A3E]">{tc.input}</code>
                    </div>
                    <div>
                      <span className="text-[#0C0A3E]/55 text-[11px] block">Expected Output:</span>
                      <code className="text-[#0C0A3E] font-bold">{tc.expectedOutput}</code>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#E4E4EE] text-xs text-[#0C0A3E]/65 flex items-center justify-between">
            <span>{problem.hiddenCasesCount} Hidden Evaluation Cases</span>
            <button
              type="button"
              onClick={() => setIsAnalysisOpen(true)}
              className="text-[#0C0A3E] font-bold underline decoration-[#F5C63C] decoration-2 underline-offset-4 flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4A61E]" />
              <span>Inspect Complexity AST</span>
            </button>
          </div>
        </div>

        {/* Right Pane: Code Editor & Output Terminal */}
        <div className="lg:col-span-7 bg-[#0C0A3E] text-white border border-[#0C0A3E] rounded-lg p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-3">
              <FileCode2 className="w-5 h-5 text-[#F5C63C]" />
              <select
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value as 'python' | 'javascript' | 'java')}
                className="select-dark bg-[#070528] border border-white/20 text-white font-semibold text-xs rounded-md px-3 py-1.5 focus:outline-none focus:border-[#F5C63C] cursor-pointer appearance-none"
              >
                <option value="python">Python 3.11</option>
                <option value="javascript">JavaScript (Node v20)</option>
                <option value="java">Java 17 (OpenJDK)</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCode(problem.starterCode[language])}
                className="p-1.5 rounded-md bg-[#070528] border border-white/15 text-white/70 hover:text-[#F5C63C] transition"
                title="Reset Code"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsAnalysisOpen(true)}
                className="px-3 py-1.5 rounded-md bg-[#131052] border border-[#F5C63C]/40 text-[#F5C63C] hover:bg-[#F5C63C] hover:text-[#0C0A3E] font-bold text-xs transition flex items-center gap-1.5"
              >
                <Cpu className="w-3.5 h-3.5" />
                <span>Analyze Code</span>
              </button>
            </div>
          </div>

          <div className="relative flex-1 bg-[#070528] rounded-md border border-white/10 overflow-hidden font-mono text-xs">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              className="w-full h-72 lg:h-80 bg-[#070528] text-white p-4 font-mono text-xs leading-relaxed focus:outline-none resize-none selection:bg-[#F5C63C] selection:text-[#0C0A3E]"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="text-xs text-white/65 flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-[#F5C63C]" />
              <span>Execution Engine Ready</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={isRunning}
                onClick={handleRunCode}
                className="px-4 py-2 rounded-md bg-[#131052] hover:bg-[#191566] border border-white/20 text-white font-semibold text-xs transition disabled:opacity-50 flex items-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5 text-[#F5C63C] fill-[#F5C63C]" />
                <span>{isRunning ? 'Running...' : 'Run Code'}</span>
              </button>

              <button
                type="button"
                disabled={isRunning}
                onClick={handleSubmitCode}
                className="px-5 py-2 rounded-md bg-[#F5C63C] hover:bg-[#FFD24C] text-[#0C0A3E] font-extrabold text-xs transition disabled:opacity-50 flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isRunning ? 'Evaluating...' : 'Submit Code'}</span>
              </button>
            </div>
          </div>

          {executionResult && (
            <div className="bg-[#070528] p-4 rounded-md border border-[#F5C63C]/30 space-y-3">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-[#F5C63C] text-[#0C0A3E] text-xs font-extrabold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {executionResult.status} ({executionResult.totalPassed}/{executionResult.totalCases} Passed)
                </span>

                <div className="flex items-center gap-3 text-xs text-white/70 font-mono">
                  <span>Runtime: <strong className="text-[#F5C63C]">{executionResult.runtimeMs}ms</strong></span>
                  <span>Memory: <strong className="text-[#F5C63C]">{executionResult.memoryMb}MB</strong></span>
                </div>
              </div>

              <div className="font-mono text-[11px] space-y-1">
                {executionResult.outputLog.map((logLine, idx) => (
                  <p key={idx} className="text-[#F5C63C]/90">{logLine}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recent Submissions History */}
      <div className="bg-white border border-[#E4E4EE] rounded-lg p-5 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#0C0A3E]">Your Submissions</h3>
          <span className="text-[11px] font-semibold text-[#0C0A3E]/60">
            {submissions.length} {submissions.length === 1 ? 'Submission' : 'Submissions'}
          </span>
        </div>
        {submissions.length === 0 ? (
          <div className="border border-dashed border-[#E4E4EE] rounded-md p-6 text-center space-y-2">
            <p className="text-xs font-bold text-[#0C0A3E]">No submissions yet</p>
            <p className="text-[11px] text-[#0C0A3E]/60">
              Run and submit your solution above to record your first coding submission.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#E4E4EE] border border-[#E4E4EE] rounded-md">
            {submissions.map((sub) => (
              <div key={sub.id} className="px-4 py-3 flex items-center justify-between text-xs">
                <div>
                  <p className="font-semibold text-[#0C0A3E]">{sub.problem_title}</p>
                  <p className="text-[10px] text-[#0C0A3E]/55">{sub.language} • {sub.timestamp}</p>
                </div>
                <span className="px-2 py-0.5 rounded bg-[#0C0A3E] text-[#F5C63C] font-bold text-[10px]">
                  {sub.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <CodeAnalysisModal
        isOpen={isAnalysisOpen}
        onClose={() => setIsAnalysisOpen(false)}
        analysis={mockAnalysis}
      />
    </div>
  );
};
