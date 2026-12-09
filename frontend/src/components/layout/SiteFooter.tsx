'use client';

import React from 'react';
import Link from 'next/link';
import { Globe, Mail, Share2, MessageSquare, Code2, Award } from 'lucide-react';

export const SiteFooter: React.FC = () => {
  const quickIcons = [
    { Icon: Globe, href: '/app/dashboard', label: 'Dashboard' },
    { Icon: Mail, href: '/auth', label: 'Sign In' },
    { Icon: Share2, href: '/app/career', label: 'Career Roadmaps' },
    { Icon: MessageSquare, href: '/app/interview', label: 'Mock Interview' },
    { Icon: Code2, href: '/app/coding', label: 'Coding Compiler' },
    { Icon: Award, href: '/app/assessments', label: 'Assessments' },
  ];

  return (
    <footer className="bg-[#070528] text-white border-t border-[#F5C63C]/15">
      <div className="max-w-[1280px] mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand & Contact Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black tracking-tight text-[#F5C63C]">
                SKILLFORGE
              </span>
              <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-[#F5C63C] text-[#0C0A3E]">
                AI
              </span>
            </div>

            <div className="text-xs text-white/70 space-y-1.5 leading-relaxed">
              <p>AI Career Intelligence &amp; Campus</p>
              <p>Skill Readiness Platform</p>
              <p>Integrated Academic &amp; Coding Suite</p>
            </div>

            <div className="text-xs text-white/80 space-y-1 pt-1">
              <p>support@skillforge.ai</p>
              <p>+91 80000 47880</p>
            </div>

            <div className="pt-4 border-t border-white/10">
              <p className="text-[11px] font-medium text-white/60 mb-3">Quick Shortcuts</p>
              <div className="flex items-center gap-2.5">
                {quickIcons.map(({ Icon, href, label }) => (
                  <Link
                    key={label}
                    href={href}
                    title={label}
                    className="w-7 h-7 rounded bg-white text-[#0C0A3E] hover:bg-[#F5C63C] transition flex items-center justify-center"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Column 1: ROADMAPS */}
          <div>
            <h4 className="text-xs font-bold tracking-wider uppercase text-white mb-4">
              ROADMAPS
            </h4>
            <ul className="space-y-2.5 text-xs text-white/70">
              <li><Link href="/app/career?role=role-ml-engineer" className="hover:text-[#F5C63C] transition">Learn Python</Link></li>
              <li><Link href="/app/career?role=role-data-analyst" className="hover:text-[#F5C63C] transition">Learn SQL &amp; Databases</Link></li>
              <li><Link href="/app/assessments?skill=Statistics" className="hover:text-[#F5C63C] transition">Statistics &amp; Probability</Link></li>
              <li><Link href="/app/career?role=role-ml-engineer" className="hover:text-[#F5C63C] transition">Machine Learning</Link></li>
              <li><Link href="/app/coding?lang=python" className="hover:text-[#F5C63C] transition">Data Structures &amp; Algorithms</Link></li>
              <li><Link href="/app/career?role=role-fullstack-dev" className="hover:text-[#F5C63C] transition">System Design</Link></li>
              <li><Link href="/app/career" className="hover:text-[#F5C63C] transition">More Roadmaps</Link></li>
            </ul>
          </div>

          {/* Column 2: CAREER PATHS */}
          <div>
            <h4 className="text-xs font-bold tracking-wider uppercase text-white mb-4">
              CAREER PATHS
            </h4>
            <ul className="space-y-2.5 text-xs text-white/70">
              <li><Link href="/app/career?role=role-data-analyst" className="hover:text-[#F5C63C] transition">Data Analyst</Link></li>
              <li><Link href="/app/career?role=role-ml-engineer" className="hover:text-[#F5C63C] transition">Machine Learning Engineer</Link></li>
              <li><Link href="/app/career?role=role-fullstack-dev" className="hover:text-[#F5C63C] transition">Full Stack AI Developer</Link></li>
              <li><Link href="/app/career?role=role-ml-engineer" className="hover:text-[#F5C63C] transition">Backend FastAPI Developer</Link></li>
              <li><Link href="/app/career?role=role-data-analyst" className="hover:text-[#F5C63C] transition">Data Engineer Associate</Link></li>
              <li><Link href="/app/career?role=role-ml-engineer" className="hover:text-[#F5C63C] transition">AI Research Intern</Link></li>
              <li><Link href="/app/career?role=role-ml-engineer" className="hover:text-[#F5C63C] transition">Cloud &amp; MLOps Track</Link></li>
            </ul>
          </div>

          {/* Column 3: SKILL LABS */}
          <div>
            <h4 className="text-xs font-bold tracking-wider uppercase text-white mb-4">
              SKILL LABS
            </h4>
            <ul className="space-y-2.5 text-xs text-white/70">
              <li><Link href="/app/coding?lang=python" className="hover:text-[#F5C63C] transition">Python online compiler</Link></li>
              <li><Link href="/app/coding?lang=javascript" className="hover:text-[#F5C63C] transition">JavaScript online compiler</Link></li>
              <li><Link href="/app/coding?lang=java" className="hover:text-[#F5C63C] transition">Java online compiler</Link></li>
              <li><Link href="/app/assessments" className="hover:text-[#F5C63C] transition">Adaptive Skill Quiz</Link></li>
              <li><Link href="/app/interview" className="hover:text-[#F5C63C] transition">AI Mock Interview Room</Link></li>
              <li><Link href="/app/skills" className="hover:text-[#F5C63C] transition">Skill Gap Matrix</Link></li>
              <li><Link href="/app/academic" className="hover:text-[#F5C63C] transition">CGPA &amp; Semester Sync</Link></li>
            </ul>
          </div>

          {/* Column 4: PLATFORM */}
          <div>
            <h4 className="text-xs font-bold tracking-wider uppercase text-white mb-4">
              PLATFORM
            </h4>
            <ul className="space-y-2.5 text-xs text-white/70">
              <li><Link href="/app/dashboard" className="hover:text-[#F5C63C] transition">Student Dashboard</Link></li>
              <li><Link href="/app/leaderboard" className="hover:text-[#F5C63C] transition">Campus Leaderboard</Link></li>
              <li><Link href="/app/dashboard" className="hover:text-[#F5C63C] transition">For Colleges</Link></li>
              <li><Link href="/app/career#certification" className="hover:text-[#F5C63C] transition">Skill Certifications</Link></li>
              <li><Link href="/#faq" className="hover:text-[#F5C63C] transition">Frequently Asked Questions</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="border-t border-white/10 bg-[#05031C]">
        <div className="max-w-[1280px] mx-auto px-6 py-4 text-xs text-white/50">
          © 2026 SkillForge AI Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
