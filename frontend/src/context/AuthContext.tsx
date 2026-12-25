'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api/v1';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface StudentSkillItem {
  name: string;
  category: string;
  self_declared: number;
  demonstrated_score: number | null;
  status: string;
}

export interface StudentAssessmentRecord {
  id: string;
  topic: string;
  category: string;
  score: number;
  confidence: 'High' | 'Medium' | 'Low';
  timestamp: string;
  evidenceType: string;
}

export interface StudentSubmissionRecord {
  id: string;
  problem_title: string;
  language: string;
  status: string;
  timestamp: string;
}

export interface StudentInterviewRecord {
  id: string;
  role_title: string;
  overall_score: number;
  timestamp: string;
}

export interface StudentProfile {
  id: number;
  email: string;
  name?: string;
  full_name: string;
  college?: string;
  branch: string;
  semester?: string | number;
  cgpa: number;
  target_role?: string;
  study_hours?: number;
  xp: number;
  streak_days: number;
  assessments_completed?: number;
  assessments?: StudentAssessmentRecord[];
  submissions?: StudentSubmissionRecord[];
  interviews?: StudentInterviewRecord[];
  level: string;
  onboarding_complete?: boolean;
  skills?: StudentSkillItem[];
}

// Keep legacy export name for compatibility
export type StudentAuthProfile = StudentProfile;

export interface OnboardingPayload {
  email: string;
  temp_token: string;
  name: string;
  college: string;
  branch: string;
  semester: string;
  cgpa: number;
  target_role: string;
  study_hours: number;
  skills: { name: string; category: string; level: string }[];
}

interface AuthContextType {
  student: StudentProfile | null;
  /** @deprecated use student */
  user: StudentProfile | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  // Core auth actions
  sendOtp: (email: string) => Promise<{ success: boolean; message: string }>;
  verifyOtp: (
    email: string,
    otp: string
  ) => Promise<
    | { success: true; registered: true; student: StudentProfile }
    | { success: true; registered: false; tempToken: string; email: string }
    | { success: false; message: string }
  >;
  completeOnboarding: (payload: OnboardingPayload) => Promise<{ success: boolean; message: string }>;
  login: (token: string, student: StudentProfile) => void;
  logout: () => void;
  refreshProfile: () => Promise<void>;
  // Legacy helpers
  registerStudent: (payload: unknown) => Promise<{ success: boolean; message: string }>;
  demoLogin: () => void;
}

const DEMO_TOKEN = 'demo_jwt_token_saradhi';

const DEFAULT_DEMO_STUDENT: StudentProfile = {
  id: 1,
  email: 'saradhi@skillforge.ai',
  full_name: 'G. P. P. Saradhi',
  name: 'G. P. P. Saradhi',
  college: 'Vasireddy Venkatadri Institute of Technology, Nambur',
  branch: 'B.Tech AI & DS',
  semester: '4-1',
  cgpa: 8.8,
  target_role: 'Machine Learning Engineer',
  study_hours: 3,
  xp: 1250,
  streak_days: 5,
  level: 'Level 4 - Advanced Apprentice',
  onboarding_complete: true,
  skills: [
    { name: 'Python', category: 'Programming', self_declared: 80, demonstrated_score: 85, status: 'Verified' },
    { name: 'SQL', category: 'Database', self_declared: 70, demonstrated_score: 75, status: 'Developing' },
    { name: 'Statistics', category: 'Mathematics', self_declared: 60, demonstrated_score: 65, status: 'Developing' },
    { name: 'Machine Learning', category: 'AI / ML', self_declared: 60, demonstrated_score: 60, status: 'Developing' },
    { name: 'Power BI', category: 'Analytics', self_declared: 50, demonstrated_score: 50, status: 'Priority Gap' },
  ],
};

