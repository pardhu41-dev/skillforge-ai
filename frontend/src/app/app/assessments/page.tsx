'use client';

import React, { Suspense } from 'react';
import { AdaptiveQuiz } from '@/components/assessment/AdaptiveQuiz';

export default function AssessmentsPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-white border border-[#E4E4EE] rounded-lg p-8 text-center text-xs font-semibold text-[#0C0A3E]/70">
          Loading diagnostic assessment...
        </div>
      }
    >
      <AdaptiveQuiz />
    </Suspense>
  );
}
