'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { TopNavbar } from '@/components/layout/TopNavbar';
import {
  Sparkles,
  Mail,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  KeyRound,
  Zap,
  Clock,
  ChevronLeft,
  Shield,
} from 'lucide-react';

export default function AuthPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading, sendOtp, verifyOtp, demoLogin } = useAuth();

  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState('');
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resendTimer, setResendTimer] = useState(60);

  const digitRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace('/app/dashboard');
    }
  }, [isAuthenticated, isLoading, router]);

  useEffect(() => {
    if (step !== 2 || resendTimer <= 0) return;
    const t = setInterval(() => setResendTimer((p) => p - 1), 1000);
    return () => clearInterval(t);
  }, [step, resendTimer]);

  if (isLoading || isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0C0A3E] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#F5C63C] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanedEmail = email.trim().toLowerCase();
    if (!cleanedEmail || !cleanedEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setEmail(cleanedEmail);
    setLoading(true);
    setError(null);
    const result = await sendOtp(cleanedEmail);
    setLoading(false);
    if (result.success) {
      setStep(2);
      setResendTimer(60);
      setTimeout(() => digitRefs.current[0]?.focus(), 150);
    } else {
      setError(result.message);
    }
  };

  const handleDigitChange = (idx: number, value: string) => {
    setError(null);
    const digitsOnly = value.replace(/\D/g, '');
    if (digitsOnly.length > 1) {
      const pasted = digitsOnly.slice(0, 6).split('');
      const updated = [...otpDigits];
      if (pasted.length === 6) {
        setOtpDigits(pasted);
        digitRefs.current[5]?.focus();
        return;
      }
      pasted.forEach((d, offset) => {
        if (idx + offset < 6) updated[idx + offset] = d;
      });
      setOtpDigits(updated);
      const nextFocus = Math.min(idx + pasted.length, 5);
      digitRefs.current[nextFocus]?.focus();
      return;
    }
    const digit = digitsOnly.slice(-1);
    const updated = [...otpDigits];
    updated[idx] = digit;
    setOtpDigits(updated);
    if (digit && idx < 5) digitRefs.current[idx + 1]?.focus();
  };

  const handlePasteOtp = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pastedText = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pastedText) return;
    e.preventDefault();
    setError(null);
    const chars = pastedText.split('');
    const updated = ['', '', '', '', '', ''].map((_, i) => chars[i] ?? otpDigits[i] ?? '');
    setOtpDigits(updated);
    digitRefs.current[Math.min(chars.length - 1, 5)]?.focus();
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[idx] && idx > 0) {
      digitRefs.current[idx - 1]?.focus();
    }
  };

  const handleVerifyOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const entered = otpDigits.join('').replace(/\D/g, '');
    if (entered.length < 6) {
      setError('Please enter all 6 digits.');
      return;
    }
    setLoading(true);
    setError(null);
    const result = await verifyOtp(email.trim().toLowerCase(), entered);
    setLoading(false);
    if (!result.success) {
      setError((result as { success: false; message: string }).message);
      return;
    }
    if (result.registered) {
      router.replace('/app/dashboard');
    } else {
      sessionStorage.setItem('sf_temp_token', result.tempToken);
      sessionStorage.setItem('sf_temp_email', result.email);
      router.replace('/onboarding');
    }
  };

  const handleDemo = () => {
    demoLogin();
    router.replace('/app/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0C0A3E] text-white">
      <TopNavbar variant="dark" />

      <div className="flex-1 bg-sf-grid-dark flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#0C0A3E] border border-[#F5C63C]/25 rounded-2xl p-8 shadow-2xl space-y-6">
          {/* Brand */}
          <div className="text-center space-y-3">
            <div className="w-14 h-14 rounded-xl bg-[#F5C63C] mx-auto flex items-center justify-center relative shadow-lg">
              <Sparkles className="w-7 h-7 text-[#0C0A3E]" />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#0C0A3E] border-2 border-[#F5C63C] flex items-center justify-center">
                <Shield className="w-2.5 h-2.5 text-[#F5C63C]" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-black text-white tracking-tight">
                SkillForge <span className="text-[#F5C63C]">AI</span>
              </h1>
              <p className="text-xs text-white/65 mt-1">
                {step === 1
                  ? 'Career Intelligence Platform — Secure Sign In'
                  : `Verification code sent to ${email}`}
              </p>
            </div>
          </div>

          {/* Step indicator */}
          <div className="flex items-center gap-2">
            {[1, 2].map((s) => (
              <div
                key={s}
                className={`flex-1 h-1 rounded-full transition-all duration-300 ${
                  s <= step ? 'bg-[#F5C63C]' : 'bg-white/15'
                }`}
              />
            ))}
          </div>

          {/* Step 1: Email */}
          {step === 1 && (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/90 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#F5C63C]" />
                  Student Email Address
                </label>
                <input
                  id="auth-email"
                  type="email"
                  required
                  autoFocus
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@university.edu"
                  className="w-full bg-[#070528] border border-white/20 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#F5C63C] transition"
                />
              </div>

              {error && (
                <div className="p-3 bg-rose-500/15 border border-rose-400/35 rounded-lg text-rose-200 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}

              <button
                id="auth-send-otp"
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-lg bg-[#F5C63C] hover:bg-[#FFD24C] text-[#0C0A3E] font-extrabold text-sm shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2 group"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-[#0C0A3E]/30 border-t-[#0C0A3E] rounded-full animate-spin" />
                    Sending OTP...
                  </>
                ) : (
                  <>
                    <span>Continue with Email</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
              </button>

              <div className="pt-3 border-t border-white/10 text-center space-y-2">
                <button
                  id="auth-demo-login"
                  type="button"
                  onClick={handleDemo}
                  className="w-full py-2.5 rounded-lg bg-[#131052] hover:bg-[#191566] border border-[#F5C63C]/40 text-[#F5C63C] text-xs font-bold transition flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4 text-[#F5C63C] fill-[#F5C63C]" />
                  Quick Demo Sign In (Saradhi)
                </button>
                <Link
                  href="/"
                  className="inline-block text-[11px] text-white/60 hover:text-[#F5C63C] transition"
                >
                  ← Back to Home
                </Link>
              </div>
            </form>
          )}

          {/* Step 2: OTP */}
          {step === 2 && (
            <form onSubmit={handleVerifyOtp} className="space-y-5">
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setError(null);
                  setOtpDigits(['', '', '', '', '', '']);
                }}
                className="text-xs text-white/70 hover:text-[#F5C63C] flex items-center gap-1 font-medium transition"
              >
                <ChevronLeft className="w-4 h-4" />
                Change Email
              </button>

              <div className="space-y-3">
                <label className="text-xs font-bold text-white/90 flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-[#F5C63C]" />
                  Enter 6-Digit Verification Code
                </label>
                <div className="flex items-center justify-between gap-2">
                  {otpDigits.map((digit, idx) => (
                    <input
                      key={idx}
                      id={`otp-digit-${idx}`}
                      ref={(el) => {
                        digitRefs.current[idx] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={digit}
                      onChange={(e) => handleDigitChange(idx, e.target.value)}
                      onPaste={handlePasteOtp}
                      onKeyDown={(e) => handleKeyDown(idx, e)}
                      className={`w-12 h-14 bg-[#070528] border rounded-lg text-center text-xl font-bold font-mono text-white focus:outline-none transition ${
                        digit
                          ? 'border-[#F5C63C] ring-1 ring-[#F5C63C]/40'
                          : 'border-white/20 focus:border-[#F5C63C]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {error && (
                <div className="p-3 bg-rose-500/15 border border-rose-400/35 rounded-lg text-rose-200 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}

              <button
                id="auth-verify-otp"
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-lg bg-[#F5C63C] hover:bg-[#FFD24C] text-[#0C0A3E] font-extrabold text-sm shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-[#0C0A3E]/30 border-t-[#0C0A3E] rounded-full animate-spin" />
                    Verifying...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Verify Code
                  </>
                )}
              </button>

              <div className="flex items-center justify-between text-xs text-white/65 pt-2 border-t border-white/10">
                <span className="flex items-center gap-1.5 font-mono">
                  <Clock className="w-3.5 h-3.5 text-[#F5C63C]" />
                  {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Ready to resend'}
                </span>
                <button
                  type="button"
                  disabled={resendTimer > 0 || loading}
                  onClick={() => handleSendOtp()}
                  className="text-[#F5C63C] hover:underline font-bold disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                  Resend OTP
                </button>
              </div>
            </form>
          )}

          <p className="text-center text-[11px] text-white/50">
            By continuing, you agree to SkillForge AI&apos;s Terms &amp; Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
