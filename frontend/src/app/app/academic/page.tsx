'use client';

import { useAuth } from '@/context/AuthContext';
import { GraduationCap, BookOpen, Award, CheckCircle2 } from 'lucide-react';

export default function AcademicPage() {
  const { student } = useAuth();
  const branch = student?.branch || '—';
  const semester = student?.semester ? String(student.semester) : '—';
  const cgpa = student?.cgpa !== undefined && student?.cgpa !== null ? student.cgpa : '—';
  const college = student?.college || '—';

  const semesterRecords = [
    { sem: `Current (${semester})`, sgpa: String(cgpa), status: 'Self-Reported' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#E4E4EE] rounded-lg p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-[#0C0A3E] text-[#F5C63C] flex items-center justify-center shrink-0">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#0C0A3E]">
              Academic Performance &amp; Cohort Reports
            </h2>
            <p className="text-xs text-[#0C0A3E]/65 mt-0.5">
              {college} • {branch} • Semester {semester} • CGPA: <strong className="text-[#0C0A3E]">{cgpa}</strong>
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#F5C63C] text-[#0C0A3E] text-xs font-extrabold self-start sm:self-auto">
          <Award className="w-4 h-4" />
          Registration Data
        </span>
      </div>

      <div className="bg-white border border-[#E4E4EE] rounded-lg p-5 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-[#0C0A3E] flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#0C0A3E]" />
          Semester Record
        </h3>

        <div className="overflow-x-auto border border-[#E4E4EE] rounded-md">
          <table className="w-full text-left text-xs text-[#0C0A3E]">
            <thead>
              <tr className="bg-[#F7F7FA] border-b border-[#E4E4EE] text-[#0C0A3E]/70 font-semibold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Term</th>
                <th className="py-3 px-4">CGPA</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E4EE]">
              {semesterRecords.map((rec) => (
                <tr key={rec.sem} className="hover:bg-[#F7F7FA]/80">
                  <td className="py-3.5 px-4 font-semibold">{rec.sem}</td>
                  <td className="py-3.5 px-4 font-extrabold">{rec.sgpa}</td>
                  <td className="py-3.5 px-4 text-right">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded bg-[#F5C63C]/25 text-[#0C0A3E]">
                      <CheckCircle2 className="w-3 h-3" />
                      {rec.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-[#0C0A3E]/60">
          No historical semester transcripts uploaded yet. Past semester records will appear here once synced.
        </p>
      </div>
    </div>
  );
}
