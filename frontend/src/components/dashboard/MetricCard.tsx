'use client';

import React from 'react';
import { Target, Award, Flame, GraduationCap, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { MetricData } from '@/lib/mockData';

interface MetricCardProps {
  data: MetricData;
}

const iconMap = {
  Target: Target,
  Award: Award,
  Flame: Flame,
  GraduationCap: GraduationCap
};

export const MetricCard: React.FC<MetricCardProps> = ({ data }) => {
  const IconComponent = iconMap[data.iconName as keyof typeof iconMap] || Target;

  return (
    <div className="bg-white border border-[#E4E4EE] rounded-lg p-5 hover:border-[#0C0A3E]/30 transition-all duration-200 shadow-xs relative overflow-hidden group">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C0A3E]/60 mb-1">
            {data.title}
          </p>
          <h3 className="text-3xl font-extrabold tracking-tight text-[#0C0A3E] mt-1">
            {data.value}
          </h3>
        </div>

        <div className="w-11 h-11 rounded-lg bg-[#0C0A3E] flex items-center justify-center text-[#F5C63C] shadow-xs">
          <IconComponent className="w-5 h-5" />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#E4E4EE]">
        <span className="text-xs text-[#0C0A3E]/65 font-medium">
          {data.subtext}
        </span>
        <div className="flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded bg-[#F5C63C]/25 text-[#0C0A3E]">
          {data.trend === 'up' && <TrendingUp className="w-3 h-3" />}
          {data.trend === 'down' && <TrendingDown className="w-3 h-3" />}
          {data.trend === 'neutral' && <Minus className="w-3 h-3" />}
          <span>{data.trendValue}</span>
        </div>
      </div>
    </div>
  );
};
