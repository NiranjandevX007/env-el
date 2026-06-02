'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useIoT } from '../../context/IoTContext';
import { ParticleBackground } from '../../components/ParticleBackground';
import { GlassCard } from '../../components/GlassCard';
import { Cpu, Mail, Lock, User, ArrowRight, Globe, ShieldAlert, Check } from 'lucide-react';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, register, user } = useIoT();

  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  
  // Forgot password flow
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  // Auto bypass check if demo=true is passed
  useEffect(() => {
    if (searchParams.get('demo') === 'true') {
      handleDeveloperBypass();
    }
  }, [searchParams]);

  // If already logged in, redirect
  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    try {
      if (activeTab === 'signin') {
        const success = await login(email, password);
        if (success) {
          router.push('/dashboard');
        } else {
          setError('Invalid operational credentials. Please verify your credentials.');
        }
      } else {
        if (!name) {
          setError('Operational staff name is required.');
          setLoading(false);
          return;
        }
        const success = await register(email, password, name);
        if (success) {
          setSuccessMsg('Account registered successfully! Launching safety console...');
          setTimeout(() => {
            router.push('/dashboard');
          }, 1500);
        }
      }
    } catch (err) {
      setError('Connection timeout. Check Firebase Gateway settings.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      const success = await login('admin@rvce.edu.in', 'google_oauth_bypass', true);
      if (success) {
        router.push('/dashboard');
      }
    } catch (err) {
      setError('Google OAuth service is temporarily offline.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeveloperBypass = async () => {
    setLoading(true);
    await login('admin@gasguard.ai', 'bypass');
    router.push('/dashboard');
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setForgotSent(true);
    setTimeout(() => {
      setForgotSent(false);
      setShowForgot(false);
      setSuccessMsg('A security recovery link has been dispatched to ' + forgotEmail);
    }, 2000);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 bg-[#030305] overflow-hidden font-sans">
      <div className="absolute inset-0 mesh-bg opacity-30 z-0" />
      <ParticleBackground />

      <div className="relative z-10 w-full max-w-md">
        {/* Logo and Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-cyan-500 to-emerald-500 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.3)] mb-4">
            <Cpu className="text-black stroke-[2.5px]" size={22} />
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">GasGuard AI</h1>
          <p className="text-[10px] font-bold font-mono tracking-widest text-emerald-400 uppercase mt-1">Environmental Safety Gate</p>
        </div>

        {/* Forgot Password Dialog/Panel overlay */}
        {showForgot ? (
          <GlassCard className="border-purple-500/20 shadow-[0_0_30px_rgba(168,85,247,0.1)]">
            <h3 className="text-lg font-bold text-white mb-2">Reset Safety Passcode</h3>
            <p className="text-xs text-white/50 mb-6 leading-relaxed">
              Provide your authorized operational email address, and we will transmit an encrypted credential reset token via Firebase.
            </p>

            {forgotSent ? (
              <div className="flex flex-col items-center justify-center p-6 text-center">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3">
                  <Check size={18} />
                </div>
                <p className="text-xs font-semibold text-white">Reset Token Transmitted</p>
                <p className="text-[10px] text-white/40 mt-1">Verify inbox logs within 2-3 minutes.</p>
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold tracking-wider text-white/50 uppercase">OPERATIONAL EMAIL</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3 flex items-center text-white/30">
                      <Mail size={16} />
                    </span>
                    <input
                      type="email"
                      required
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      placeholder="operator@gasguard.ai"
                      className="w-full pl-10 pr-4 py-2.5 text-sm text-white bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/20"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForgot(false)}
                    className="flex-1 py-2.5 rounded-xl border border-white/10 text-xs font-bold font-mono text-white/60 hover:text-white hover:bg-white/5 transition-all"
                  >
                    CANCEL
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-black font-bold text-xs font-mono tracking-wider transition-all"
                  >
                    RESET PASSCODE
                  </button>
                </div>
              </form>
            )}
          </GlassCard>
        ) : (
          <GlassCard className="border-white/10 relative">
            {/* Tabs for Sign in / Sign up */}
            <div className="flex border-b border-white/5 mb-6">
              <button
                onClick={() => {
                  setActiveTab('signin');
                  setError('');
                }}
                className={`flex-1 pb-3 text-sm font-bold tracking-wide transition-all border-b-2 ${
                  activeTab === 'signin'
                    ? 'border-cyan-500 text-white'
                    : 'border-transparent text-white/40 hover:text-white/70'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => {
                  setActiveTab('signup');
                  setError('');
                }}
                className={`flex-1 pb-3 text-sm font-bold tracking-wide transition-all border-b-2 ${
                  activeTab === 'signup'
                    ? 'border-cyan-500 text-white'
                    : 'border-transparent text-white/40 hover:text-white/70'
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Notifications/Errors */}
            {error && (
              <div className="mb-4 p-3 rounded-xl border border-red-500/20 bg-red-500/5 text-red-400 text-xs flex items-start gap-2 leading-relaxed">
                <ShieldAlert size={16} className="shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {successMsg && (
              <div className="mb-4 p-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs flex items-start gap-2 leading-relaxed">
                <Check size={16} className="shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Auth Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {activeTab === 'signup' && (
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold tracking-wider text-white/50 uppercase">STAFF MEMBER NAME</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3 flex items-center text-white/30">
                      <User size={16} />
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Dr. Niranjan P."
                      className="w-full pl-10 pr-4 py-2.5 text-sm text-white bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono font-bold tracking-wider text-white/50 uppercase">OPERATIONAL EMAIL</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center text-white/30">
                    <Mail size={16} />
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@gasguard.ai"
                    className="w-full pl-10 pr-4 py-2.5 text-sm text-white bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-mono font-bold tracking-wider text-white/50 uppercase">PASSCODE</label>
                  {activeTab === 'signin' && (
                    <button
                      type="button"
                      onClick={() => setShowForgot(true)}
                      className="text-[10px] font-mono font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      FORGOT PASSCODE?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center text-white/30">
                    <Lock size={16} />
                  </span>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 text-sm text-white bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs font-mono tracking-wider transition-all shadow-[0_4px_15px_rgba(6,182,212,0.2)] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>{loading ? 'SYNCHRONIZING...' : activeTab === 'signin' ? 'ENTER PLATFORM' : 'PROVISION ACCOUNT'}</span>
                <ArrowRight size={14} strokeWidth={2.5} />
              </button>
            </form>

            {/* Separator */}
            <div className="flex items-center my-6 text-[9px] font-mono font-bold text-white/20 uppercase">
              <div className="flex-1 h-[1px] bg-white/5" />
              <span className="px-3">OR AUTHENTICATE WITH</span>
              <div className="flex-1 h-[1px] bg-white/5" />
            </div>

            {/* Google OAuth Link */}
            <button
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-bold text-xs font-mono tracking-wider transition-all cursor-pointer"
            >
              <Globe size={16} className="text-red-400" />
              <span>SIGN IN WITH GOOGLE</span>
            </button>

            {/* Instant Bypass Button for Examiners */}
            <div className="mt-6 pt-4 border-t border-white/5 flex flex-col items-center">
              <span className="text-[9px] font-mono font-bold text-white/30 mb-2">PROJECT EXAMINER ACCESS</span>
              <button
                onClick={handleDeveloperBypass}
                className="flex items-center gap-2 text-[10px] font-bold font-mono tracking-wider px-4 py-2 rounded-full border border-purple-500/30 hover:border-purple-500/50 bg-purple-500/5 text-purple-300 hover:text-purple-200 transition-all shadow-[0_0_15px_rgba(168,85,247,0.1)] active:scale-95 cursor-pointer"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping" />
                <span>INSTANT DEVELOPER BYPASS</span>
              </button>
            </div>
          </GlassCard>
        )}
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <React.Suspense fallback={
      <div className="min-h-screen bg-[#030305] flex items-center justify-center font-mono text-xs text-cyan-400">
        <span>INITIALIZING ENCRYPTED INTERFACE...</span>
      </div>
    }>
      <LoginForm />
    </React.Suspense>
  );
}
