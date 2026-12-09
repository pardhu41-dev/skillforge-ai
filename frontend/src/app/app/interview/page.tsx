'use client';

import { MockInterviewRoom } from '@/components/interview/MockInterviewRoom';
import { VoiceMentor } from '@/components/mentor/VoiceMentor';

export default function InterviewPage() {
  return (
    <div className="space-y-8">
      <MockInterviewRoom />
      <VoiceMentor />
    </div>
  );
}
