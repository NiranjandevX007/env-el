'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ParticleBackground } from '../components/ParticleBackground';
import { GlassCard } from '../components/GlassCard';
import {
  Cpu,
  Layers,
  Bell,
  ArrowRight,
  ChevronRight,
  Shield,
  Activity,
  Flame,
  Mail,
  MapPin,
  Sparkles,
  Server,
  TrendingUp,
  Terminal,
  Database,
  RefreshCw,
  Sliders,
  Download,
  CheckCircle,
  Wifi,
  AlertTriangle,
  Play,
  X,
  Lock
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function LandingPage() {
  const router = useRouter();
  
  // Mounted check for Next.js SSR hydration safety
  const [mounted, setMounted] = useState(false);

  // Core Interactive Simulation State
  const [activeStage, setActiveStage] = useState<number>(0);
  const [showcaseTab, setShowcaseTab] = useState<'dashboard' | 'analytics' | 'reports' | 'devices'>('dashboard');
  
  // Dashboard simulation gas levels (custom sliders)
  const [simLpg, setSimLpg] = useState<number>(45);
  const [simCo, setSimCo] = useState<number>(32);
  const [simNh3, setSimNh3] = useState<number>(68);
  const [fanState, setFanState] = useState<boolean>(false);
  const [firmwareProgress, setFirmwareProgress] = useState<number>(-1);
  const [downloadProgress, setDownloadProgress] = useState<number>(-1);
  
  // Demo Mode active states
  const [isDemoRunning, setIsDemoRunning] = useState<boolean>(false);
  const [demoStep, setDemoStep] = useState<string>('');
  const [phoneNotification, setPhoneNotification] = useState<string | null>(null);

  // Dynamic telemetry array for showcase graph
  const [telemetryHistory, setTelemetryHistory] = useState<any[]>([]);

  // Local clock state for mission control status
  const [systemTime, setSystemTime] = useState<string>('');

  useEffect(() => {
    setMounted(true);
    setSystemTime(new Date().toISOString().slice(11, 19));
    
    // Telemetry log simulation loop
    const interval = setInterval(() => {
      setSystemTime(new Date().toISOString().slice(11, 19));
      
      setTelemetryHistory(prev => {
        const nextTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const nextLog = {
          time: nextTime,
          LPG: Math.round(simLpg + (Math.random() - 0.5) * 4),
          CO: Math.round(simCo + (Math.random() - 0.5) * 2),
          NH3: Math.round(simNh3 + (Math.random() - 0.5) * 5),
        };
        const updated = [...prev, nextLog];
        if (updated.length > 10) updated.shift();
        return updated;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [simLpg, simCo, simNh3]);

  // Handle fan state auto trigger based on safety threshold
  const computedGri = Math.round(0.35 * simLpg + 0.40 * simCo + 0.25 * simNh3);
  const safetyStatus = computedGri < 60 ? 'SAFE' : computedGri < 120 ? 'WARNING' : 'CRITICAL';

  useEffect(() => {
    if (computedGri >= 120) {
      setFanState(true);
    }
  }, [computedGri]);

  // Demo sequence executor
  const runDemoSequence = async () => {
    if (isDemoRunning) return;
    setIsDemoRunning(true);
    setShowcaseTab('dashboard');
    
    // Step 1: Normal state
    setDemoStep('Initializing gas sensors. Atmospheric conditions normal...');
    setSimLpg(40);
    setSimCo(25);
    setSimNh3(50);
    setFanState(false);
    setPhoneNotification(null);
    await new Promise(r => setTimeout(r, 2500));

    // Step 2: Leak simulated
    setDemoStep('Simulating industrial LPG hydrocarbon leakage (MQ2 sensor)...');
    setSimLpg(150);
    await new Promise(r => setTimeout(r, 2500));

    // Step 3: Threshold breached
    setDemoStep('Gas Risk Index exceeded. Initializing Emergency Protocol...');
    await new Promise(r => setTimeout(r, 2000));

    // Step 4: Activating alarms & dispatching notifications
    setDemoStep('Activating automated extraction ventilation. Broadcasting Pushbullet node warnings...');
    setFanState(true);
    setPhoneNotification('⚠️ GasGuard Alert: CRITICAL exposure detected in Node-ESP32. GRI Score: 104. Ventilating facility.');
    await new Promise(r => setTimeout(r, 4500));

    // Step 5: Normalizing
    setDemoStep('LPG clearing. System returning to nominal state...');
    setSimLpg(45);
    setPhoneNotification(null);
    await new Promise(r => setTimeout(r, 2500));

    setDemoStep('');
    setIsDemoRunning(false);
  };

  const startFirmwareUpdate = () => {
    if (firmwareProgress !== -1) return;
    setFirmwareProgress(0);
    const interval = setInterval(() => {
      setFirmwareProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setFirmwareProgress(-1), 2000);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const startReportDownload = () => {
    if (downloadProgress !== -1) return;
    setDownloadProgress(0);
    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setDownloadProgress(-1), 1500);
          return 100;
        }
        return prev + 25;
      });
    }, 200);
  };

  const architectureStages = [
    {
      id: 1,
      title: 'Transducer Matrix',
      subtitle: 'MQ2 + MQ7 + MQ135 Sensors',
      desc: 'High-sensitivity hardware probes that measure volatile organic compounds, carbon monoxide, and flammable gases as analog electrical signals.',
      stats: 'ADC Reading: 12-bit Resolution • Soft Drift: Active • Calibration: Vcc 5.0V'
    },
    {
      id: 2,
      title: 'Edge Microcontroller',
      subtitle: 'ESP32 Processing Node',
      desc: 'Converts raw analog voltages to true PPM metrics locally. Runs dual-core edge execution threads to instantly compute the weighted Gas Risk Index (GRI).',
      stats: 'Latency: <2.4ms • Thread Loop: Core 1 • Stack Reserve: 64KB'
    },
    {
      id: 3,
      title: 'Ingress Tunnel',
      subtitle: 'ThingSpeak Cloud REST API',
      desc: 'Telemetry packets are pushed asynchronously via secure Wi-Fi requests, aggregating chronological records and database channels.',
      stats: 'SSL Handshake: Pass • Upload Delay: 15.0s • Channel Feed: #249051'
    },
    {
      id: 4,
      title: 'Intelligence Core',
      subtitle: 'Next.js & Predictive AI',
      desc: 'Compiles active telemetry, forecasts environmental gas drift vectors using mathematical regression, and evaluates threat limits.',
      stats: 'SLA: 99.9% • AI Confidence: 94.6% • Vercel Edge Serverless'
    },
    {
      id: 5,
      title: 'Emergency Actuation',
      subtitle: 'Pushbullet Node & Sirens',
      desc: 'Fires high-priority push messages to on-duty engineers in less than a second, while triggering localized piezo alarm buzzers on-site.',
      stats: 'Push Dispatch: 450ms • Siren: 2.8kHz Piezo • Relay Guard: Armed'
    }
  ];

  if (!mounted) return null;

  return (
    <div className="relative min-h-screen font-sans bg-[#020204] text-white selection:bg-emerald-500/30 selection:text-emerald-300">
      
      {/* Background Starfield and Mesh elements */}
      <div className="absolute inset-0 mesh-bg opacity-30 z-0 pointer-events-none" />
      <ParticleBackground />

      {/* Floating Aurora Glow Overlays */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-emerald-500/5 blur-[160px] pointer-events-none z-0 animate-pulse" />
      <div className="absolute top-[20%] right-[-10%] w-[700px] h-[700px] rounded-full bg-cyan-500/5 blur-[180px] pointer-events-none z-0 animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-[10%] left-[-15%] w-[800px] h-[800px] rounded-full bg-emerald-950/10 blur-[200px] pointer-events-none z-0" />

      {/* Futuristic Scanline Effect */}
      <div className="scanlines z-50" />

      {/* Premium Glassmorphic Top Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-black/40 border-b border-white/5 px-6 lg:px-16 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-tr from-emerald-500 via-teal-500 to-cyan-500 shadow-[0_0_15px_rgba(16,185,129,0.35)]">
            <Cpu className="text-black stroke-[2.5px]" size={18} />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-white flex items-center gap-1.5 font-mono">
              GASGUARD <span className="px-1.5 py-0.5 text-[9px] rounded border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 font-semibold tracking-widest font-mono">AI</span>
            </h1>
            <p className="text-[9px] tracking-wider text-emerald-400/80 font-bold font-mono uppercase">NASA MISSION CONTROL LEVEL</p>
          </div>
        </div>

        <nav className="flex items-center gap-6 text-xs font-mono">
          <a href="#features" className="text-white/60 hover:text-white transition-colors tracking-wide hidden md:block">Capabilities</a>
          <a href="#architecture" className="text-white/60 hover:text-white transition-colors tracking-wide hidden md:block">Architecture</a>
          <a href="#showcase" className="text-white/60 hover:text-white transition-colors tracking-wide hidden md:block">Control HUD</a>
          <a href="#techstack" className="text-white/60 hover:text-white transition-colors tracking-wide hidden md:block">Tech Stack</a>
          
          <button
            onClick={() => router.push('/login')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-bold tracking-wider hover:brightness-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] cursor-pointer font-mono"
          >
            <span>LAUNCH DASHBOARD</span>
            <ChevronRight size={14} strokeWidth={3} />
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-70px)] z-10 max-w-7xl mx-auto px-6 lg:px-16 pt-12 pb-20 flex flex-col justify-center items-center text-center">
        
        {/* Academic & Quality Tag */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8"
        >
          <Sparkles size={14} className="text-cyan-400" />
          <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-300 uppercase">
            RVCE Engineering Sciences • IoT Laboratory Platform
          </span>
        </motion.div>

        {/* Massive Typography Hero Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-6"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 blur-[120px] rounded-full scale-75 -z-10 pointer-events-none" />
          <h1 className="text-5xl sm:text-7xl lg:text-9xl font-black tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-b from-white via-zinc-200 to-zinc-600 leading-none">
            GASGUARD<span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 ml-1 font-mono">.AI</span>
          </h1>
        </motion.div>

        {/* Subheading */}
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base sm:text-lg font-mono tracking-wide text-cyan-400/90 max-w-3xl mb-4 font-semibold uppercase"
        >
          AI-Powered Environmental Gas Risk Monitoring Platform
        </motion.p>

        {/* Description */}
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed mb-10"
        >
          Real-time industrial gas monitoring using ESP32 edge intelligence, MQ chemical sensors, ThingSpeak telemetry analytics, and predictive risk index algorithms.
        </motion.p>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap gap-4 justify-center mb-16 relative z-20"
        >
          <button
            onClick={() => router.push('/login')}
            className="flex items-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 hover:brightness-110 text-black font-bold text-sm tracking-wide transition-all shadow-[0_0_30px_rgba(16,185,129,0.35)] hover:scale-[1.02] active:scale-95 cursor-pointer font-mono"
          >
            <span>LAUNCH DASHBOARD</span>
            <ArrowRight size={16} strokeWidth={2.5} />
          </button>

          <a
            href="#architecture"
            className="flex items-center gap-2 px-7 py-4 rounded-xl border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold text-sm tracking-wide transition-all hover:scale-[1.02] active:scale-95 cursor-pointer font-mono"
          >
            <span>VIEW ARCHITECTURE</span>
          </a>

          <button
            onClick={runDemoSequence}
            disabled={isDemoRunning}
            className={`flex items-center gap-2 px-7 py-4 rounded-xl border border-cyan-500/20 bg-cyan-500/5 hover:bg-cyan-500/10 text-cyan-400 font-bold text-sm tracking-wide transition-all hover:scale-[1.02] active:scale-95 cursor-pointer font-mono ${isDemoRunning ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <Play size={14} className={isDemoRunning ? 'animate-spin' : ''} />
            <span>{isDemoRunning ? 'RUNNING DEMO...' : 'WATCH DEMO'}</span>
          </button>
        </motion.div>

        {/* Live Simulator Subsystem Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="w-full max-w-4xl rounded-2xl border border-white/5 bg-zinc-950/60 p-[1px] shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-32 h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-glow-border" />
          
          <div className="rounded-2xl bg-zinc-950/90 p-5 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-left">
              <div className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-all ${
                safetyStatus === 'SAFE' 
                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                  : safetyStatus === 'WARNING'
                  ? 'bg-orange-500/10 border-orange-500/20 text-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.15)] animate-pulse'
                  : 'bg-red-500/10 border-red-500/20 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.15)] animate-pulse'
              }`}>
                <Shield size={24} />
              </div>
              <div>
                <span className="text-[10px] font-bold font-mono tracking-widest text-zinc-500 block uppercase">SYS TELEMETRY STATUS</span>
                <h4 className="text-sm font-bold text-white font-mono flex items-center gap-2 mt-0.5">
                  SYSTEM STATE: 
                  <span className={
                    safetyStatus === 'SAFE' ? 'text-emerald-400 font-bold' :
                    safetyStatus === 'WARNING' ? 'text-orange-400 font-bold' : 'text-red-500 font-bold'
                  }>
                    {safetyStatus}
                  </span>
                </h4>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-6 font-mono text-xs w-full md:w-auto justify-around">
              <div className="text-center px-4">
                <span className="text-zinc-500 block text-[9px] tracking-wider font-bold">MQ2 (LPG)</span>
                <span className="text-cyan-400 font-bold text-base mt-1 block font-mono">{simLpg} <span className="text-[9px] text-zinc-600 font-normal">ppm</span></span>
              </div>
              <div className="text-center px-4 border-x border-white/5">
                <span className="text-zinc-500 block text-[9px] tracking-wider font-bold">MQ7 (CO)</span>
                <span className="text-orange-400 font-bold text-base mt-1 block font-mono">{simCo} <span className="text-[9px] text-zinc-600 font-normal">ppm</span></span>
              </div>
              <div className="text-center px-4">
                <span className="text-zinc-500 block text-[9px] tracking-wider font-bold">MQ135 (NH3)</span>
                <span className="text-teal-400 font-bold text-base mt-1 block font-mono">{simNh3} <span className="text-[9px] text-zinc-600 font-normal">ppm</span></span>
              </div>
              <div className="text-center px-4 border-l border-white/5">
                <span className="text-zinc-500 block text-[9px] tracking-wider font-bold">GRI SCORE</span>
                <span className={`font-bold text-base mt-1 block font-mono ${
                  safetyStatus === 'SAFE' ? 'text-emerald-400' :
                  safetyStatus === 'WARNING' ? 'text-orange-400' : 'text-red-500'
                }`}>
                  {computedGri}
                </span>
              </div>
            </div>
          </div>
          
          {/* Active Demo Notification Box */}
          <AnimatePresence>
            {isDemoRunning && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="border-t border-white/5 bg-zinc-950/95 font-mono text-xs py-3 px-6 text-left flex items-center justify-between text-cyan-400 border-l-2 border-l-cyan-400"
              >
                <div className="flex items-center gap-3">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                  </span>
                  <span>{demoStep}</span>
                </div>
                <button onClick={() => setIsDemoRunning(false)} className="text-zinc-600 hover:text-white">
                  <X size={14} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Floating Demo Phone Popup (shows pushbullet notifications) */}
      <AnimatePresence>
        {phoneNotification && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 w-80 rounded-2xl border border-orange-500/30 bg-black/95 p-4 shadow-[0_10px_40px_rgba(249,115,22,0.25)] font-sans"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
              <div className="flex items-center gap-2 font-mono text-[10px] text-orange-400 font-bold tracking-wider">
                <Bell size={12} />
                <span>PUSHBULLET ALERT DISPATCH</span>
              </div>
              <span className="text-[9px] text-zinc-500 font-mono">1s ago</span>
            </div>
            <p className="text-xs text-white leading-relaxed">{phoneNotification}</p>
            <div className="mt-3 flex gap-2 justify-end">
              <button 
                onClick={() => setPhoneNotification(null)}
                className="px-3 py-1 rounded bg-orange-500 hover:bg-orange-600 text-black font-bold font-mono text-[9px] tracking-wider"
              >
                DISMISS ALERT
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Animated Feature Sections */}
      <section id="features" className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-24 border-t border-white/5">
        
        <div className="text-center mb-20">
          <span className="font-mono text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-3">SYSTEM CAPABILITIES</span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase leading-none">
            ENGINEERED TO PREVENT COGNITIVE OVERLOAD
          </h2>
          <p className="text-sm text-zinc-400 max-w-2xl mx-auto mt-4 leading-relaxed">
            Every layer of the GasGuard platform has been optimized for visual density, fast edge mathematics, and low latency industrial fail-safes.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Feature 1: Real-Time Monitoring */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard hoverEffect glowColor="cyan" className="h-full flex flex-col justify-between p-6">
              <div>
                <div className="p-3 rounded-xl border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 w-fit mb-6">
                  <Activity size={24} />
                </div>
                <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-2 font-mono">1. Real-Time Monitoring</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Dual analog sampling streams continuously. Translates resistance metrics from tin dioxide (SnO2) sensors to raw readings and tracks shifts instantly.
                </p>
              </div>
              <div className="border-t border-white/5 pt-4 mt-6 flex items-center justify-between font-mono text-[10px]">
                <span className="text-cyan-400 font-bold">TELEMETRY POLLING</span>
                <span className="text-zinc-500">Every 1500ms</span>
              </div>
            </GlassCard>
          </motion.div>

          {/* Feature 2: ESP32 Connectivity */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <GlassCard hoverEffect glowColor="green" className="h-full flex flex-col justify-between p-6">
              <div>
                <div className="p-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 w-fit mb-6">
                  <Cpu size={24} />
                </div>
                <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-2 font-mono">2. ESP32 Connectivity</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Edge microcontroller executing C++ firmware with integrated Wi-Fi stacks. Manages local hardware timers, analog calibrations, and network connection resets.
                </p>
              </div>
              <div className="border-t border-white/5 pt-4 mt-6 flex items-center justify-between font-mono text-[10px]">
                <span className="text-emerald-400 font-bold">HARDWARE STATE</span>
                <span className="text-zinc-500">Dual Core Xtensa</span>
              </div>
            </GlassCard>
          </motion.div>

          {/* Feature 3: ThingSpeak Analytics */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <GlassCard hoverEffect glowColor="purple" className="h-full flex flex-col justify-between p-6">
              <div>
                <div className="p-3 rounded-xl border border-purple-500/20 bg-purple-500/5 text-purple-400 w-fit mb-6">
                  <Database size={24} />
                </div>
                <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-2 font-mono">3. ThingSpeak Analytics</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Telemetry logs map securely to cloud database channels via REST protocols. Ensures persistent long-term storage of all peak parameters and safety checks.
                </p>
              </div>
              <div className="border-t border-white/5 pt-4 mt-6 flex items-center justify-between font-mono text-[10px]">
                <span className="text-purple-400 font-bold">DATA RETENTION</span>
                <span className="text-zinc-500">8000+ Record Buffer</span>
              </div>
            </GlassCard>
          </motion.div>

          {/* Feature 4: Pushbullet Alerts */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard hoverEffect glowColor="orange" className="h-full flex flex-col justify-between p-6">
              <div>
                <div className="p-3 rounded-xl border border-orange-500/20 bg-orange-500/5 text-orange-400 w-fit mb-6">
                  <Bell size={24} />
                </div>
                <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-2 font-mono">4. Pushbullet Alerts</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Immediate alert notification dispatches trigger when threshold limits are breached. Bypasses typical carrier delay cycles, securing delivery under 800ms.
                </p>
              </div>
              <div className="border-t border-white/5 pt-4 mt-6 flex items-center justify-between font-mono text-[10px]">
                <span className="text-orange-400 font-bold">NOTIFICATION LATENCY</span>
                <span className="text-zinc-500">Sub-second SLA</span>
              </div>
            </GlassCard>
          </motion.div>

          {/* Feature 5: AI Risk Prediction */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <GlassCard hoverEffect glowColor="red" className="h-full flex flex-col justify-between p-6">
              <div>
                <div className="p-3 rounded-xl border border-red-500/20 bg-red-500/5 text-red-400 w-fit mb-6">
                  <Sparkles size={24} />
                </div>
                <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-2 font-mono">5. AI Risk Prediction</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Evaluates atmospheric gas concentration decay trends. Predictive models isolate high risk vectors before physical warning states are triggered.
                </p>
              </div>
              <div className="border-t border-white/5 pt-4 mt-6 flex items-center justify-between font-mono text-[10px]">
                <span className="text-red-400 font-bold">PREDICTIVE MATH</span>
                <span className="text-zinc-500">Polynomial Regression</span>
              </div>
            </GlassCard>
          </motion.div>

          {/* Feature 6: Industrial Dashboard */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <GlassCard hoverEffect glowColor="cyan" className="h-full flex flex-col justify-between p-6">
              <div>
                <div className="p-3 rounded-xl border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 w-fit mb-6">
                  <Layers size={24} />
                </div>
                <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-2 font-mono">6. Industrial Dashboard</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  High density operators HUD containing real-time canvas overlays, analytics widgets, physical fan controls, and firmware download toggles.
                </p>
              </div>
              <div className="border-t border-white/5 pt-4 mt-6 flex items-center justify-between font-mono text-[10px]">
                <span className="text-cyan-400 font-bold">INTERFACE FRAME RATE</span>
                <span className="text-zinc-500">60 FPS Hardware Accelerate</span>
              </div>
            </GlassCard>
          </motion.div>

        </div>
      </section>

      {/* Interactive System Architecture Preview */}
      <section id="architecture" className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-24 border-t border-white/5">
        
        <div className="text-center mb-16">
          <span className="font-mono text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-3">DATA PIPELINE FLOW</span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase leading-none">SYSTEM ARCHITECTURE PREVIEW</h2>
          <p className="text-sm text-zinc-400 max-w-2xl mx-auto mt-4 leading-relaxed">
            Explore the diagnostic properties of the IoT hardware tunnel. Click nodes in the pipeline to access direct debugging logs and firmware states.
          </p>
        </div>

        {/* SVG Network Connector (Animated packet flows) */}
        <div className="relative mb-12">
          
          {/* Responsive grid for Nodes */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 relative z-10">
            {architectureStages.map((stage, idx) => {
              const isActive = activeStage === idx;
              return (
                <GlassCard 
                  key={stage.id} 
                  onClick={() => setActiveStage(idx)}
                  className={`p-5 flex flex-col justify-between border cursor-pointer transition-all duration-300 relative overflow-hidden ${
                    isActive 
                      ? 'border-emerald-500/40 bg-emerald-950/10 shadow-[0_0_20px_rgba(16,185,129,0.15)] scale-[1.02]' 
                      : 'border-white/5 bg-zinc-950/30 opacity-70 hover:opacity-100 hover:border-white/10'
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <span className="font-mono text-[9px] text-emerald-400 font-bold uppercase tracking-wider">STAGE 0{stage.id}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                      )}
                    </div>
                    
                    <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wider">{stage.title}</h4>
                    <span className="text-[10px] text-zinc-500 font-mono block mt-1">{stage.subtitle}</span>
                    <p className="text-[11px] text-zinc-400 leading-relaxed mt-4">
                      {stage.desc}
                    </p>
                  </div>

                  <div className="border-t border-white/5 pt-3 mt-5 font-mono text-[9px] text-cyan-400/90 truncate">
                    {stage.stats.split('•')[0]}
                  </div>
                </GlassCard>
              );
            })}
          </div>

          {/* Connectors Visual Indicator (Shown on desktop) */}
          <div className="hidden lg:block absolute inset-0 -z-10 pointer-events-none">
            <svg className="w-full h-full" style={{ minHeight: '260px' }}>
              <defs>
                <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity="0.8" />
                </linearGradient>
              </defs>
              {/* Connector line passing behind the cards */}
              <line 
                x1="10%" y1="50%" x2="90%" y2="50%" 
                stroke="url(#flowGrad)" strokeWidth="1" strokeDasharray="6, 6" 
                className="animate-[dash_20s_linear_infinite]"
              />
            </svg>
          </div>
        </div>

        {/* Selected Stage Detail Panel */}
        <motion.div 
          layout
          className="rounded-2xl border border-white/5 bg-zinc-950/40 p-6 backdrop-blur-xl relative overflow-hidden flex flex-col md:flex-row gap-6 justify-between items-start md:items-center"
        >
          <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-500" />
          
          <div className="max-w-2xl font-mono">
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold mb-1">
              <Terminal size={14} />
              <span>ACTIVE SYSTEM SUBSECTION DIAGNOSTIC: 0{activeStage + 1}</span>
            </div>
            <h4 className="text-lg font-bold uppercase tracking-wider text-white">
              {architectureStages[activeStage].title} — {architectureStages[activeStage].subtitle}
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed mt-2">
              {architectureStages[activeStage].stats}
            </p>
          </div>

          <button
            onClick={() => router.push('/login')}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg border border-white/10 hover:border-white/20 bg-white/5 text-white transition-all cursor-pointer whitespace-nowrap font-mono"
          >
            <span>ACCESS PORT LOGGER</span>
            <ChevronRight size={12} strokeWidth={2.5} />
          </button>
        </motion.div>

      </section>

      {/* Showcase Section: High Fidelity Simulated Cockpit */}
      <section id="showcase" className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-24 border-t border-white/5 bg-black/10">
        
        <div className="text-center mb-16">
          <span className="font-mono text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-3">MISSION CONTROL HUD</span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase leading-none">HIGH-FIDELITY LIVE SHOWCASE</h2>
          <p className="text-sm text-zinc-400 max-w-2xl mx-auto mt-4 leading-relaxed">
            Test the live platform capabilities below. Adjust gas sensor variables on the sliders to trigger alerts and automate extraction states.
          </p>
        </div>

        {/* tabbed glass container */}
        <div className="w-full rounded-2xl border border-white/10 bg-zinc-950/80 shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden">
          
          {/* Header Console Bar */}
          <div className="bg-zinc-900/60 p-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-white/5">
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 animate-pulse" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            
            <div className="flex bg-black/50 p-1.5 rounded-lg border border-white/5 text-[10px] font-mono gap-1">
              <button 
                onClick={() => setShowcaseTab('dashboard')}
                className={`px-3 py-1.5 rounded font-bold uppercase transition-all tracking-wider ${showcaseTab === 'dashboard' ? 'bg-emerald-500 text-black shadow-[0_0_10px_rgba(16,185,129,0.3)]' : 'text-zinc-400 hover:text-white'}`}
              >
                Dashboard
              </button>
              <button 
                onClick={() => setShowcaseTab('analytics')}
                className={`px-3 py-1.5 rounded font-bold uppercase transition-all tracking-wider ${showcaseTab === 'analytics' ? 'bg-cyan-500 text-black shadow-[0_0_10px_rgba(6,182,212,0.3)]' : 'text-zinc-400 hover:text-white'}`}
              >
                Analytics
              </button>
              <button 
                onClick={() => setShowcaseTab('reports')}
                className={`px-3 py-1.5 rounded font-bold uppercase transition-all tracking-wider ${showcaseTab === 'reports' ? 'bg-purple-500 text-black shadow-[0_0_10px_rgba(168,85,247,0.3)]' : 'text-zinc-400 hover:text-white'}`}
              >
                Reports
              </button>
              <button 
                onClick={() => setShowcaseTab('devices')}
                className={`px-3 py-1.5 rounded font-bold uppercase transition-all tracking-wider ${showcaseTab === 'devices' ? 'bg-orange-500 text-black shadow-[0_0_10px_rgba(249,115,22,0.3)]' : 'text-zinc-400 hover:text-white'}`}
              >
                Devices
              </button>
            </div>

            <div className="text-[10px] font-mono text-zinc-500 font-semibold tracking-widest uppercase">
              NODE SECURE // UTC: {systemTime}
            </div>
          </div>

          {/* Tab Screen Content */}
          <div className="p-6 bg-black/45 min-h-[420px] relative">
            
            {/* Screen 1: Dashboard HUD */}
            {showcaseTab === 'dashboard' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-mono"
              >
                
                {/* Sliders Configuration */}
                <div className="lg:col-span-1 bg-zinc-950/70 border border-white/5 rounded-xl p-5 space-y-5">
                  <div className="flex justify-between items-center pb-2 border-b border-white/5">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5"><Sliders size={14} className="text-emerald-400" /> Sensor Calibration</h4>
                    <span className="text-[9px] text-zinc-500 px-1 py-0.5 rounded border border-white/5">Manual Overrides</span>
                  </div>

                  {/* Slider LPG */}
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-zinc-400">MQ2 Hydrocarbons (LPG)</span>
                      <span className="text-cyan-400 font-bold">{simLpg} ppm</span>
                    </div>
                    <input 
                      type="range" min="10" max="300" value={simLpg} 
                      onChange={(e) => setSimLpg(Number(e.target.value))}
                      disabled={isDemoRunning}
                      className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                    />
                  </div>

                  {/* Slider CO */}
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-zinc-400">MQ7 Carbon Monoxide</span>
                      <span className="text-orange-400 font-bold">{simCo} ppm</span>
                    </div>
                    <input 
                      type="range" min="5" max="200" value={simCo} 
                      onChange={(e) => setSimCo(Number(e.target.value))}
                      disabled={isDemoRunning}
                      className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-orange-400"
                    />
                  </div>

                  {/* Slider NH3 */}
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-zinc-400">MQ135 Ammonia/Benzene</span>
                      <span className="text-teal-400 font-bold">{simNh3} ppm</span>
                    </div>
                    <input 
                      type="range" min="10" max="250" value={simNh3} 
                      onChange={(e) => setSimNh3(Number(e.target.value))}
                      disabled={isDemoRunning}
                      className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-teal-400"
                    />
                  </div>

                  {/* Automatic Ventilation Info Card */}
                  <div className="p-3.5 rounded-lg bg-white/5 border border-white/5 text-[10px] space-y-1">
                    <span className="text-zinc-500 block font-bold">AUTOMATION STATE:</span>
                    <p className="text-zinc-300 leading-relaxed">
                      At Gas Risk Index (GRI) ≥ 120, the platform initiates emergency protocols, enabling mechanical ventilation relays.
                    </p>
                  </div>
                </div>

                {/* Dashboard Metrics HUD */}
                <div className="lg:col-span-2 space-y-6">
                  
                  {/* Key Indicators Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    
                    <div className="p-4 rounded-xl border border-white/5 bg-zinc-950/60 flex items-center justify-between">
                      <div>
                        <span className="text-[9px] text-zinc-500 block">GAS RISK INDEX</span>
                        <span className={`text-xl font-bold mt-1 block ${
                          safetyStatus === 'SAFE' ? 'text-emerald-400' :
                          safetyStatus === 'WARNING' ? 'text-orange-400' : 'text-red-500'
                        }`}>
                          {computedGri}
                        </span>
                      </div>
                      <div className="text-[9px] font-bold px-2 py-0.5 rounded bg-zinc-900 border border-white/5">GRI FORMULA</div>
                    </div>

                    <div className="p-4 rounded-xl border border-white/5 bg-zinc-950/60 flex items-center justify-between">
                      <div>
                        <span className="text-[9px] text-zinc-500 block">EXTRACTION RELAY</span>
                        <span className={`text-lg font-bold mt-1 block uppercase ${fanState ? 'text-emerald-400' : 'text-zinc-500'}`}>
                          {fanState ? 'ACTIVATED' : 'STANDBY'}
                        </span>
                      </div>
                      <button 
                        onClick={() => setFanState(prev => !prev)}
                        disabled={isDemoRunning}
                        className={`text-[9px] font-bold px-2 py-1 rounded transition-colors ${fanState ? 'bg-emerald-500 text-black font-extrabold shadow-[0_0_10px_rgba(16,185,129,0.25)]' : 'bg-zinc-900 border border-white/10 hover:border-white/20'}`}
                      >
                        {fanState ? 'STOP FAN' : 'START FAN'}
                      </button>
                    </div>

                    <div className="p-4 rounded-xl border border-white/5 bg-zinc-950/60 flex items-center justify-between">
                      <div>
                        <span className="text-[9px] text-zinc-500 block">AUDIBLE SIREN</span>
                        <span className={`text-lg font-bold mt-1 block ${computedGri >= 120 ? 'text-red-500 font-extrabold animate-pulse' : 'text-zinc-500'}`}>
                          {computedGri >= 120 ? 'ACTIVE (2.8k)' : 'DEACTIVATED'}
                        </span>
                      </div>
                      <div className={`w-3.5 h-3.5 rounded-full ${computedGri >= 120 ? 'bg-red-500 animate-ping' : 'bg-zinc-700'}`} />
                    </div>

                  </div>

                  {/* Simulated Telemetry Feed Graph */}
                  <div className="p-5 border border-white/5 bg-zinc-950/60 rounded-xl">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] font-bold text-white uppercase tracking-wider flex items-center gap-1.5"><Activity size={14} className="text-cyan-400 animate-pulse" /> Telemetry Real-time Ingress</span>
                      <span className="text-[9px] text-zinc-500 font-semibold uppercase tracking-wider">ThingSpeak Stream Channel #249051</span>
                    </div>

                    <div className="h-44 w-full">
                      {telemetryHistory.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={telemetryHistory} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                            <XAxis dataKey="time" stroke="rgba(255,255,255,0.2)" fontSize={9} />
                            <YAxis stroke="rgba(255,255,255,0.2)" fontSize={9} />
                            <Tooltip contentStyle={{ backgroundColor: 'rgba(6, 8, 14, 0.95)', borderColor: 'rgba(255, 255, 255, 0.1)', fontSize: 10 }} />
                            <Line type="monotone" dataKey="LPG" stroke="#06b6d4" strokeWidth={1.5} dot={false} activeDot={{ r: 4 }} />
                            <Line type="monotone" dataKey="CO" stroke="#f97316" strokeWidth={1.5} dot={false} activeDot={{ r: 4 }} />
                            <Line type="monotone" dataKey="NH3" stroke="#10b981" strokeWidth={1.5} dot={false} activeDot={{ r: 4 }} />
                          </LineChart>
                        </ResponsiveContainer>
                      ) : (
                        <div className="h-full w-full flex items-center justify-center text-xs text-zinc-500">
                          Waiting for server sync... (Ensure ESP32 is powered)
                        </div>
                      )}
                    </div>
                  </div>

                </div>

              </motion.div>
            )}

            {/* Screen 2: Analytics View */}
            {showcaseTab === 'analytics' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6 font-mono"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  <div className="bg-zinc-950/70 border border-white/5 rounded-xl p-5 space-y-4">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5"><TrendingUp size={14} className="text-cyan-400" /> Linear Regression</h4>
                    <p className="text-[11px] text-zinc-400 leading-relaxed">
                      Models the concentration decay rate. Using a rolling 10-minute window, the AI determines the estimated containment time remaining.
                    </p>
                    <div className="pt-3 space-y-2 text-[10px]">
                      <div className="flex justify-between">
                        <span className="text-zinc-500">Decay Slope (LPG):</span>
                        <span className="text-emerald-400 font-bold">-0.24 ppm/s</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">Stability Limit:</span>
                        <span className="text-white font-bold">14.2 min</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">Hazard Confidence:</span>
                        <span className="text-cyan-400 font-semibold">97.8%</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-zinc-950/70 border border-white/5 rounded-xl p-5 space-y-4">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5"><Sparkles size={14} className="text-purple-400" /> AI Drift Diagnostic</h4>
                    <p className="text-[11px] text-zinc-400 leading-relaxed">
                      Monitors electrochemical degradation factors of the tin oxide layers on the MQ probes to auto-calibrate baseline metrics.
                    </p>
                    <div className="pt-3 space-y-2 text-[10px]">
                      <div className="flex justify-between">
                        <span className="text-zinc-500">Sensor baseline R0:</span>
                        <span className="text-white font-semibold">14.85 kΩ</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">Voltage drift ratio:</span>
                        <span className="text-emerald-400 font-bold">0.99 (Optimal)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">Next auto check:</span>
                        <span className="text-purple-400 font-semibold">04:30 UTC</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-zinc-950/70 border border-white/5 rounded-xl p-5 space-y-4">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5"><Shield size={14} className="text-emerald-400" /> Exposure Vector Analysis</h4>
                    <p className="text-[11px] text-zinc-400 leading-relaxed">
                      Integrates risk index duration curves. Measures compliance metrics against Occupational Safety standards (OSHA limits).
                    </p>
                    <div className="pt-3 space-y-2 text-[10px]">
                      <div className="flex justify-between">
                        <span className="text-zinc-500">8-hour OSHA average:</span>
                        <span className="text-emerald-400 font-semibold">32.4 ppm</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">Cumulative index:</span>
                        <span className="text-white font-bold">Safe boundary</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">SLA Status:</span>
                        <span className="text-emerald-400 font-bold">100% Compliant</span>
                      </div>
                    </div>
                  </div>

                </div>

                <div className="p-5 border border-white/5 bg-zinc-950/60 rounded-xl text-center">
                  <span className="text-[11px] text-zinc-400 block mb-2 font-mono">INTELLIGENT COMPLIANCE REPORT SUMMARY</span>
                  <p className="text-xs text-zinc-500 max-w-xl mx-auto leading-relaxed">
                    AI models indicate the current workspace atmosphere is safe. Drift index offsets have been loaded to ThingSpeak channels. Baselines calibrated.
                  </p>
                </div>

              </motion.div>
            )}

            {/* Screen 3: Reports View */}
            {showcaseTab === 'reports' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6 font-mono"
              >
                <div className="flex items-center justify-between pb-3 border-b border-white/5">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5"><Download size={14} className="text-purple-400" /> Historic Incident Reports</h4>
                  <span className="text-[9px] text-zinc-500">PDF Generator Engine</span>
                </div>

                <div className="space-y-3">
                  <div className="p-4 rounded-xl border border-white/5 bg-zinc-950/60 flex items-center justify-between">
                    <div>
                      <h5 className="text-xs font-bold text-white uppercase font-mono">Atmospheric Report — May 2026</h5>
                      <span className="text-[9px] text-zinc-500 block mt-1">GRI baseline analytics • 186,000 telemetry points • Compiled PDF</span>
                    </div>
                    <button 
                      onClick={startReportDownload}
                      className="px-3 py-1.5 text-[9px] font-bold rounded bg-purple-500 text-black hover:bg-purple-400 transition-colors flex items-center gap-1 cursor-pointer font-mono"
                    >
                      {downloadProgress !== -1 ? `GENERATING ${downloadProgress}%` : (
                        <>
                          <Download size={10} />
                          <span>DOWNLOAD REPORT</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="p-4 rounded-xl border border-white/5 bg-zinc-950/60 flex items-center justify-between">
                    <div>
                      <h5 className="text-xs font-bold text-white uppercase font-mono">System Leakage Incident — April 28</h5>
                      <span className="text-[9px] text-zinc-500 block mt-1">GRI peak: 142 (Critical limit) • Auto extraction activated • Pushbullet alert log</span>
                    </div>
                    <button 
                      onClick={startReportDownload}
                      className="px-3 py-1.5 text-[9px] font-bold rounded border border-white/10 hover:border-white/20 text-white transition-colors flex items-center gap-1 cursor-pointer font-mono"
                    >
                      <Download size={10} />
                      <span>DOWNLOAD REPORT</span>
                    </button>
                  </div>

                  <div className="p-4 rounded-xl border border-white/5 bg-zinc-950/60 flex items-center justify-between">
                    <div>
                      <h5 className="text-xs font-bold text-white uppercase font-mono">Calibrations Baseline Log</h5>
                      <span className="text-[9px] text-zinc-500 block mt-1">MQ voltage parameters • ESP32 calibration factors • Sensor drift baselines</span>
                    </div>
                    <button 
                      onClick={startReportDownload}
                      className="px-3 py-1.5 text-[9px] font-bold rounded border border-white/10 hover:border-white/20 text-white transition-colors flex items-center gap-1 cursor-pointer font-mono"
                    >
                      <Download size={10} />
                      <span>DOWNLOAD LOGS</span>
                    </button>
                  </div>
                </div>

              </motion.div>
            )}

            {/* Screen 4: Device Management */}
            {showcaseTab === 'devices' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-mono"
              >
                
                {/* Node Status panel */}
                <div className="lg:col-span-1 bg-zinc-950/70 border border-white/5 rounded-xl p-5 space-y-4">
                  <div className="pb-2 border-b border-white/5">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5"><Wifi size={14} className="text-orange-400" /> Active Edge Node</h4>
                  </div>

                  <div className="space-y-3 text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-zinc-500">ESP32 State:</span>
                      <span className="text-emerald-400 font-bold flex items-center gap-1"><CheckCircle size={10} /> ONLINE</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Wi-Fi RSSI:</span>
                      <span className="text-emerald-400 font-bold">-62 dBm (Excellent)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Uptime:</span>
                      <span className="text-white font-bold">14 hrs, 32 mins</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Fw Build:</span>
                      <span className="text-orange-400 font-bold">v1.4.2-stable</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/5 space-y-2">
                    <button 
                      onClick={startFirmwareUpdate}
                      className="w-full py-2 bg-orange-500 text-black hover:bg-orange-400 font-bold text-[10px] rounded tracking-wider font-mono cursor-pointer"
                    >
                      {firmwareProgress !== -1 ? `UPDATING FIRMWARE ${firmwareProgress}%` : 'TRIGGER OTA UPDATE'}
                    </button>
                    <button className="w-full py-2 border border-white/5 hover:bg-white/5 text-white font-bold text-[10px] rounded tracking-wider font-mono cursor-pointer">
                      REBOOT EDGE NODE
                    </button>
                  </div>
                </div>

                {/* Serial Port Output Screen */}
                <div className="lg:col-span-2 bg-black border border-white/5 rounded-xl p-4 flex flex-col justify-between h-72">
                  <div className="flex justify-between items-center text-[10px] text-zinc-500 pb-2 border-b border-white/5">
                    <span>ESP32 ARDUINO SERIAL PORT WRAPPER (COM3)</span>
                    <span>115200 BAUD</span>
                  </div>

                  <div className="h-56 overflow-y-auto text-[9px] text-emerald-400 font-mono space-y-1 py-2 selection:bg-emerald-500/20 leading-relaxed scrollbar-thin">
                    <p className="text-zinc-500">[08:24:12] -- Booting ESP32 System Core --</p>
                    <p className="text-zinc-500">[08:24:12] CPU Frequency set to 240MHz (Dual Core)</p>
                    <p>[08:24:13] Wi-Fi SSID searching... Connecting to: RVCE_LAB_WIFI</p>
                    <p>[08:24:15] Wi-Fi Tunnel established. Local IP: 192.168.1.144</p>
                    <p>[08:24:15] Time Server NTP query completed successfully.</p>
                    <p>[08:24:16] Calibration values: MQ2_R0=10.2k, MQ7_R0=24.5k, MQ135_R0=18.9k</p>
                    <p>[08:24:17] Server: Initializing Pushbullet API keys... Success.</p>
                    <p className="text-cyan-400">[08:24:18] Telemetry loop: mq2={simLpg}ppm, mq7={simCo}ppm, mq135={simNh3}ppm</p>
                    <p className="text-emerald-400">[08:24:18] LOCAL RISK DECISION: Gas Risk Index={computedGri} (Nominal State)</p>
                    <p>[08:24:33] Async client transmission to ThingSpeak REST channel #249051: HTTP 200 OK</p>
                    {computedGri >= 120 && (
                      <>
                        <p className="text-red-500 font-bold">[08:24:34] ⚠️ EXPOSURE THRESHOLD VIOLATION DETECTED!</p>
                        <p className="text-red-500 font-bold">[08:24:34] Local actuate: Set Pin 14 (SIREN_PIEZO) HIGH</p>
                        <p className="text-red-500 font-bold">[08:24:34] Local actuate: Set Pin 27 (VENTILATION_FAN) HIGH</p>
                        <p className="text-red-500 font-bold">[08:24:35] Ingress Dispatch: Sending Pushbullet API trigger packet...</p>
                        <p className="text-orange-400">[08:24:36] Pushbullet network response: Alert broadcasted successfully.</p>
                      </>
                    )}
                  </div>
                </div>

              </motion.div>
            )}

          </div>

        </div>

      </section>

      {/* Futuristic Orbiting Technology Stack Section */}
      <section id="techstack" className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-24 border-t border-white/5">
        
        <div className="text-center mb-16">
          <span className="font-mono text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-3">SYSTEM SOFTWARE & HARDWARE</span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase leading-none">THE TECHNOLOGICAL GRID</h2>
          <p className="text-sm text-zinc-400 max-w-2xl mx-auto mt-4 leading-relaxed">
            Highly integrated components connecting hardware transducers on site to cloud-based analytics dashboards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 font-mono text-[10px]">
          
          <GlassCard className="p-5 flex flex-col justify-between min-h-[160px] border-white/5">
            <div>
              <span className="text-cyan-400 font-bold block mb-2 tracking-widest uppercase">EDGE PROCESSING</span>
              <h4 className="text-sm font-bold text-white font-sans uppercase">ESP32 Core Module</h4>
              <p className="text-[11px] text-zinc-400 leading-relaxed mt-2 font-sans">
                Dual core microcontroller running local calibration functions, reading analog sensors, and driving ventilation fan switches.
              </p>
            </div>
            <div className="border-t border-white/5 pt-3 mt-4 text-zinc-500 font-bold tracking-wider uppercase text-[9px]">
              C++ • RTOS THREADS
            </div>
          </GlassCard>

          <GlassCard className="p-5 flex flex-col justify-between min-h-[160px] border-white/5">
            <div>
              <span className="text-emerald-400 font-bold block mb-2 tracking-widest uppercase">CLOUD TELEMETRY</span>
              <h4 className="text-sm font-bold text-white font-sans uppercase">ThingSpeak Database</h4>
              <p className="text-[11px] text-zinc-400 leading-relaxed mt-2 font-sans">
                Secure time-series database channels that log chronological parameters, handle REST API pushes, and compile analytics datasets.
              </p>
            </div>
            <div className="border-t border-white/5 pt-3 mt-4 text-zinc-500 font-bold tracking-wider uppercase text-[9px]">
              REST API • CSV EXPORT
            </div>
          </GlassCard>

          <GlassCard className="p-5 flex flex-col justify-between min-h-[160px] border-white/5">
            <div>
              <span className="text-purple-400 font-bold block mb-2 tracking-widest uppercase">DISPATCH ALERTS</span>
              <h4 className="text-sm font-bold text-white font-sans uppercase">Pushbullet API Channel</h4>
              <p className="text-[11px] text-zinc-400 leading-relaxed mt-2 font-sans">
                Broadcasting webhook triggers to target mobile phones immediately, securing active containment alerts under a second.
              </p>
            </div>
            <div className="border-t border-white/5 pt-3 mt-4 text-zinc-500 font-bold tracking-wider uppercase text-[9px]">
              PUSH PROTOCOL • HTTPS SECURE
            </div>
          </GlassCard>

          <GlassCard className="p-5 flex flex-col justify-between min-h-[160px] border-white/5">
            <div>
              <span className="text-orange-400 font-bold block mb-2 tracking-widest uppercase">FRONTEND ARCHITECTURE</span>
              <h4 className="text-sm font-bold text-white font-sans uppercase">Next.js & Tailwind CSS</h4>
              <p className="text-[11px] text-zinc-400 leading-relaxed mt-2 font-sans">
                Premium dashboard interface with high-density visualizers, interactive simulations, and responsive custom styling.
              </p>
            </div>
            <div className="border-t border-white/5 pt-3 mt-4 text-zinc-500 font-bold tracking-wider uppercase text-[9px]">
              TYPESCRIPT • FRAMER MOTION
            </div>
          </GlassCard>

        </div>
      </section>

      {/* Professional startup-style Footer */}
      <footer className="relative z-10 border-t border-white/5 bg-black/80 py-16 px-6 lg:px-16 text-xs text-zinc-500 font-mono">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-cyan-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                <Cpu className="text-black stroke-[2.5px]" size={16} />
              </div>
              <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wider">GASGUARD AI</h4>
            </div>
            <p className="text-xs text-zinc-400 max-w-sm leading-relaxed">
              An advanced, competition-grade IoT ecosystem designed for real-time atmospheric risk calculation, edge logic, and localized device actuation.
            </p>
            <div className="flex gap-4 pt-2">
              <span className="hover:text-white transition-colors cursor-pointer text-[10px]">RV College of Engineering</span>
              <span className="text-zinc-700">|</span>
              <span className="hover:text-white transition-colors cursor-pointer text-[10px]">Environment Sciences EL Project</span>
            </div>
          </div>

          <div>
            <h5 className="text-[11px] font-bold text-white uppercase tracking-wider mb-4 font-mono">Platform Nodes</h5>
            <ul className="space-y-2 text-[11px]">
              <li><a href="#features" className="hover:text-white transition-colors">System Capabilities</a></li>
              <li><a href="#architecture" className="hover:text-white transition-colors">Hardware Flow Chart</a></li>
              <li><a href="#showcase" className="hover:text-white transition-colors">HUD Console Simulation</a></li>
              <li><a href="#techstack" className="hover:text-white transition-colors">Integrated Technologies</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-[11px] font-bold text-white uppercase tracking-wider mb-4 font-mono">Contact Lab</h5>
            <ul className="space-y-3 text-[11px] text-zinc-400">
              <li className="flex items-start gap-2">
                <MapPin size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                <span>RV College of Engineering, Mysore Road, Bengaluru, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-emerald-400 shrink-0" />
                <span>research.env@rvce.edu.in</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span>© 2026 GasGuard AI. Licensed for academic competition assessment.</span>
          </div>
          <div className="flex items-center gap-6 text-zinc-400 font-semibold uppercase tracking-wider text-[9px]">
            <span className="hover:text-white transition-colors cursor-pointer">Security Protocol</span>
            <span className="hover:text-white transition-colors cursor-pointer">API Agreement</span>
            <span className="hover:text-white transition-colors cursor-pointer">SLA Status: Operational</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
