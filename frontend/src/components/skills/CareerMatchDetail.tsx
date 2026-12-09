'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  TargetRoleDetail,
  mockTargetRoles,
  PathwayStep,
} from '@/lib/skillsData';
import { TestimonialsAndFaq } from '@/components/shared/TestimonialsAndFaq';
import {
  Flag,
  Award,
  Star,
  BookOpen,
  Clock,
  Lightbulb,
  Check,
  Shield,
  Wrench,
  ArrowUpRight,
  Users,
  CheckCircle2,
} from 'lucide-react';

export const CareerMatchDetail: React.FC = () => {
  const searchParams = useSearchParams();
  const roleParam = searchParams.get('role');
  const initialRole =
    mockTargetRoles.find((r) => r.id === roleParam) ?? mockTargetRoles[0];

  const [selectedRoleId, setSelectedRoleId] = useState<string>(initialRole.id);
  const [completedMap, setCompletedMap] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    mockTargetRoles.forEach((role) => {
      role.learningPathway.forEach((step) => {
        if (step.completed) {
          initial[`${role.id}-${step.stepNumber}`] = true;
        }
      });
    });
    return initial;
  });
  const [enrolledRoleIds, setEnrolledRoleIds] = useState<string[]>([mockTargetRoles[0].id]);

  // Sync if URL query parameter changes via navbar/footer links
  const activeRoleId =
    roleParam && mockTargetRoles.some((r) => r.id === roleParam)
      ? roleParam
      : selectedRoleId;

  const selectedRole: TargetRoleDetail =
    mockTargetRoles.find((r) => r.id === activeRoleId) ?? mockTargetRoles[0];

  const pathway: PathwayStep[] = selectedRole.learningPathway.map((step) => ({
    ...step,
    completed: !!completedMap[`${selectedRole.id}-${step.stepNumber}`],
  }));

  const handleSelectRole = (role: TargetRoleDetail) => {
    setSelectedRoleId(role.id);
  };

  const togglePathwayStep = (stepNumber: number) => {
    const key = `${selectedRole.id}-${stepNumber}`;
    setCompletedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const getStepDestination = (step: PathwayStep): string => {
    if (step.resourceType === 'Assessment Quiz') {
      return `/app/assessments?skill=${encodeURIComponent(step.targetSkill)}`;
    }
    if (step.resourceType === 'Project Lab') {
      return '/app/coding?lang=python';
    }
    return `/app/skills`;
  };

  const handleEnroll = () => {
    if (!enrolledRoleIds.includes(selectedRole.id)) {
      setEnrolledRoleIds((prev) => [...prev, selectedRole.id]);
    }
    const el = document.getElementById('roadmap-levels');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const splitIndex = Math.max(1, Math.ceil(pathway.length / 2));
  const levelGroups = [
    {
      level: 1,
      title: 'Core Foundations & Practice',
      description: `Build a solid foundation in ${selectedRole.roleTitle} essentials, verified diagnostics, and hands-on lab benchmarks.`,
      steps: pathway.slice(0, splitIndex),
    },
    ...(pathway.slice(splitIndex).length > 0
      ? [
          {
            level: 2,
            title: 'Advanced Applied Readiness',
            description: `Master applied system workflows, capstone evaluations, and interview-grade problem solving for ${selectedRole.roleTitle}.`,
            steps: pathway.slice(splitIndex),
          },
        ]
      : []),
  ];

  const completedCount = pathway.filter((s) => s.completed).length;

  return (
    <div className="bg-[#0C0A3E] text-white">
      {/* Role Switcher Bar */}
      <div className="bg-[#070528] border-b border-white/10">
        <div className="max-w-[1160px] mx-auto px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold text-white/65">
            Select Career Roadmap:
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {mockTargetRoles.map((role) => {
              const active = role.id === selectedRole.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => handleSelectRole(role)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition flex items-center gap-2 ${
                    active
                      ? 'bg-[#F5C63C] text-[#0C0A3E]'
                      : 'bg-[#131052] text-white/80 border border-white/10 hover:border-[#F5C63C]/50'
                  }`}
                >
                  <span>{role.roleTitle}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded ${
                      active ? 'bg-[#0C0A3E] text-[#F5C63C]' : 'bg-white/10 text-[#F5C63C]'
                    }`}
                  >
                    {role.matchScore}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Full-Width Hero Banner */}
      <section className="bg-sf-grid-dark border-b border-white/10 py-10 px-6">
        <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider uppercase text-white/75">
              <Flag className="w-3.5 h-3.5 text-[#F5C63C]" />
              <span>{selectedRole.category} • {selectedRole.salaryRange}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {selectedRole.roleTitle}
            </h1>

            <p className="text-sm text-white/80 max-w-2xl leading-relaxed">
              {selectedRole.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#certification"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/10 border border-white/15 text-xs font-semibold text-white hover:border-[#F5C63C]/50 transition"
              >
                <Award className="w-3.5 h-3.5 text-[#F5C63C]" />
                Certification Available
              </a>

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F5C63C] text-[#0C0A3E] text-xs font-extrabold">
                <Star className="w-3.5 h-3.5 fill-[#0C0A3E]" />
                4.8 ({selectedRole.matchScore}% Match)
              </span>

              <Link
                href="/app/skills"
                className="text-xs font-semibold text-[#F5C63C] underline underline-offset-4 hover:text-[#FFD24C]"
              >
                {selectedRole.industryDemand} Industry Demand • View Skill Matrix
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#0C0A3E]/95 border border-white/15 rounded-xl p-5 shadow-2xl space-y-5">
            <div className="grid grid-cols-3 divide-x divide-white/15 text-center">
              <div className="px-2">
                <BookOpen className="w-4 h-4 text-[#F5C63C] mx-auto mb-1.5" />
                <p className="text-xs font-extrabold text-white">{pathway.length} Modules</p>
                <p className="text-[10px] text-white/55">Courses</p>
              </div>
              <div className="px-2">
                <Clock className="w-4 h-4 text-[#F5C63C] mx-auto mb-1.5" />
                <p className="text-xs font-extrabold text-white">14 Days</p>
                <p className="text-[10px] text-white/55">Duration</p>
              </div>
              <div className="px-2">
                <Lightbulb className="w-4 h-4 text-[#F5C63C] mx-auto mb-1.5" />
                <p className="text-xs font-extrabold text-white">{selectedRole.requiredSkills.length} Skills</p>
                <p className="text-[10px] text-white/55">Benchmarks</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleEnroll}
              className="w-full py-3 rounded-lg bg-[#F5C63C] hover:bg-[#FFD24C] text-[#0C0A3E] font-extrabold text-sm transition shadow-lg shadow-[#F5C63C]/20"
            >
              {enrolledRoleIds.includes(selectedRole.id)
                ? `Continue Roadmap (${completedCount}/${pathway.length})`
                : 'Start Roadmap Now'}
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-white/70">
              <Users className="w-3.5 h-3.5 text-[#F5C63C]" />
              <span>367,763 learners already enrolled</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Section: What you'll learn + Certificate Card */}
      <section className="max-w-[1160px] mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 bg-[#131052] border border-white/10 rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-[#F5C63C]" />
              What you&apos;ll learn &amp; Required Benchmarks
            </h2>
            <span className="text-xs font-semibold text-[#F5C63C]">
              {selectedRole.requiredSkills.filter((s) => s.status === 'Met').length} /{' '}
              {selectedRole.requiredSkills.length} Benchmarks Met
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {selectedRole.requiredSkills.map((skill) => (
              <Link
                key={skill.skillName}
                href={`/app/assessments?skill=${encodeURIComponent(skill.skillName)}`}
                className="p-3.5 rounded-lg bg-[#0C0A3E] border border-white/10 hover:border-[#F5C63C]/50 transition space-y-2 block"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#F5C63C] shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-white leading-snug">
                      {skill.skillName}
                    </span>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded shrink-0 ${
                      skill.status === 'Met'
                        ? 'bg-[#F5C63C] text-[#0C0A3E]'
                        : 'bg-white/10 text-white/80'
                    }`}
                  >
                    {skill.currentScore}% / {skill.requiredScore}%
                  </span>
                </div>

                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#F5C63C] rounded-full transition-all"
                    style={{ width: `${skill.currentScore}%` }}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Certificate Card */}
        <div
          id="certification"
          className="lg:col-span-4 bg-[#131052] border border-white/10 rounded-xl p-6 space-y-4"
        >
          <div className="bg-white text-[#0C0A3E] rounded-lg p-5 text-center space-y-2.5 shadow-md">
            <div className="w-10 h-10 rounded-full bg-[#F5C63C]/25 border border-[#F5C63C] flex items-center justify-center mx-auto">
              <Award className="w-5 h-5 text-[#0C0A3E]" />
            </div>
            <p className="text-xs font-extrabold text-[#0C0A3E]">
              Certificate on Completion
            </p>
            <div className="space-y-1.5 pt-1">
              <div className="h-2 w-3/4 mx-auto bg-[#0C0A3E]/10 rounded" />
              <div className="h-2 w-1/2 mx-auto bg-[#0C0A3E]/10 rounded" />
            </div>
            <div className="pt-3 flex items-center justify-between text-[10px] font-semibold text-[#0C0A3E]/55 border-t border-[#E4E4EE]">
              <span>SkillForge AI</span>
              <span>Verified Credential</span>
            </div>
          </div>

          <div className="space-y-1">
            <h3 className="text-sm font-bold text-white">Certification available</h3>
            <p className="text-xs text-white/65 leading-relaxed">
              On completing all modules in this {selectedRole.roleTitle} roadmap, you earn a verified completion certificate.
            </p>
          </div>
        </div>
      </section>

      {/* Level-by-Level Vertical Stepper Timeline */}
      <section id="roadmap-levels" className="max-w-[820px] mx-auto px-6 py-8 space-y-12">
        {levelGroups.map((group) => (
          <div key={group.level} className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="relative w-10 h-11 flex items-center justify-center shrink-0">
                <Shield className="w-10 h-11 text-[#F5C63C] fill-[#F5C63C]" />
                <span className="absolute text-sm font-black text-[#0C0A3E]">
                  {group.level}
                </span>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-[#F5C63C] uppercase tracking-wider">
                  Level {group.level}
                </p>
                <h2 className="text-lg font-extrabold text-white">{group.title}</h2>
                <p className="text-xs text-white/65 mt-1 leading-relaxed">
                  {group.description}
                </p>
              </div>
            </div>

            <div className="relative space-y-5">
              {group.steps.map((step, idx) => {
                const isLast = idx === group.steps.length - 1;
                const Icon = step.resourceType === 'Project Lab' ? Wrench : BookOpen;
                const destination = getStepDestination(step);
                return (
                  <div key={step.stepNumber} className="flex items-stretch gap-4 sm:gap-5">
                    <div className="flex flex-col items-center shrink-0 w-10">
                      <button
                        type="button"
                        onClick={() => togglePathwayStep(step.stepNumber)}
                        title={step.completed ? 'Mark incomplete' : 'Mark complete'}
                        className={`w-9 h-9 rounded-full flex items-center justify-center border-2 z-10 transition ${
                          step.completed
                            ? 'bg-[#F5C63C] border-[#F5C63C] text-[#0C0A3E]'
                            : 'bg-[#131052] border-[#F5C63C] text-[#F5C63C] hover:bg-[#F5C63C] hover:text-[#0C0A3E]'
                        }`}
                      >
                        {step.completed ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <Icon className="w-4 h-4" />
                        )}
                      </button>
                      {!isLast && (
                        <div className="w-7 flex-1 min-h-[28px] roadmap-chevron-track rounded-b my-1" />
                      )}
                    </div>

                    <div
                      className={`flex-1 bg-[#131052] border rounded-xl p-5 transition ${
                        step.completed
                          ? 'border-[#F5C63C]/50'
                          : 'border-white/10 hover:border-[#F5C63C]/35'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <Link href={destination} className="flex items-center gap-2 group">
                            <h3 className="text-sm sm:text-base font-bold text-[#F5C63C] group-hover:underline">
                              {step.title}
                            </h3>
                            <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-white/75 group-hover:bg-[#F5C63C] group-hover:text-[#0C0A3E] transition">
                              <ArrowUpRight className="w-3 h-3" />
                            </span>
                          </Link>
                          <p className="text-xs text-white/60 mt-1">
                            {step.resourceType} • {step.duration}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => togglePathwayStep(step.stepNumber)}
                            className={`px-3 py-1.5 rounded-md text-xs font-bold border transition ${
                              step.completed
                                ? 'bg-white/10 text-[#F5C63C] border-[#F5C63C]/40'
                                : 'bg-transparent text-white/70 border-white/20 hover:border-[#F5C63C]'
                            }`}
                          >
                            {step.completed ? 'Done ✓' : 'Mark Done'}
                          </button>
                          <Link
                            href={destination}
                            className="px-4 py-1.5 rounded-md text-xs font-extrabold bg-[#F5C63C] hover:bg-[#FFD24C] text-[#0C0A3E] transition"
                          >
                            Start
                          </Link>
                        </div>
                      </div>

                      <div className="mt-4 pt-4 border-t border-white/10 pl-3 border-l-2 border-l-white/15 space-y-2.5 ml-1">
                        <div className="flex items-center gap-2.5 text-xs text-white/85">
                          <span className="w-2 h-2 rounded-full bg-[#F5C63C] shrink-0" />
                          <span>Target Skill: {step.targetSkill}</span>
                        </div>
                        <div className="flex items-start gap-2.5 text-xs text-white/70">
                          <span className="w-2 h-2 rounded-full bg-white/30 shrink-0 mt-1.5" />
                          <span className="leading-relaxed">{step.description}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      <TestimonialsAndFaq dark />
    </div>
  );
};
