'use client';

import React from 'react';
import Link from 'next/link';
import { TopNavbar } from '@/components/layout/TopNavbar';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { TestimonialsAndFaq } from '@/components/shared/TestimonialsAndFaq';
import {
  Flag,
  Award,
  Star,
  BookOpen,
  Clock,
  Code2,
  TrendingUp,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0C0A3E]">
      {/* Top Navbar (Screenshot 1 & 6) */}
      <TopNavbar variant="light" />

      {/* Grid Hero Section (Screenshot 1) */}
      <section className="bg-sf-grid-light border-b border-[#E4E4EE] pt-12 pb-20 px-4 sm:px-6 relative overflow-hidden">
        <div className="max-w-[1060px] mx-auto text-center space-y-6">
          {/* Avatar Stack + Trust Pill */}
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center -space-x-2">
              {['GS', 'AR', 'MK', 'SP', 'VN'].map((initials, idx) => (
                <div
                  key={initials}
                  className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-extrabold ${
                    idx % 2 === 0
                      ? 'bg-[#0C0A3E] text-[#F5C63C]'
                      : 'bg-[#F5C63C] text-[#0C0A3E]'
                  }`}
                >
                  {initials}
                </div>
              ))}
            </div>
            <p className="text-[11px] font-medium text-[#0C0A3E]/65">
              ( Trusted by 10,000+ students & campuses )
            </p>
          </div>

          {/* Subtitle & Big Headline */}
          <div className="space-y-3">
            <p className="text-base sm:text-lg font-bold text-[#0C0A3E]">
              Master Career Skills with SkillForge AI
            </p>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0C0A3E] leading-tight">
              Bored of Theory?{' '}
              <span className="inline-block bg-[#F5C63C] text-[#0C0A3E] px-3 py-0.5 rounded-lg">
                Let&apos;s Build for Real
              </span>
            </h1>
          </div>

          {/* Subtext */}
          <div className="space-y-1.5 max-w-2xl mx-auto">
            <p className="text-sm text-[#0C0A3E]/75">
              Join thousands of students verifying skills, closing career gaps, and cracking top tech interviews.
            </p>
            <p className="text-xs font-medium text-[#0C0A3E]/60">
              Kickstart Your Career Journey — No Guesswork, Just Verified Evidence!
            </p>
          </div>

          {/* Dual CTA Row */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/auth"
              className="px-6 py-3 rounded-lg bg-[#F5C63C] hover:bg-[#FFD24C] text-[#0C0A3E] font-bold text-sm shadow-md shadow-[#F5C63C]/30 transition flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Sign in</span>
            </Link>
            <Link
              href="/app/career"
              className="px-6 py-3 rounded-lg bg-white hover:bg-[#F7F7FA] border border-[#0C0A3E]/20 text-[#0C0A3E] font-semibold text-sm transition"
            >
              Explore Roadmaps
            </Link>
          </div>

          {/* Floating Elevated Product Preview Card (Screenshot 1 bottom) */}
          <div className="mt-12 max-w-[820px] mx-auto bg-white rounded-2xl border border-[#E4E4EE] shadow-[0_24px_70px_-15px_rgba(245,198,60,0.42)] p-4 sm:p-5 text-left">
            {/* Top Path Breadcrumb Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#E4E4EE] text-xs">
              <div className="flex items-center gap-2 text-[#0C0A3E]/75">
                <Flag className="w-3.5 h-3.5 text-[#0C0A3E]" />
                <span>
                  This path is a part of{' '}
                  <strong className="text-[#0C0A3E]">Machine Learning &amp; Data Science</strong>
                </span>
              </div>
              <Link
                href="/app/career"
                className="font-bold text-[#0C0A3E] underline decoration-[#F5C63C] decoration-2 underline-offset-4 hover:text-[#D4A61E]"
              >
                View Roadmap
              </Link>
            </div>

            {/* 2-Column Inner Preview */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Left: Dark Course/Path Hero Card */}
              <div className="md:col-span-8 bg-[#0C0A3E] text-white rounded-xl p-5 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-lg bg-[#F5C63C] text-[#0C0A3E] flex items-center justify-center font-black text-sm">
                      PY
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/10 text-[10px] font-semibold text-white">
                        <Award className="w-3 h-3 text-[#F5C63C]" />
                        Certification Available
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#F5C63C] text-[#0C0A3E] text-[10px] font-extrabold">
                        <Star className="w-3 h-3 fill-[#0C0A3E]" />
                        4.8 (17.7k+)
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-extrabold text-white">
                      Learn Python &amp; AI Career Foundations
                    </h3>
                    <p className="text-[11px] text-white/75 mt-1 leading-relaxed">
                      Master Python, SQL analytics, and ML problem solving through practical labs and adaptive skill verification.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-[11px] text-white/80 pt-1">
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-[#F5C63C]" />
                      37 Lessons
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#F5C63C]" />
                      10 Hours
                    </span>
                    <span className="flex items-center gap-1">
                      <Code2 className="w-3.5 h-3.5 text-[#F5C63C]" />
                      240 Problems
                    </span>
                    <span className="flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5 text-[#F5C63C]" />
                      Beginner Level
                    </span>
                  </div>
                </div>

                {/* Progress + Start Learning CTA */}
                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex-1 min-w-[160px]">
                    <p className="text-[11px] font-semibold text-white/90">
                      Your Progress : <span className="text-[#F5C63C]">0% Completed</span>
                    </p>
                    <div className="w-full h-1.5 bg-white/15 rounded-full mt-1.5 overflow-hidden">
                      <div className="w-1/12 h-full bg-[#F5C63C] rounded-full" />
                    </div>
                  </div>
                  <Link
                    href="/app/career?role=role-ml-engineer#roadmap-levels"
                    className="px-4 py-2 rounded-lg bg-[#F5C63C] hover:bg-[#FFD24C] text-[#0C0A3E] text-xs font-extrabold transition flex items-center gap-1.5"
                  >
                    <span>Start Learning</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Right: Certificate Preview Card */}
              <div className="md:col-span-4 bg-[#F7F7FA] border border-[#E4E4EE] rounded-xl p-4 flex flex-col justify-between gap-3">
                <div className="bg-white border border-[#E4E4EE] rounded-lg p-4 text-center space-y-2 shadow-sm">
                  <div className="w-8 h-8 rounded-full bg-[#F5C63C]/20 border border-[#F5C63C] text-[#0C0A3E] flex items-center justify-center mx-auto">
                    <Award className="w-4 h-4 text-[#0C0A3E]" />
                  </div>
                  <p className="text-[11px] font-bold text-[#0C0A3E]">
                    Certificate on Completion
                  </p>
                  <div className="space-y-1.5 pt-1">
                    <div className="h-1.5 w-3/4 mx-auto bg-[#0C0A3E]/10 rounded" />
                    <div className="h-1.5 w-1/2 mx-auto bg-[#0C0A3E]/10 rounded" />
                  </div>
                  <div className="pt-3 flex items-center justify-between text-[9px] text-[#0C0A3E]/50 border-t border-[#E4E4EE]">
                    <span>SkillForge AI</span>
                    <span>Verified</span>
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span className="text-[11px] font-bold text-[#0C0A3E]">
                      Certification available
                    </span>
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#F5C63C]/25 text-[#0C0A3E]">
                      Included in Pro
                    </span>
                  </div>
                  <p className="text-[10px] text-[#0C0A3E]/65 leading-relaxed">
                    Complete all skill labs in this track to earn a verified completion certificate.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials & FAQ (Screenshot 7) */}
      <TestimonialsAndFaq dark />

      {/* Full Footer (Screenshot 8) */}
      <SiteFooter />
    </div>
  );
}
