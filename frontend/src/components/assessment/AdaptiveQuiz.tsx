'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  QuizQuestion,
  mockQuizQuestions,
  QuizDiagnosticResult
} from '@/lib/assessmentData';
import {
  Clock,
  Award,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  BookOpen,
  Zap,
  Check
} from 'lucide-react';

export const AdaptiveQuiz: React.FC = () => {
  const searchParams = useSearchParams();
  const targetSkill = searchParams.get('skill');
  const [questions] = useState<QuizQuestion[]>(mockQuizQuestions);
  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    if (!targetSkill) return 0;
    const matchIdx = mockQuizQuestions.findIndex((q) =>
      q.domain.toLowerCase().includes(targetSkill.toLowerCase()) ||
      q.question.toLowerCase().includes(targetSkill.toLowerCase())
    );
    return matchIdx >= 0 ? matchIdx : 0;
  });
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [timeRemaining, setTimeRemaining] = useState<number>(600);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [diagnosticResult, setDiagnosticResult] = useState<QuizDiagnosticResult | null>(null);

  useEffect(() => {
    if (isSubmitted || timeRemaining <= 0) return;
    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          setIsSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isSubmitted, timeRemaining]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (optionIndex: number) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentIndex]: optionIndex
    }));
  };

  const currentQuestion = questions[currentIndex];

  const handleSubmitQuiz = () => {
    let correctCount = 0;
    const domainScores: Record<string, { correct: number; total: number }> = {};

    questions.forEach((q, idx) => {
      if (!domainScores[q.domain]) {
        domainScores[q.domain] = { correct: 0, total: 0 };
      }
      domainScores[q.domain].total += 1;

      if (selectedAnswers[idx] === q.correctOptionIndex) {
        correctCount += 1;
        domainScores[q.domain].correct += 1;
      }
    });

    const scorePercent = Math.round((correctCount / questions.length) * 100);
    const xpEarned = Math.round((scorePercent / 100) * 150) + 50;

    const masteryBreakdown = Object.keys(domainScores).map((domain) => ({
      domain,
      score: Math.round((domainScores[domain].correct / domainScores[domain].total) * 100)
    }));

    let recommendation = 'Great job! Your domain knowledge is strong across all tested areas.';
    if (scorePercent < 70) {
      recommendation = 'Recommended Review: Revisit Python Advanced Concepts & SQL Relational Algebra prerequisites before re-assessing.';
    } else if (scorePercent < 90) {
      recommendation = 'Recommended Focus: Practice nested subqueries and SQL Cartesian join edge cases.';
    }

    setDiagnosticResult({
      scorePercent,
      correctAnswersCount: correctCount,
      totalQuestions: questions.length,
      xpEarned,
      masteryBreakdown,
      recommendation
    });
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedAnswers({});
    setTimeRemaining(600);
    setIsSubmitted(false);
    setDiagnosticResult(null);
  };

  const getDifficultyBadge = (diff: QuizQuestion['difficulty']) => {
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
    <div className="bg-white border border-[#E4E4EE] rounded-lg p-6 lg:p-8 shadow-xs space-y-6 text-[#0C0A3E]">
      {!isSubmitted ? (
        <>
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E4E4EE]">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-extrabold text-[#0C0A3E] uppercase tracking-wide bg-[#F5C63C] px-2.5 py-0.5 rounded">
                  {targetSkill ? `${targetSkill} Verification` : 'Adaptive Engine'}
                </span>
                <span className="text-xs text-[#0C0A3E]/65 font-medium">Domain: {currentQuestion.domain}</span>
              </div>
              <h2 className="text-lg font-extrabold text-[#0C0A3E] mt-1.5">
                Question {currentIndex + 1} of {questions.length}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              {getDifficultyBadge(currentQuestion.difficulty)}
              <div className="flex items-center gap-2 bg-[#0C0A3E] px-3.5 py-1.5 rounded-md font-mono text-xs font-bold text-[#F5C63C]">
                <Clock className="w-4 h-4 text-[#F5C63C]" />
                <span>{formatTime(timeRemaining)}</span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-[#F7F7FA] h-2 rounded-full border border-[#E4E4EE] overflow-hidden">
            <div
              className="bg-[#F5C63C] h-full rounded-full transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>

          {/* Question Text */}
          <div className="space-y-4">
            <h3 className="text-base sm:text-lg font-bold text-[#0C0A3E] leading-relaxed">
              {currentQuestion.question}
            </h3>

            {currentQuestion.codeSnippet && (
              <pre className="bg-[#0C0A3E] p-4 rounded-lg border border-[#F5C63C]/25 font-mono text-xs text-[#F5C63C] overflow-x-auto leading-relaxed">
                <code>{currentQuestion.codeSnippet}</code>
              </pre>
            )}
          </div>

          {/* Options Grid */}
          <div className="space-y-3">
            {currentQuestion.options.map((option, idx) => {
              const isOptionSelected = selectedAnswers[currentIndex] === idx;
              return (
                <div
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`p-4 rounded-lg border cursor-pointer transition-all flex items-center justify-between gap-4 ${
                    isOptionSelected
                      ? 'bg-[#F5C63C]/20 border-[#0C0A3E] text-[#0C0A3E] ring-1 ring-[#0C0A3E]'
                      : 'bg-[#F7F7FA]/70 border-[#E4E4EE] text-[#0C0A3E] hover:border-[#0C0A3E]/40'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-7 h-7 rounded-md flex items-center justify-center text-xs font-extrabold shrink-0 transition ${
                        isOptionSelected
                          ? 'bg-[#0C0A3E] text-[#F5C63C]'
                          : 'bg-white text-[#0C0A3E] border border-[#E4E4EE]'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-sm font-medium">{option}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer Control Buttons */}
          <div className="pt-4 border-t border-[#E4E4EE] flex items-center justify-between">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((prev) => prev - 1)}
              className="px-4 py-2 rounded-md bg-[#F7F7FA] border border-[#E4E4EE] text-[#0C0A3E] text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#E4E4EE] transition"
            >
              Previous
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((prev) => prev + 1)}
                className="px-5 py-2.5 rounded-md bg-[#0C0A3E] hover:bg-[#191566] text-[#F5C63C] text-xs font-bold transition flex items-center gap-1.5"
              >
                <span>Next Question</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmitQuiz}
                className="px-6 py-2.5 rounded-md bg-[#F5C63C] hover:bg-[#FFD24C] text-[#0C0A3E] text-xs font-extrabold transition flex items-center gap-1.5"
              >
                <Check className="w-4 h-4 stroke-[3]" />
                Submit Assessment
              </button>
            )}
          </div>
        </>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-5 border-b border-[#E4E4EE]">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0C0A3E] bg-[#F5C63C] px-3 py-1 rounded">
                <CheckCircle2 className="w-4 h-4" />
                Assessment Completed
              </div>
              <h2 className="text-xl font-extrabold text-[#0C0A3E] mt-2">
                Diagnostic Mastery Report
              </h2>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2 rounded-md bg-[#0C0A3E] hover:bg-[#191566] text-[#F5C63C] text-xs font-bold transition flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retake Assessment
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#F7F7FA] p-5 rounded-lg border border-[#E4E4EE] text-center">
              <p className="text-xs text-[#0C0A3E]/60 font-semibold uppercase">Overall Score</p>
              <h3 className="text-4xl font-extrabold text-[#0C0A3E] mt-1">
                {diagnosticResult?.scorePercent}%
              </h3>
              <p className="text-xs text-[#0C0A3E]/70 font-semibold mt-1">
                {diagnosticResult?.correctAnswersCount} / {diagnosticResult?.totalQuestions} Correct
              </p>
            </div>

            <div className="bg-[#0C0A3E] p-5 rounded-lg text-center text-white">
              <p className="text-xs text-white/70 font-semibold uppercase">XP Earned</p>
              <h3 className="text-4xl font-extrabold text-[#F5C63C] mt-1 flex items-center justify-center gap-1">
                <Zap className="w-7 h-7 text-[#F5C63C] fill-[#F5C63C]" />
                +{diagnosticResult?.xpEarned}
              </h3>
              <p className="text-xs text-white/65 mt-1">Rank XP Awarded</p>
            </div>

            <div className="bg-[#F7F7FA] p-5 rounded-lg border border-[#E4E4EE] text-center">
              <p className="text-xs text-[#0C0A3E]/60 font-semibold uppercase">Confidence Level</p>
              <h3 className="text-2xl font-extrabold text-[#0C0A3E] mt-3">
                {diagnosticResult && diagnosticResult.scorePercent >= 80 ? 'Verified High' : 'Verified Medium'}
              </h3>
              <p className="text-xs text-[#0C0A3E]/65 mt-1">Empirical Evidence Assertion</p>
            </div>
          </div>

          <div className="space-y-3 bg-[#F7F7FA] p-5 rounded-lg border border-[#E4E4EE]">
            <h4 className="text-sm font-bold text-[#0C0A3E] flex items-center gap-2">
              <Award className="w-4 h-4 text-[#0C0A3E]" />
              Concept Mastery Breakdown
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {diagnosticResult?.masteryBreakdown.map((item, idx) => (
                <div key={idx} className="p-3 bg-white rounded-md border border-[#E4E4EE] space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-[#0C0A3E]">{item.domain}</span>
                    <span className="font-extrabold text-[#0C0A3E]">{item.score}%</span>
                  </div>
                  <div className="w-full bg-[#F7F7FA] h-2 rounded-full overflow-hidden border border-[#E4E4EE]">
                    <div
                      className={`h-full rounded-full ${item.score >= 70 ? 'bg-[#0C0A3E]' : 'bg-[#F5C63C]'}`}
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-[#0C0A3E] text-white rounded-lg flex items-start gap-3">
            <BookOpen className="w-5 h-5 text-[#F5C63C] shrink-0 mt-0.5" />
            <div className="text-xs">
              <h5 className="font-bold text-[#F5C63C]">Targeted Feedback &amp; Prerequisite Review</h5>
              <p className="text-white/80 mt-0.5 leading-relaxed">
                {diagnosticResult?.recommendation}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
