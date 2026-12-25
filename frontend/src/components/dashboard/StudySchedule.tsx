'use client';

import React, { useState } from 'react';
import { Calendar, CheckCircle2, Clock, Sparkles, BookOpen, Code, FileText, Check } from 'lucide-react';
import { ScheduleItem } from '@/lib/mockData';
import { useAuth } from '@/context/AuthContext';

interface StudyScheduleProps {
  initialItems: ScheduleItem[];
}

export const StudySchedule: React.FC<StudyScheduleProps> = ({ initialItems }) => {
  const { user } = useAuth();
  const [completedIds, setCompletedIds] = useState<Record<string, boolean>>(() => {
    const map: Record<string, boolean> = {};
    initialItems.forEach((i) => {
      if (i.completed) map[i.id] = true;
    });
    return map;
  });

  const userStudyHours = user?.study_hours;
  const studyHours = userStudyHours || 2;

  const items: ScheduleItem[] = initialItems.map((i) => ({
    ...i,
    completed: !!completedIds[i.id]
  }));

  const toggleTask = (id: string) => {
    setCompletedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = items.filter((i) => i.completed).length;
  const progressPercent = items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0;

  const getTypeIcon = (type: ScheduleItem['type']) => {
    switch (type) {
      case 'coding':
        return <Code className="w-3.5 h-3.5 text-[#0C0A3E]" />;
      case 'assessment':
        return <CheckCircle2 className="w-3.5 h-3.5 text-[#0C0A3E]" />;
      case 'reading':
        return <BookOpen className="w-3.5 h-3.5 text-[#0C0A3E]" />;
      case 'project':
        return <FileText className="w-3.5 h-3.5 text-[#0C0A3E]" />;
    }
  };

  return (
    <div className="bg-white border border-[#E4E4EE] rounded-lg p-5 shadow-xs flex flex-col h-full">
      {/* Title & Progress Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#E4E4EE]">
        <div>
          <h2 className="text-base font-bold text-[#0C0A3E] flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#0C0A3E]" />
            Adaptive Study Schedule ({studyHours} Hours / Day)
          </h2>
          <p className="text-xs text-[#0C0A3E]/60 mt-0.5">
            Daily tasks tailored to your {studyHours}h study commitment
          </p>
        </div>

        <div className="text-right">
          <span className="text-xs font-bold text-[#0C0A3E]">
            {completedCount} / {items.length} Completed
          </span>
          <div className="w-24 bg-[#F7F7FA] h-2 rounded-full mt-1 border border-[#E4E4EE] overflow-hidden">
            <div
              className="bg-[#F5C63C] h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Checklist or Empty State */}
      {items.length === 0 ? (
        <div className="py-12 px-4 flex-1 flex flex-col items-center justify-center text-center gap-2">
          <div className="w-12 h-12 rounded-xl bg-[#F5C63C]/20 text-[#0C0A3E] flex items-center justify-center">
            <Calendar className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-[#0C0A3E]">
            No study tasks scheduled yet
          </h3>
          <p className="text-xs text-[#0C0A3E]/60 max-w-xs">
            Complete your first assessment to generate a personalized study schedule for your {studyHours}h daily goal.
          </p>
        </div>
      ) : (
        <div className="py-4 space-y-2.5 flex-1 overflow-y-auto max-h-[340px] pr-1">
          {items.map((item) => (
          <div
            key={item.id}
            onClick={() => toggleTask(item.id)}
            className={`group p-3.5 rounded-lg border transition-all duration-150 cursor-pointer flex items-center justify-between gap-3 ${
              item.completed
                ? 'bg-[#F7F7FA] border-[#E4E4EE] opacity-65'
                : 'bg-white border-[#E4E4EE] hover:border-[#0C0A3E]/40'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                className={`w-5 h-5 rounded flex items-center justify-center transition-all shrink-0 ${
                  item.completed
                    ? 'bg-[#F5C63C] text-[#0C0A3E] font-bold'
                    : 'border border-[#0C0A3E]/35 group-hover:border-[#0C0A3E] text-transparent'
                }`}
              >
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </button>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-extrabold text-[#0C0A3E] uppercase tracking-wide">
                    {item.day}
                  </span>
                  <span className="text-[10px] text-[#0C0A3E] font-semibold px-2 py-0.5 bg-[#F5C63C]/20 rounded flex items-center gap-1">
                    {getTypeIcon(item.type)}
                    {item.skillDomain}
                  </span>
                </div>
                <p
                  className={`text-xs sm:text-sm font-semibold mt-0.5 truncate ${
                    item.completed ? 'line-through text-[#0C0A3E]/50' : 'text-[#0C0A3E]'
                  }`}
                >
                  {item.title}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#0C0A3E]/70 bg-[#F7F7FA] px-2.5 py-1 rounded border border-[#E4E4EE] shrink-0">
              <Clock className="w-3 h-3 text-[#0C0A3E]/60" />
              <span>{item.estimatedMinutes} mins</span>
            </div>
          </div>
        ))}
        </div>
      )}

      {/* Footer */}
      <div className="pt-3 border-t border-[#E4E4EE] flex items-center justify-between text-xs">
        <span className="text-[#0C0A3E]/65 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-[#D4A61E]" />
          Schedule dynamically tailored to your study hours
        </span>
        <button
          type="button"
          onClick={() => setCompletedIds({})}
          className="text-[#0C0A3E] font-semibold hover:underline"
        >
          Reset Tasks
        </button>
      </div>
    </div>
  );
};
