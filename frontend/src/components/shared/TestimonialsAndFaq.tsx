'use client';

import React, { useState } from 'react';
import { ChevronDown, Quote } from 'lucide-react';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  initials: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Thanks for this roadmap — it really helped me understand how my skill gaps map to real Data Analyst and ML interviews.',
    author: 'saravanans40',
    role: 'B.Tech AI & DS Student',
    initials: 'S',
  },
  {
    quote:
      'Awesome for students looking for one structured platform to verify coding skills, practice SQL, and run AI mock interviews.',
    author: 'harshh007',
    role: 'Final Year CS Student',
    initials: 'H',
  },
  {
    quote:
      'Great for beginners or anyone brushing up core fundamentals before campus placements. The level-by-level tracker keeps me consistent.',
    author: 'saanjh_s',
    role: 'Placement Candidate',
    initials: 'SS',
  },
];

const DEFAULT_FAQS: FaqItem[] = [
  {
    question: 'What is this SkillForge AI Career & Skill Roadmap?',
    answer:
      'It is a structured, level-by-level skill verification and learning pathway tailored to your target role, comparing your demonstrated scores against industry benchmarks.',
  },
  {
    question: 'Who is this roadmap for?',
    answer:
      'College students, fresh graduates, and aspiring engineers who want empirical skill validation, guided projects, and interview readiness.',
  },
  {
    question: 'Do I need any prerequisites to start?',
    answer:
      'No strict prerequisites. Level 1 starts from core language syntax, complexity analysis, and foundational database queries before moving to ML and system design.',
  },
  {
    question: 'How long does it take to complete a career track?',
    answer:
      'Depending on your daily study commitment (1–4 hours/day), most students bridge their primary skill gaps within 4 to 8 weeks.',
  },
  {
    question: 'How are skills verified on SkillForge AI?',
    answer:
      'Your profile combines adaptive diagnostic quizzes, automated coding sandbox evaluations, and AI mock interview scorecards into one verified matrix.',
  },
  {
    question: 'Is there a certificate upon completion of a roadmap?',
    answer:
      'Yes! Completing all required modules and passing the benchmark assessments unlocks a verifiable SkillForge AI Roadmap Completion Certificate.',
  },
];

export const TestimonialsAndFaq: React.FC<{ dark?: boolean }> = ({ dark = true }) => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className={dark ? 'bg-[#0C0A3E] text-white py-14' : 'bg-[#0C0A3E] text-white py-16'}
    >
      <div className="max-w-[1060px] mx-auto px-6 space-y-14">
        {/* Testimonials (Screenshot 7 top) */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-white">What our learners are saying?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {DEFAULT_TESTIMONIALS.map((item) => (
              <div
                key={item.author}
                className="bg-[#131052] border border-white/10 rounded-xl p-6 flex flex-col justify-between gap-6 hover:border-[#F5C63C]/40 transition"
              >
                <div className="space-y-3">
                  <Quote className="w-6 h-6 text-[#F5C63C] fill-[#F5C63C]/20" />
                  <p className="text-xs sm:text-[13px] text-white/85 leading-relaxed">
                    {item.quote}
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <div className="w-8 h-8 rounded-full bg-[#F5C63C] text-[#0C0A3E] font-extrabold text-xs flex items-center justify-center shrink-0">
                    {item.initials}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">{item.author}</p>
                    <p className="text-[11px] text-white/55">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Accordion (Screenshot 7 bottom) */}
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-white">Frequently asked questions</h2>
          <div className="space-y-3">
            {DEFAULT_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-[#131052] border border-white/10 rounded-lg overflow-hidden transition hover:border-[#F5C63C]/35"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center gap-3 text-left"
                  >
                    <ChevronDown
                      className={`w-4 h-4 text-[#F5C63C] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                    <span className="text-xs sm:text-sm font-semibold text-white">
                      {faq.question}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-12 pb-4 text-xs text-white/75 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
