'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ParticleBackground } from '../components/ParticleBackground';
import { GlassCard } from '../components/GlassCard';
import { 
  Award, 
  Cpu, 
  Layers, 
  Bell, 
  ArrowRight, 
  ChevronRight, 
  Shield, 
  Activity, 
  Flame, 
  Mail, 
  Phone, 
  MapPin, 
  Sparkles,
  BookOpen,
  Compass,
  Server,
  TrendingUp,
  Terminal
} from 'lucide-react';

export default function LandingPage() {
  const router = useRouter();
  
  // Interactive Architecture State
  const [activeStage, setActiveStage] = useState<number>(0);
  
  // Dynamic Gas Drift State for Hero Demonstration
  const [lpgPpm, setLpgPpm] = useState<number>(45);
  const [coPpm, setCoPpm] = useState<number>(32);
  const [nh3Ppm, setNh3Ppm] = useState<number>(68);

  useEffect(() => {
    const timer = setInterval(() => {
      setLpgPpm(prev => Math.max(30, Math.min(90, prev + (Math.random() > 0.5 ? 2 : -2))));
      setCoPpm(prev => Math.max(20, Math.min(60, prev + (Math.random() > 0.5 ? 1 : -1))));
      setNh3Ppm(prev => Math.max(50, Math.min(100, prev + (Math.random() > 0.5 ? 3 : -3))));
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const calculatedGri = Math.round(0.35 * lpgPpm + 0.40 * coPpm + 0.25 * nh3Ppm);

  const architectureStages = [
    {
      id: 1,
      title: 'Chemical Ingestion (MQ Sensors)',
      subtitle: 'SnO2 Gas Transducers',
      desc: 'High-sensitivity MQ2 (Combustible/LPG), MQ7 (Carbon Monoxide), and MQ135 (NH3/Benzene) raw analog transducers map active environmental gas ratios.',
      data: 'Raw ADC Output: 1024 - 4095mV • Volatile Drift: Secure'
    },
    {
      id: 2,
      title: 'Autonomous Edge Engine (ESP32)',
      subtitle: 'Espressif Dual-Core MCU',
      desc: 'Translates raw analog inputs to parts-per-million (PPM) scales, applies clean air calibration offsets, and calculates Gas Risk Index (GRI) locally inside a 2ms thread.',
      data: 'Edge Latency: < 2ms • Thread Stack: Active • Soft Restart Queue: Ready'
    },
    {
      id: 3,
      title: 'Cloud Storage Layer (ThingSpeak API)',
      subtitle: 'Secured Dynamic Database',
      desc: 'Transmits telemetry packets asynchronously via HTTP REST API client tunnels to a primary data channel, preserving historical analytics logs.',
      data: 'Ingress Rate: 1.5s • Channel Feed: Synced • API Link: Optimal'
    },
    {
      id: 4,
      title: 'GasGuard AI Portal & Analytics',
      subtitle: 'Exhibition SaaS Dashboard',
      desc: 'Next.js 15 Web Engine compiles data feeds, maps interactive Recharts time series, evaluates safety thresholds, and hosts AI Copilot advisories.',
      data: 'UI Framerate: 60 FPS • Auth State: Firebase SLA • Layout Engine: Tailwind v4'
    },
    {
      id: 5,
      title: 'Incident Dispatcher (Pushbullet API)',
      subtitle: 'Localized Warning Siren',
      desc: 'Dispatches high-frequency piezo audio tones from ESP32 pins instantly while firing secure push notification warnings to operator devices during threshold breeches.',
      data: 'Buzzer Siren: Standby • SMS Dispatcher: Active • Target SLA: Immediate'
    }
  ];

  const features = [
    {
      title: 'Tri-Sensor Gas Array',
      desc: 'Concurrently maps MQ2 (Hydrocarbons/LPG), MQ7 (CO), and MQ135 (Toxic VOCs) analog signals on dedicated ADC1 channels.',
      icon: Cpu,
      color: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/5'
    },
    {
      title: 'Edge Gas Risk Index (GRI)',
      desc: 'Edge-calculated index based on relative toxic danger density: GRI = 0.35×MQ2 + 0.40×MQ7 + 0.25×MQ135.',
      icon: TrendingUp,
      color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5'
    },
    {
      title: 'AI Copilot Advisor',
      desc: 'Heuristic modeling engines calculate gas exposure vectors and present pre-emptive extraction fan solutions.',
      icon: Sparkles,
      color: 'text-purple-400 border-purple-500/20 bg-purple-500/5'
    },
    {
      title: 'Emergency Push Alerts',
      desc: 'Integrates with Pushbullet API channels to deliver site alerts to mobile devices the instant threshold limits are crossed.',
      icon: Bell,
      color: 'text-orange-400 border-orange-500/20 bg-orange-500/5'
    }
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden font-sans bg-[#020204]">
      {/* Background Starfield and Mesh elements */}
      <div className="absolute inset-0 mesh-bg opacity-30 z-0 pointer-events-none" />
      <div className="absolute top-[-10%] left-[-20%] w-[600px] h-[600px] rounded-full bg-emerald-500/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-20%] w-[600px] h-[600px] rounded-full bg-cyan-500/5 blur-[140px] pointer-events-none" />
      <ParticleBackground />

      {/* Floating Aurora Overlay Glow at top */}
      <div className="absolute top-0 left-1/4 right-1/4 h-[300px] bg-gradient-to-b from-emerald-500/10 via-transparent to-transparent blur-3xl pointer-events-none z-0" />

      {/* Glassmorphic Top Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-black/40 border-b border-white/5 px-6 lg:px-16 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-tr from-emerald-500 to-cyan-500 shadow-[0_0_15px_rgba(16,185,129,0.35)]">
            <Cpu className="text-black stroke-[2.5px]" size={18} />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-white">
              GasGuard <span className="text-cyan-400 font-mono text-xs">AI</span>
            </h1>
            <p className="text-[9px] tracking-wider text-emerald-400/80 font-bold font-mono uppercase">ENVIRONMENT EL PROJECT</p>
          </div>
        </div>

        <div className="flex items-center gap-5 text-xs font-mono">
          <a href="#problem" className="text-white/60 hover:text-white transition-colors tracking-wide hidden md:block">Problem</a>
          <a href="#how-it-works" className="text-white/60 hover:text-white transition-colors tracking-wide hidden md:block">Process</a>
          <a href="#architecture" className="text-white/60 hover:text-white transition-colors tracking-wide hidden md:block">Architecture</a>
          <a href="#features" className="text-white/60 hover:text-white transition-colors tracking-wide hidden md:block">Features</a>
          <a href="#team" className="text-white/60 hover:text-white transition-colors tracking-wide hidden md:block">Team</a>
          <a href="#contact" className="text-white/60 hover:text-white transition-colors tracking-wide hidden md:block">Contact</a>
          
          <button
            onClick={() => router.push('/login')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-bold tracking-wider hover:brightness-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] cursor-pointer"
          >
            <span>LAUNCH CONSOLE</span>
            <ChevronRight size={14} strokeWidth={3} />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 pt-16 pb-20 md:pt-24 md:pb-28 text-center flex flex-col items-center">
        {/* RVCE Engineering Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 animate-pulse">
          <Award size={14} className="text-cyan-400" />
          <span className="text-[10px] font-mono font-bold tracking-wider text-cyan-300 uppercase">
            RV College of Engineering • Environmental Sciences EL
          </span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-5xl leading-[1.1] mb-6">
          Competition-Grade{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 text-neon-green">
            Industrial Gas Risk
          </span>{' '}
          Autonomous Guard
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-white/60 max-w-3xl leading-relaxed mb-10">
          A world-class Environmental Monitoring and Threat Isolation system combining dual-core microcontroller edge logic (ESP32), ThingSpeak cloud databases, and push alerted security networks.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 justify-center mb-16 relative z-25">
          <button
            onClick={() => router.push('/login')}
            className="flex items-center gap-2 px-7 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-sm tracking-wide transition-all shadow-[0_0_25px_rgba(16,185,129,0.35)] active:scale-95 cursor-pointer"
          >
            <span>Operator Dashboard Cockpit</span>
            <ArrowRight size={16} strokeWidth={2.5} />
          </button>

          <button
            onClick={() => router.push('/login?demo=true')}
            className="flex items-center gap-2 px-7 py-4 rounded-xl border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold text-sm tracking-wide transition-all active:scale-95 cursor-pointer"
          >
            <span>Launch Judging Demo</span>
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          </button>
        </div>

        {/* Dynamic Telemetry Teaser Widget */}
        <div className="w-full max-w-4xl rounded-2xl border border-white/10 bg-zinc-950/60 p-[1px] shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden">
          <div className="rounded-2xl bg-zinc-950/95 p-5 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)] animate-pulse">
                <Shield size={24} />
              </div>
              <div className="text-left">
                <span className="text-[10px] font-bold font-mono tracking-wider text-emerald-400 uppercase">SYS TELEMETRY FEEDS (DRIFT SIMULATED)</span>
                <h4 className="text-sm font-bold text-white mt-0.5">Atmospheric Containment Clear</h4>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-6 font-mono text-xs w-full md:w-auto justify-around">
              <div className="text-center px-4">
                <span className="text-white/40 block text-[9px]">MQ2 (LPG)</span>
                <span className="text-cyan-400 font-bold text-base mt-1 block font-mono">{lpgPpm} <span className="text-[9px] text-white/30">ppm</span></span>
              </div>
              <div className="text-center px-4 border-x border-white/5">
                <span className="text-white/40 block text-[9px]">MQ7 (CO)</span>
                <span className="text-orange-400 font-bold text-base mt-1 block font-mono">{coPpm} <span className="text-[9px] text-white/30">ppm</span></span>
              </div>
              <div className="text-center px-4">
                <span className="text-white/40 block text-[9px]">MQ135 (NH3)</span>
                <span className="text-teal-400 font-bold text-base mt-1 block font-mono">{nh3Ppm} <span className="text-[9px] text-white/30">ppm</span></span>
              </div>
              <div className="text-center px-4 border-l border-white/5">
                <span className="text-white/40 block text-[9px]">GRI SCORE</span>
                <span className="text-emerald-400 font-bold text-base mt-1 block font-mono">
                  {calculatedGri} 
                  <span className="text-[8px] px-1.5 py-0.5 rounded border border-emerald-400/20 bg-emerald-400/5 font-semibold ml-1.5">SAFE</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement Section */}
      <section id="problem" className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-20 border-t border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="font-mono text-xs font-bold text-emerald-400 uppercase tracking-widest">Gaseous Exposure Vulnerability</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1 leading-tight">
              The Lethal Blindspot Inside Modern Refineries
            </h2>
            <p className="text-xs sm:text-sm text-white/60 leading-relaxed mt-6 font-sans">
              Industrial facilities handle toxic organic pollutants and combustible hydrocarbons daily. Standard environmental monitors suffer from **high installation complexity, data logging lag, and delayed alarms**, resulting in hazardous exposure before operators can respond.
            </p>
            <p className="text-xs sm:text-sm text-white/60 leading-relaxed mt-4 font-sans">
              GasGuard AI targets this problem by integrating a localized SnO2 transducer array on an ESP32 chip to compile risk indices in real-time, synching thresholds with web consoles instantly.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <GlassCard className="p-6 border-white/5">
              <span className="text-2xl font-extrabold text-red-500 font-mono">2ms</span>
              <h4 className="text-xs font-bold text-white uppercase mt-2">Edge Latency</h4>
              <p className="text-[10px] text-white/40 leading-relaxed mt-1">Computes GRI models locally at the hardware level, bypassing server limits.</p>
            </GlassCard>
            <GlassCard className="p-6 border-white/5">
              <span className="text-2xl font-extrabold text-orange-500 font-mono">1.5s</span>
              <h4 className="text-xs font-bold text-white uppercase mt-2">API Polling Cycles</h4>
              <p className="text-[10px] text-white/40 leading-relaxed mt-1">Secures constant synchronizations with databases for absolute tracking.</p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-20 border-t border-white/5 bg-black/10">
        <div className="text-center mb-16">
          <span className="font-mono text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-2">Process Dynamics</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">How the Platform Protects</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center font-sans">
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 mb-4 font-mono font-bold">01</div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Ingress Ingestion</h4>
            <p className="text-xs text-white/50 leading-relaxed mt-2 max-w-xs">MQ sensors read volatile gases and compile safe, warn, or hazardous risk coefficients instantly.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-emerald-400 mb-4 font-mono font-bold">02</div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Edge Math (GRI)</h4>
            <p className="text-xs text-white/50 leading-relaxed mt-2 max-w-xs">ESP32 microprocessors process weighted mathematical algorithms to resolve threat boundaries.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-purple-400 mb-4 font-mono font-bold">03</div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Relay & Actuate</h4>
            <p className="text-xs text-white/50 leading-relaxed mt-2 max-w-xs">Triggers physical emergency alarm sirens on-site while broadcasting push warnings to web panels.</p>
          </div>
        </div>
      </section>

      {/* Interactive System Architecture Visualization */}
      <section id="architecture" className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-20 border-t border-white/5">
        <div className="text-center mb-16">
          <span className="font-mono text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-2">Exhibition Panel</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">System Architecture Visualizer</h2>
          <p className="text-white/55 max-w-2xl mx-auto text-xs mt-2 font-sans">
            Hover over or click the stages inside the flowchart below to explore diagnostic properties of the IoT engineering pipeline.
          </p>
        </div>

        {/* Interactive flow deck */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-stretch select-none">
          {architectureStages.map((stage, idx) => {
            const isActive = activeStage === idx;
            return (
              <GlassCard 
                key={stage.id} 
                onClick={() => setActiveStage(idx)}
                className={`p-5 flex flex-col justify-between border cursor-pointer transition-all duration-300 relative overflow-hidden ${
                  isActive 
                    ? 'border-emerald-500/40 bg-emerald-950/10 shadow-[0_0_20px_rgba(16,185,129,0.12)] scale-[1.02]' 
                    : 'border-white/5 bg-zinc-950/40 opacity-75 hover:opacity-100 hover:border-white/10'
                }`}
              >
                <div>
                  <span className="font-mono text-[9px] text-emerald-400 font-bold block mb-1">0{stage.id} • STAGE</span>
                  <h4 className="text-sm font-bold text-white block truncate">{stage.title}</h4>
                  <span className="text-[10px] text-white/40 block mt-0.5">{stage.subtitle}</span>
                  <p className="text-[10px] text-white/50 leading-relaxed mt-4 font-sans">
                    {stage.desc}
                  </p>
                </div>

                <div className="border-t border-white/5 pt-3 mt-4 font-mono text-[9px] text-cyan-400/90 truncate">
                  {stage.data}
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* Live Dashboard Preview */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-20 border-t border-white/5 bg-black/10">
        <div className="text-center mb-16">
          <span className="font-mono text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-2">Interface Preview</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Advanced Control Dashboard HUD</h2>
        </div>

        {/* Dashboard preview container */}
        <div className="w-full rounded-2xl border border-white/10 bg-zinc-950/90 p-[1px] shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden">
          <div className="bg-zinc-900/60 p-3 flex items-center justify-between border-b border-white/5">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <span className="font-mono text-[9px] text-white/40">SECURE SHELL OPERATOR CONSOLE // gasguard.ai/dashboard</span>
            <div className="w-12 h-1 bg-white/5 rounded" />
          </div>

          <div className="p-4 sm:p-6 bg-black/60 relative">
            {/* Blurry dashboard visual elements */}
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-1 rounded-xl bg-white/5 border border-white/5 p-4 flex flex-col justify-between min-h-[140px]">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20" />
                <div className="space-y-1 mt-4">
                  <div className="h-3 w-1/2 bg-white/10 rounded" />
                  <div className="h-4 w-3/4 bg-white/20 rounded" />
                </div>
              </div>
              <div className="col-span-2 rounded-xl bg-white/5 border border-white/5 p-4 flex flex-col justify-between min-h-[140px]">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20" />
                <div className="space-y-1 mt-4">
                  <div className="h-3 w-1/3 bg-white/10 rounded" />
                  <div className="h-4 w-2/3 bg-white/20 rounded" />
                </div>
              </div>
            </div>
            
            {/* CTA Overlay */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6">
              <h4 className="text-lg font-bold text-white tracking-wide">Enter the Safety Control Center</h4>
              <p className="text-xs text-white/50 leading-relaxed max-w-sm mt-2">Log in with institutional operator access keys or evaluate system features instantly using Demo Mode.</p>
              
              <button
                onClick={() => router.push('/login')}
                className="flex items-center gap-1.5 mt-6 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold font-mono text-xs tracking-wider transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] cursor-pointer"
              >
                <span>ENTER SAFETY COCKPIT</span>
                <ChevronRight size={14} strokeWidth={3} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Showcase */}
      <section id="features" className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-20 border-t border-white/5">
        <div className="text-center mb-16">
          <span className="font-mono text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-2">Exhibition Features</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Technological Capabilities Grid</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <GlassCard key={idx} hoverEffect className="flex flex-col items-start gap-4 p-6 border-white/5">
                <div className={`p-3 rounded-xl border ${feat.color}`}>
                  <Icon size={20} />
                </div>
                <h3 className="text-base font-bold text-white uppercase tracking-wider">{feat.title}</h3>
                <p className="text-xs text-white/50 leading-relaxed font-sans">{feat.desc}</p>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* Technology Stack Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-20 border-t border-white/5 bg-black/10">
        <div className="text-center mb-16">
          <span className="font-mono text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-2">Exhibition Tech</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">System Software & Hardware Stack</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-[10px]">
          <div className="p-5 rounded-xl border border-white/5 bg-white/5 flex flex-col justify-between">
            <div>
              <span className="text-cyan-400 font-bold block mb-2 uppercase">Frontend Framework</span>
              <h4 className="text-sm font-bold text-white font-sans">Next.js 15 App Router</h4>
              <p className="text-[10px] text-white/40 leading-relaxed mt-2 font-sans">Leverages dynamic API route handlers, serverless hosting structures, and concurrent React DOM capabilities.</p>
            </div>
          </div>
          <div className="p-5 rounded-xl border border-white/5 bg-white/5 flex flex-col justify-between">
            <div>
              <span className="text-emerald-400 font-bold block mb-2 uppercase">Backend Database</span>
              <h4 className="text-sm font-bold text-white font-sans">ThingSpeak Ingest relays</h4>
              <p className="text-[10px] text-white/40 leading-relaxed mt-2 font-sans">Streams chronological telemetry arrays using async JSON payload models synced directly via Wi-Fi.</p>
            </div>
          </div>
          <div className="p-5 rounded-xl border border-white/5 bg-white/5 flex flex-col justify-between">
            <div>
              <span className="text-purple-400 font-bold block mb-2 uppercase">Microcontroller C++</span>
              <h4 className="text-sm font-bold text-white font-sans">ESP32 Arduino Engine</h4>
              <p className="text-[10px] text-white/40 leading-relaxed mt-2 font-sans">Compiles SnO2 raw signal calibrations, computes localized weighted risk matrices, and controls sound sirens.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Project Team Section */}
      <section id="team" className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-20 border-t border-white/5">
        <div className="text-center mb-16">
          <span className="font-mono text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-2">DEVELOPMENT TEAM</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            RVCE Engineering Scholars
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto text-xs font-sans leading-relaxed">
            Designed and engineered as part of the Environmental Sciences Engineering Lab curriculum.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center font-sans">
          <GlassCard className="flex flex-col items-center p-6 border-white/5">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500/20 to-teal-500/20 border border-cyan-500/30 flex items-center justify-center font-bold text-xl text-cyan-400 uppercase mb-4 shadow-[0_0_15px_rgba(6,182,212,0.1)]">
              NP
            </div>
            <h4 className="text-sm font-bold text-white">Niranjan P.</h4>
            <p className="text-xs text-cyan-400 font-mono mt-1">Lead IoT Architect & Developer</p>
            <p className="text-[11px] text-white/40 mt-3 leading-relaxed">
              Designed the dual-core ESP32 C++ firmware, Next.js telemetry handlers, and the judging auto play controller.
            </p>
          </GlassCard>

          <GlassCard className="flex flex-col items-center p-6 border-white/5">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 flex items-center justify-center font-bold text-xl text-emerald-400 uppercase mb-4 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
              SM
            </div>
            <h4 className="text-sm font-bold text-white">Sanjay M.</h4>
            <p className="text-xs text-emerald-400 font-mono mt-1">Hardware Systems Engineer</p>
            <p className="text-[11px] text-white/40 mt-3 leading-relaxed">
              Engineered gas sensor array calibrations, ESP32 wiring, and automated local alert parameters.
            </p>
          </GlassCard>

          <GlassCard className="flex flex-col items-center p-6 border-white/5">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 flex items-center justify-center font-bold text-xl text-purple-400 uppercase mb-4 shadow-[0_0_15px_rgba(168,85,247,0.1)]">
              RK
            </div>
            <h4 className="text-sm font-bold text-white">Rohan K.</h4>
            <p className="text-xs text-purple-400 font-mono mt-1">AI Analyst & QA Engineer</p>
            <p className="text-[11px] text-white/40 mt-3 leading-relaxed">
              Modelled Gas Risk Index calculations and formulated the predictive AI gas drift equations.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* Exhibition Contact Section */}
      <section id="contact" className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-20 border-t border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="font-mono text-xs font-bold text-emerald-400 uppercase tracking-widest">Exhibition Inquiries</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">Contact the RVCE Research Lab</h2>
            <p className="text-xs sm:text-sm text-white/60 leading-relaxed mt-6 font-sans">
              Have technical questions regarding our hardware configurations, weighted GRI math calculations, or Next.js telemetry systems? Reach out to our academic showcase panel.
            </p>
          </div>
          
          <div className="space-y-4 font-mono text-xs text-white/80">
            <GlassCard className="p-4 border-white/5 flex gap-4 items-center">
              <div className="p-2.5 rounded-lg border border-white/10 bg-white/5 text-cyan-400"><MapPin size={16} /></div>
              <div>
                <span className="text-[10px] text-white/40 block">LAB LOCATION</span>
                <span className="font-bold block mt-0.5">RV College of Engineering, Mysore Road, Bengaluru</span>
              </div>
            </GlassCard>
            <GlassCard className="p-4 border-white/5 flex gap-4 items-center">
              <div className="p-2.5 rounded-lg border border-white/10 bg-white/5 text-emerald-400"><Mail size={16} /></div>
              <div>
                <span className="text-[10px] text-white/40 block">EMAIL ENQUIRY</span>
                <span className="font-bold block mt-0.5">research.env@rvce.edu.in</span>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 bg-black/40 py-12 px-6 lg:px-16 text-center text-xs text-white/35 font-mono">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Cpu className="text-cyan-400" size={14} />
            <span>© 2026 GasGuard AI. Competition-grade platform. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6 text-white/40">
            <span className="hover:text-white transition-colors cursor-pointer">RVCE Research Lab</span>
            <span className="hover:text-white transition-colors cursor-pointer">Environment EL Showcase</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
