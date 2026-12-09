'use client';

import React, { Suspense } from 'react';
import { CareerMatchDetail } from '@/components/skills/CareerMatchDetail';

export default function CareerPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] bg-[#0C0A3E] flex items-center justify-center text-white/75 text-xs font-semibold">
          Loading career roadmap...
        </div>
      }
    >
      <CareerMatchDetail />
    </Suspense>
  );
}