// ─── Context ──────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null);
  const [student, setStudent] = useState<StudentProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // ── Hydrate from localStorage on mount ───────────────────────────────────
  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);

    async function hydrate() {
      try {
        const savedToken = localStorage.getItem('skillforge_token');
        const savedUserRaw = localStorage.getItem('skillforge_user');

        if (!savedToken) {
          if (active) setIsLoading(false);
          return;
        }

        // Demo session: hydrate immediately without requiring backend server
        if (savedToken === DEMO_TOKEN) {
          let parsedUser = DEFAULT_DEMO_STUDENT;
          if (savedUserRaw) {
            try {
              parsedUser = JSON.parse(savedUserRaw) as StudentProfile;
            } catch {
              parsedUser = DEFAULT_DEMO_STUDENT;
            }
          }
          if (active) {
            setToken(savedToken);
            setStudent(parsedUser);
            setIsLoading(false);
          }
          return;
        }

        const r = await fetch(`${API_BASE}/auth/me`, {
          headers: { Authorization: `Bearer ${savedToken}` },
          signal: controller.signal,
        });
        if (r.status === 401 || r.status === 404) {
          // Stale or wiped user session — force clean sign-out
          localStorage.removeItem('skillforge_token');
          localStorage.removeItem('skillforge_user');
          if (active) {
            setToken(null);
            setStudent(null);
          }
          return;
        }
        if (!r.ok) throw new Error('Auth check failed');
        const data = await r.json();
        if (active) {
          setToken(savedToken);
          setStudent(data.student);
          localStorage.setItem('skillforge_user', JSON.stringify(data.student));
        }
      } catch {
        // Only clear session if there is no cached profile; if offline keep nothing stale from 401
        const savedToken = localStorage.getItem('skillforge_token');
        const savedUserRaw = localStorage.getItem('skillforge_user');
        if (savedToken && savedUserRaw) {
          try {
            const parsed = JSON.parse(savedUserRaw) as StudentProfile;
            if (active) {
              setToken(savedToken);
              setStudent(parsed);
            }
          } catch {
            localStorage.removeItem('skillforge_token');
            localStorage.removeItem('skillforge_user');
          }
        } else {
          localStorage.removeItem('skillforge_token');
          localStorage.removeItem('skillforge_user');
        }
      } finally {
        clearTimeout(timeoutId);
        if (active) setIsLoading(false);
      }
    }

    hydrate();
    return () => {
      active = false;
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  // ── Helpers ──────────────────────────────────────────────────────────────

  const login = useCallback((authToken: string, studentProfile: StudentProfile) => {
    setToken(authToken);
    setStudent(studentProfile);
    localStorage.setItem('skillforge_token', authToken);
    localStorage.setItem('skillforge_user', JSON.stringify(studentProfile));
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setStudent(null);
    localStorage.removeItem('skillforge_token');
    localStorage.removeItem('skillforge_user');
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!token || token === DEMO_TOKEN) return;
    try {
      const res = await fetch(`${API_BASE}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setStudent(data.student);
        localStorage.setItem('skillforge_user', JSON.stringify(data.student));
      }
    } catch {
      // silent
    }
  }, [token]);

  // ── Auth actions ─────────────────────────────────────────────────────────

  const sendOtp = async (email: string): Promise<{ success: boolean; message: string }> => {
    try {
      const normalizedEmail = email.trim().toLowerCase();
      const res = await fetch(`${API_BASE}/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: normalizedEmail }),
      });
      if (res.ok) {
        const data = await res.json();
        return { success: true, message: data.message || 'OTP sent to your email' };
      }
      let detail = 'Failed to send OTP';
      try {
        const err = await res.json();
        detail = err.detail || detail;
      } catch {
        // non-JSON response
      }
      return { success: false, message: detail };
    } catch {
      return { success: false, message: 'Unable to connect to authentication server on port 8000.' };
    }
  };

  const verifyOtp = async (email: string, otp: string) => {
    try {
      const normalizedEmail = email.trim().toLowerCase();
      const normalizedOtp = otp.replace(/\D/g, '').trim();
      const res = await fetch(`${API_BASE}/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: normalizedEmail, otp: normalizedOtp }),
      });
      if (!res.ok) {
        let detail = 'Invalid OTP';
        try {
          const err = await res.json();
          detail = err.detail || detail;
        } catch {
          // non-JSON response
        }
        return { success: false as const, message: detail };
      }
      const data = await res.json();
      if (data.registered) {
        login(data.access_token, data.student as StudentProfile);
        return { success: true as const, registered: true as const, student: data.student as StudentProfile };
      } else {
        return {
          success: true as const,
          registered: false as const,
          tempToken: data.temp_token as string,
          email: data.email as string,
        };
      }
    } catch {
      return { success: false as const, message: 'Unable to connect to authentication server on port 8000.' };
    }
  };

  const completeOnboarding = async (payload: OnboardingPayload): Promise<{ success: boolean; message: string }> => {
    try {
      const res = await fetch(`${API_BASE}/auth/complete-onboarding`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const data = await res.json();
        login(data.access_token, data.student as StudentProfile);
        return { success: true, message: 'Onboarding complete!' };
      }
      const err = await res.json();
      return { success: false, message: err.detail || 'Onboarding failed' };
    } catch {
      return { success: false, message: 'Unable to connect to server.' };
    }
  };

  // ── Legacy: registerStudent ───────────────────────────────────────────────

  const registerStudent = async (payload: unknown): Promise<{ success: boolean; message: string }> => {
    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const data = await res.json();
        login(data.access_token, data.student as StudentProfile);
        return { success: true, message: 'Registration completed successfully' };
      }
      const err = await res.json();
      return { success: false, message: err.detail || 'Registration failed' };
    } catch {
      return { success: false, message: 'Unable to connect to registration server' };
    }
  };

  // ── Legacy: demoLogin ────────────────────────────────────────────────────

  const demoLogin = useCallback(() => {
    login(DEMO_TOKEN, DEFAULT_DEMO_STUDENT);
  }, [login]);

  return (
    <AuthContext.Provider
      value={{
        student,
        user: student, // legacy alias
        token,
        isAuthenticated: !!student && !!token,
        isLoading,
        sendOtp,
        verifyOtp,
        completeOnboarding,
        login,
        logout,
        refreshProfile,
        registerStudent,
        demoLogin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
