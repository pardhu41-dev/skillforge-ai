'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  ChevronDown,
  ArrowRight,
  Flame,
  Zap,
  LogOut,
  LayoutDashboard,
  GraduationCap,
  Trophy,
  Sparkles,
  Sun,
  Moon,
  Menu,
  X,
} from 'lucide-react';

interface MegaCategory {
  id: string;
  title: string;
  description: string;
  heading: string;
  items: { title: string; learners: string; href: string }[];
}

const MEGA_MENU_CATEGORIES: MegaCategory[] = [
  {
    id: 'programming',
    title: 'Skill Tracks & DSA',
    description:
      'Build rock-solid problem solving and programming foundations with verified coding assessments and hands-on tracks.',
    heading: 'SKILL TRACKS & DSA',
    items: [
      { title: 'Python & Data Structures', learners: '48k learners', href: '/app/career?role=role-ml-engineer' },
      { title: 'SQL & Relational Databases', learners: '36k learners', href: '/app/career?role=role-data-analyst' },
      { title: 'Algorithms & Complexity', learners: '30k learners', href: '/app/coding?lang=python' },
      { title: 'Statistics & Probability', learners: '24k learners', href: '/app/assessments?skill=Statistics' },
      { title: 'Machine Learning Foundations', learners: '41k learners', href: '/app/career?role=role-ml-engineer' },
      { title: 'System Design & APIs', learners: '19k learners', href: '/app/career?role=role-fullstack-dev' },
    ],
  },
  {
    id: 'careers',
    title: 'Career Paths',
    description:
      'From beginner to placement-ready. Explore AI-curated career roadmaps designed to close gaps for top tech roles.',
    heading: 'CAREER PATHS',
    items: [
      { title: 'Data Analyst Roadmap', learners: '78% avg match', href: '/app/career?role=role-data-analyst' },
      { title: 'Machine Learning Engineer', learners: '65% avg match', href: '/app/career?role=role-ml-engineer' },
      { title: 'Full Stack AI Developer', learners: '54% avg match', href: '/app/career?role=role-fullstack-dev' },
      { title: 'Skill Gap Matrix & Benchmarks', learners: '8 Skills', href: '/app/skills' },
      { title: 'Campus Readiness Dashboard', learners: 'Cohort view', href: '/app/dashboard' },
    ],
  },
  {
    id: 'labs',
    title: 'AI Labs & Prep',
    description:
      'Validate real-world readiness with adaptive diagnostic quizzes, live coding sandboxes, and AI mock interviews.',
    heading: 'AI LABS & PREP',
    items: [
      { title: 'Adaptive Skill Diagnostics', learners: '10 min quiz', href: '/app/assessments' },
      { title: 'Coding Sandbox & Complexity', learners: 'Live IDE', href: '/app/coding?lang=python' },
      { title: 'AI Mock Interview Room', learners: 'CV + Voice', href: '/app/interview' },
      { title: 'Academic & CGPA Tracker', learners: 'Semester sync', href: '/app/academic' },
      { title: 'Campus Skill Leaderboard', learners: 'Live rankings', href: '/app/leaderboard' },
    ],
  },
];

