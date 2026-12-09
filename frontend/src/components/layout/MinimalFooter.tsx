'use client';

import React from 'react';
import Link from 'next/link';
import { Globe, Mail, Share2, MessageSquare, Code2, Award } from 'lucide-react';

export const MinimalFooter: React.FC = () => {
  const shortcuts = [
    { Icon: Globe, href: '/', label: 'Home' },
    { Icon: Share2, href: '/app/career', label: 'Career Roadmaps' },
    { Icon: Code2, href: '/app/coding', label: 'Coding Compiler' },
    { Icon: Award, href: '/app/assessments', label: 'Assessments' },
    { Icon: MessageSquare, href: '/app/interview', label: 'Mock Interview' },
    { Icon: Mail, href: '/app/leaderboard', label: 'Leaderboard' },
  ];

  return (
    <footer className="bg-white border-t border-[#E4E4EE] mt-auto">
      <div className="max-w-[1360px] mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <Link href="/" className="text-xs font-medium text-[#0C0A3E]/70 hover:text-[#0C0A3E] transition">
          www.skillforge.ai
        </Link>

        <div className="flex items-center gap-3">
          <span className="text-xs text-[#0C0A3E]/60">Quick Links</span>
          <div className="flex items-center gap-2">
            {shortcuts.map(({ Icon, href, label }) => (
              <Link
                key={label}
                href={href}
                title={label}
                className="w-6 h-6 rounded-full bg-[#0C0A3E] text-[#F5C63C] hover:bg-[#F5C63C] hover:text-[#0C0A3E] transition flex items-center justify-center"
              >
                <Icon className="w-3 h-3" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
