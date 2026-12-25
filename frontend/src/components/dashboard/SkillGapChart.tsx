'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend
} from 'recharts';
import { SkillGapItem } from '@/lib/mockData';
import { useAuth } from '@/context/AuthContext';
import { Target, BarChart2, Radio, Info } from 'lucide-react';

interface SkillGapChartProps {
  data: SkillGapItem[];
  targetRole: string;
}

const BENCHMARK_SCORES: { [key: string]: number } = {
  'Python': 85,
  'SQL': 80,
  'Machine Learning': 75,
  'Statistics': 75,
  'Power BI': 70,
  'React': 80,
  'Node.js': 75,
  'Data Structures': 85,
  'Git': 70,
  'Docker': 65
};

export const SkillGapChart: React.FC<SkillGapChartProps> = ({ data, targetRole }) => {
  const { user } = useAuth();
  const [chartType, setChartType] = useState<'radar' | 'bar'>('bar');

  const activeTargetRole = user?.target_role || targetRole;

  const verifiedUserSkills = (user?.skills ?? []).filter(
    (s) => s.demonstrated_score !== null && s.demonstrated_score !== undefined
  );

  const chartData: SkillGapItem[] =
    verifiedUserSkills.length > 0
      ? verifiedUserSkills.map((s) => ({
          skill: s.name,
          demonstrated: s.demonstrated_score as number,
          required: BENCHMARK_SCORES[s.name] || 75,
          category: s.category || 'Technical'
        }))
      : data;

  return (
    <div className="bg-white border border-[#E4E4EE] rounded-lg p-5 shadow-xs flex flex-col h-full">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E4E4EE]">
        <div>
          <h2 className="text-base font-bold text-[#0C0A3E] flex items-center gap-2">
            <Target className="w-4 h-4 text-[#0C0A3E]" />
            Skill Distribution &amp; Gap Analysis
          </h2>
          <p className="text-xs text-[#0C0A3E]/60 mt-0.5">
            Demonstrated skills vs benchmark for <span className="text-[#0C0A3E] font-bold">{activeTargetRole}</span>
          </p>
        </div>

        {chartData.length > 0 && (
          <div className="flex items-center bg-[#F7F7FA] p-1 rounded-md border border-[#E4E4EE]">
            <button
              type="button"
              onClick={() => setChartType('bar')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-bold transition ${
                chartType === 'bar'
                  ? 'bg-[#0C0A3E] text-[#F5C63C]'
                  : 'text-[#0C0A3E]/65 hover:text-[#0C0A3E]'
              }`}
            >
              <BarChart2 className="w-3.5 h-3.5" />
              Distribution
            </button>
            <button
              type="button"
              onClick={() => setChartType('radar')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-bold transition ${
                chartType === 'radar'
                  ? 'bg-[#0C0A3E] text-[#F5C63C]'
                  : 'text-[#0C0A3E]/65 hover:text-[#0C0A3E]'
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
              Radar
            </button>
          </div>
        )}
      </div>

      {/* Chart Container or Empty State */}
      {chartData.length === 0 ? (
        <div className="py-12 px-4 flex-1 flex flex-col items-center justify-center text-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#F5C63C]/20 text-[#0C0A3E] flex items-center justify-center">
            <BarChart2 className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-[#0C0A3E]">
              No verified trend data yet
            </h3>
            <p className="text-xs text-[#0C0A3E]/60 max-w-xs">
              Complete your first assessment to unlock progress trends and skill gap charts.
            </p>
          </div>
          <Link
            href="/app/assessments"
            className="mt-1 px-4 py-2 rounded-md bg-[#F5C63C] hover:bg-[#FFD24C] text-[#0C0A3E] text-xs font-bold transition"
          >
            Start Your First Assessment
          </Link>
        </div>
      ) : (
        <div className="w-full h-72 my-2 flex-1">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === 'radar' ? (
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={chartData}>
                <PolarGrid stroke="#E4E4EE" />
                <PolarAngleAxis
                  dataKey="skill"
                  tick={{ fill: '#0C0A3E', fontSize: 11, fontWeight: 600 }}
                />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#0C0A3E" tick={{ fontSize: 10 }} />
                <Radar
                  name="Demonstrated Score"
                  dataKey="demonstrated"
                  stroke="#0C0A3E"
                  fill="#0C0A3E"
                  fillOpacity={0.35}
                />
                <Radar
                  name="Required Benchmark"
                  dataKey="required"
                  stroke="#F5C63C"
                  fill="#F5C63C"
                  fillOpacity={0.35}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0C0A3E',
                    borderColor: '#F5C63C',
                    borderRadius: '8px',
                    color: '#FFFFFF',
                    fontSize: '12px'
                  }}
                />
                <Legend
                  wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }}
                  formatter={(value) => <span className="text-[#0C0A3E] font-semibold">{value}</span>}
                />
              </RadarChart>
            ) : (
              <BarChart data={chartData} margin={{ top: 20, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E4E4EE" />
                <XAxis
                  dataKey="skill"
                  stroke="#0C0A3E"
                  tick={{ fill: '#0C0A3E', fontSize: 10, fontWeight: 600 }}
                  interval={0}
                  angle={-18}
                  textAnchor="end"
                />
                <YAxis stroke="#0C0A3E" domain={[0, 100]} tick={{ fill: '#0C0A3E', fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0C0A3E',
                    borderColor: '#F5C63C',
                    borderRadius: '8px',
                    color: '#FFFFFF',
                    fontSize: '12px'
                  }}
                />
                <Legend
                  wrapperStyle={{ paddingTop: '5px', fontSize: '12px' }}
                  formatter={(value) => <span className="text-[#0C0A3E] font-semibold">{value}</span>}
                />
                <Bar dataKey="demonstrated" name="Demonstrated Score" fill="#0C0A3E" radius={[4, 4, 0, 0]} />
                <Bar dataKey="required" name="Required Benchmark" fill="#F5C63C" radius={[4, 4, 0, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      )}

      {/* Footer */}
      <div className="pt-3 border-t border-[#E4E4EE] flex items-center justify-between text-xs text-[#0C0A3E]/70">
        <div className="flex items-center gap-1.5 font-semibold">
          <Info className="w-3.5 h-3.5 text-[#D4A61E]" />
          <span>Active Target: {activeTargetRole} ({chartData.length} Verified Skills)</span>
        </div>
      </div>
    </div>
  );
};