interface TopNavbarProps {
  variant?: 'light' | 'dark';
  onToggleVariant?: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  variant = 'light',
  onToggleVariant,
}) => {
  const router = useRouter();
  const { student, isAuthenticated, logout } = useAuth();
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('programming');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const megaRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isDark = variant === 'dark';
  const currentCat =
    MEGA_MENU_CATEGORIES.find((c) => c.id === activeCategory) ?? MEGA_MENU_CATEGORIES[0];

  const displayName = student?.name || student?.full_name || 'Student';
  const initials = displayName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = () => {
    setUserMenuOpen(false);
    logout();
    router.replace('/auth');
  };

  const navLinkClass = isDark
    ? 'text-white/80 hover:text-[#F5C63C] text-[13px] font-medium transition-colors'
    : 'text-[#0C0A3E]/80 hover:text-[#0C0A3E] text-[13px] font-medium transition-colors';

  return (
    <header
      className={`sticky top-0 z-40 h-16 border-b transition-colors ${
        isDark
          ? 'bg-[#0C0A3E] border-[#F5C63C]/15 text-white'
          : 'bg-white border-[#E4E4EE] text-[#0C0A3E]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Left: Brand + Greeting + Main Nav Links */}
        <div className="flex items-center gap-5 lg:gap-7">
          <Link
            href={isAuthenticated ? '/app/dashboard' : '/'}
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <div className="w-8 h-8 rounded-lg bg-[#0C0A3E] border border-[#F5C63C]/40 flex items-center justify-center shadow-sm">
              <Sparkles className="w-4 h-4 text-[#F5C63C]" />
            </div>
            <div className="flex items-baseline gap-1">
              <span
                className={`text-[17px] font-black tracking-tight ${
                  isDark ? 'text-white' : 'text-[#0C0A3E]'
                }`}
              >
                SKILLFORGE
              </span>
              <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-[#F5C63C] text-[#0C0A3E] uppercase tracking-wider">
                AI
              </span>
            </div>
          </Link>

          {isAuthenticated && (
            <span
              className={`hidden xl:inline-block text-xs font-medium tracking-wide uppercase pl-2 border-l ${
                isDark
                  ? 'text-white/75 border-white/15'
                  : 'text-[#0C0A3E]/70 border-[#E4E4EE]'
              }`}
            >
              Hello, <strong className={isDark ? 'text-[#F5C63C]' : 'text-[#0C0A3E]'}>{displayName}</strong>
            </span>
          )}

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-6">
            {/* Roadmaps Mega-Menu Trigger */}
            <div className="relative" ref={megaRef}>
              <button
                type="button"
                onClick={() => setMegaOpen((o) => !o)}
                className={`flex items-center gap-1 ${navLinkClass} ${
                  megaOpen ? (isDark ? 'text-[#F5C63C]' : 'text-[#0C0A3E] font-semibold') : ''
                }`}
              >
                <span>Roadmaps</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    megaOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* 2-Column Mega-Menu Dropdown matching Screenshot 6 */}
              {megaOpen && (
                <div className="absolute left-0 top-full mt-3 w-[580px] bg-white text-[#0C0A3E] rounded-lg border border-[#E4E4EE] shadow-2xl shadow-[#0C0A3E]/20 overflow-hidden z-50 grid grid-cols-12">
                  {/* Left Column: Category Tabs */}
                  <div className="col-span-5 bg-[#F7F7FA] border-r border-[#E4E4EE] p-3 flex flex-col justify-between">
                    <div className="space-y-1">
                      {MEGA_MENU_CATEGORIES.map((cat) => {
                        const active = cat.id === activeCategory;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onMouseEnter={() => setActiveCategory(cat.id)}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`w-full text-left p-3 rounded-md transition ${
                              active
                                ? 'bg-[#F5C63C]/20 border border-[#F5C63C]/50'
                                : 'hover:bg-white border border-transparent'
                            }`}
                          >
                            <p className="text-[13px] font-bold text-[#0C0A3E]">{cat.title}</p>
                            <p className="text-[11px] text-[#0C0A3E]/65 mt-1 leading-relaxed line-clamp-3">
                              {cat.description}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    <Link
                      href="/app/career"
                      onClick={() => setMegaOpen(false)}
                      className="mt-4 pt-3 border-t border-[#E4E4EE] px-2 flex items-center gap-1.5 text-xs font-bold text-[#0C0A3E] hover:text-[#D4A61E] transition"
                    >
                      <span>Explore all roadmaps</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#F5C63C]" />
                    </Link>
                  </div>

                  {/* Right Column: Course / Path Items */}
                  <div className="col-span-7 p-4 bg-white">
                    <p className="text-[10px] font-bold tracking-wider uppercase text-[#0C0A3E]/50 mb-3">
                      {currentCat.heading}
                    </p>
                    <div className="space-y-1">
                      {currentCat.items.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={() => setMegaOpen(false)}
                          className="flex items-center justify-between px-3 py-2.5 rounded-md hover:bg-[#F7F7FA] transition group"
                        >
                          <span className="text-[13px] font-medium text-[#0C0A3E] group-hover:font-semibold">
                            {item.title}
                          </span>
                          <span className="text-[11px] text-[#0C0A3E]/50 font-medium">
                            {item.learners}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link href="/app/skills" className={navLinkClass}>
              Practice
            </Link>
            <Link href="/app/assessments" className={navLinkClass}>
              Assessments
            </Link>
            <Link href="/app/coding" className={navLinkClass}>
              Compiler
            </Link>
            <Link href="/app/interview" className={navLinkClass}>
              Interview AI
            </Link>
          </nav>
        </div>

        {/* Right: Auth Actions OR Authenticated User Controls */}
        <div className="flex items-center gap-3">
          {onToggleVariant && (
            <button
              type="button"
              onClick={onToggleVariant}
              title="Toggle contrast mode"
              className={`p-2 rounded-lg border transition ${
                isDark
                  ? 'border-white/15 text-[#F5C63C] hover:bg-white/5'
                  : 'border-[#E4E4EE] text-[#0C0A3E] hover:bg-[#F7F7FA]'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          )}

          {!isAuthenticated ? (
            <div className="flex items-center gap-3">
              <Link
                href="/auth"
                className={`text-[13px] font-semibold px-3 py-1.5 rounded-md transition ${
                  isDark
                    ? 'text-white hover:text-[#F5C63C]'
                    : 'text-[#0C0A3E] hover:bg-[#F7F7FA]'
                }`}
              >
                Login
              </Link>
              <Link
                href="/auth"
                className="text-[13px] font-bold px-4 py-2 rounded-md bg-[#F5C63C] hover:bg-[#FFD24C] text-[#0C0A3E] shadow-sm transition"
              >
                Sign Up
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              {/* Streak Pill */}
              <div
                className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-bold ${
                  isDark
                    ? 'bg-[#191566] border-[#F5C63C]/30 text-[#F5C63C]'
                    : 'bg-[#F5C63C]/15 border-[#F5C63C]/40 text-[#0C0A3E]'
                }`}
              >
                <Flame className="w-3.5 h-3.5 text-[#F5C63C] fill-[#F5C63C]" />
                <span>{student?.streak_days ?? 0}d</span>
              </div>

              {/* XP Pill */}
              <div
                className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-bold ${
                  isDark
                    ? 'bg-[#131052] border-white/15 text-white'
                    : 'bg-[#0C0A3E] border-[#0C0A3E] text-[#F5C63C]'
                }`}
              >
                <Zap className="w-3.5 h-3.5 text-[#F5C63C] fill-[#F5C63C]" />
                <span>{(student?.xp ?? 0).toLocaleString()} XP</span>
              </div>

              {/* Avatar Dropdown */}
              <div className="relative" ref={userMenuRef}>
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((v) => !v)}
                  className={`flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full border transition ${
                    isDark
                      ? 'border-white/20 bg-[#131052] hover:border-[#F5C63C]/60'
                      : 'border-[#E4E4EE] bg-[#F7F7FA] hover:border-[#0C0A3E]/30'
                  }`}
                >
                  <div className="w-7 h-7 rounded-full bg-[#F5C63C] text-[#0C0A3E] flex items-center justify-center font-extrabold text-[11px]">
                    {initials}
                  </div>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      userMenuOpen ? 'rotate-180' : ''
                    } ${isDark ? 'text-white/70' : 'text-[#0C0A3E]/70'}`}
                  />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 bg-white text-[#0C0A3E] border border-[#E4E4EE] rounded-lg shadow-xl py-2 z-50">
                    <div className="px-4 py-2.5 border-b border-[#E4E4EE]">
                      <p className="text-xs font-bold text-[#0C0A3E] truncate">{displayName}</p>
                      <p className="text-[11px] text-[#0C0A3E]/60 truncate">{student?.email}</p>
                    </div>
                    <Link
                      href="/app/dashboard"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-[#0C0A3E] hover:bg-[#F7F7FA]"
                    >
                      <LayoutDashboard className="w-3.5 h-3.5" />
                      Dashboard
                    </Link>
                    <Link
                      href="/app/academic"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-[#0C0A3E] hover:bg-[#F7F7FA]"
                    >
                      <GraduationCap className="w-3.5 h-3.5" />
                      Academic Profile
                    </Link>
                    <Link
                      href="/app/leaderboard"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-[#0C0A3E] hover:bg-[#F7F7FA]"
                    >
                      <Trophy className="w-3.5 h-3.5" />
                      Leaderboard
                    </Link>
                    <div className="my-1 border-t border-[#E4E4EE]" />
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className={`md:hidden p-1.5 rounded-md ${
              isDark ? 'text-white hover:bg-white/10' : 'text-[#0C0A3E] hover:bg-[#F7F7FA]'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden border-b px-4 py-3 space-y-2 ${
            isDark
              ? 'bg-[#0C0A3E] border-white/10 text-white'
              : 'bg-white border-[#E4E4EE] text-[#0C0A3E]'
          }`}
        >
          {[
            { label: 'Dashboard', href: '/app/dashboard' },
            { label: 'Roadmaps', href: '/app/career' },
            { label: 'Practice & Skills', href: '/app/skills' },
            { label: 'Assessments', href: '/app/assessments' },
            { label: 'Coding Compiler', href: '/app/coding' },
            { label: 'Interview AI', href: '/app/interview' },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium hover:text-[#F5C63C]"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};
