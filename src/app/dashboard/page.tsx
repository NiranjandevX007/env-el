'use client';

import React, { useState, useEffect } from 'react';
import { useIoT } from '../../context/IoTContext';
import { DashboardLayout } from '../../components/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { CircularGauge } from '../../components/CircularGauge';
import { 
  Activity, 
  AlertTriangle, 
  Flame, 
  ShieldAlert, 
  ShieldCheck, 
  Cpu, 
  Database, 
  TrendingUp, 
  TrendingDown, 
  Radio, 
  Zap, 
  Clock, 
  Sparkles,
  MessageSquare
} from 'lucide-react';

export default function DashboardPage() {
  const {
    telemetry,
    history,
    status,
    sensorHealth,
    activeAlerts,
    alertHistory,
    eventTimeline,
    isDeveloperMode,
    triggerMockLeak,
    connectionStatus
  } = useIoT();

  // AI Copilot State
  const [copilotTab, setCopilotTab] = useState<'status' | 'gri' | 'predict' | 'actions'>('status');
  const [copilotText, setCopilotText] = useState<string>('');
  const [isCopilotThinking, setIsCopilotThinking] = useState<boolean>(false);

  // Computed Executive Summary Metrics
  const airQualityScore = Math.max(0, 100 - Math.round(telemetry.gri / 3));
  const highestRiskToday = Math.max(...history.map(h => h.gri), telemetry.gri);
  const totalAlertsCount = activeAlerts.length + alertHistory.length;
  
  const getDeviceHealth = () => {
    if (connectionStatus === 'connected') return '98% Optimal';
    if (connectionStatus === 'connecting') return 'Syncing...';
    return '0% Offline';
  };

  // Helper to get status color config
  const getStatusColor = (currentStatus: string) => {
    switch (currentStatus) {
      case 'Safe':
        return {
          bg: 'bg-emerald-500/10 border-emerald-500/30',
          text: 'text-emerald-400',
          glow: 'green' as const,
          label: 'SECURE ATMOSPHERE'
        };
      case 'Mild Pollution':
        return {
          bg: 'bg-orange-500/10 border-orange-500/30',
          text: 'text-orange-400',
          glow: 'orange' as const,
          label: 'ELEVATED GAS DETECTED'
        };
      case 'Hazardous':
        return {
          bg: 'bg-red-500/10 border-red-500/30',
          text: 'text-red-400',
          glow: 'red' as const,
          label: 'DANGEROUS LEAK DETECTED'
        };
      default:
        return {
          bg: 'bg-red-700/20 border-red-600/40',
          text: 'text-red-500 animate-pulse',
          glow: 'red' as const,
          label: 'CRITICAL ENVIRONMENTAL BREACH'
        };
    }
  };

  const statusConfig = getStatusColor(status);

  // Trigger AI Copilot Thinking Cycles
  useEffect(() => {
    setIsCopilotThinking(true);
    const timer = setTimeout(() => {
      setIsCopilotThinking(false);
      
      switch (copilotTab) {
        case 'status':
          setCopilotText(
            `Active gaseous concentrations register as: MQ2 (LPG/Combustibles) at ${telemetry.mq2} ppm, MQ7 (Carbon Monoxide) at ${telemetry.mq7} ppm, and MQ135 (Toxic vapors) at ${telemetry.mq135} ppm. The atmospheric state compiles to a Gas Risk Index (GRI) of ${telemetry.gri}, marking a '${status.toUpperCase()}' environmental containment state.`
          );
          break;
        case 'gri':
          setCopilotText(
            `The dynamic Gas Risk Index drifted to ${telemetry.gri} due to edge calculations: GRI = 0.35*(${telemetry.mq2} ppm MQ2) + 0.40*(${telemetry.mq7} ppm MQ7) + 0.25*(${telemetry.mq135} ppm MQ135). The primary driver of the index shift is currently ${telemetry.mq7 > telemetry.mq2 ? 'MQ7 Carbon Monoxide' : 'MQ2 Hydrocarbons'} with an active toxicity contribution of ${Math.round(((telemetry.mq7 * 0.40) / (telemetry.gri || 1)) * 100)}%.`
          );
          break;
        case 'predict':
          setCopilotText(
            `AI prediction models anticipate a stable atmospheric trend over the next 15 minutes. Forecast indices place the GRI score at ${Math.round(telemetry.gri * 0.95)} – ${Math.round(telemetry.gri * 1.05)} GRI, assuming active extractor fans continue cycling at optimal threshold profiles.`
          );
          break;
        case 'actions':
          setCopilotText(
            telemetry.gri > 120 
              ? `IMMEDIATE ADVISORY: Evacuate local Zone B workspace immediately. Enable exhaust ventilation fans to 100% maximum capacity, dispatch emergency SMS alert packets, and verify audible piezoceramic alarms are actively sounding.`
              : `ADVISORY: Telemetry levels are within normal parameters. Keep exhaust dampers in standby (15% circulation loop). No manual intervention required.`
          );
          break;
      }
    }, 600);
  }, [copilotTab, telemetry, status]);

  // Sparkline Generator helper (creates an SVG path based on telemetry history)
  const generateSparkline = (key: 'mq2' | 'mq7' | 'mq135') => {
    const points = history.slice(-15);
    if (points.length === 0) return '';
    const maxVal = Math.max(...history.map(h => h[key]), 100);
    const minVal = Math.min(...history.map(h => h[key]), 0);
    const range = maxVal - minVal || 1;

    const width = 120;
    const height = 36;
    const padding = 2;

    const coords = points.map((p, idx) => {
      const x = (idx / (points.length - 1)) * (width - padding * 2) + padding;
      const y = height - ((p[key] - minVal) / range) * (height - padding * 2) - padding;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });

    return coords.join(' ');
  };

  // Determine trend relative to previous telemetry value
  const getTrend = (key: 'mq2' | 'mq7' | 'mq135' | 'gri') => {
    if (history.length < 2) return { direction: 'stable', icon: Zap, color: 'text-white/40' };
    const curr = telemetry[key];
    const prev = history[history.length - 2][key];
    if (curr > prev) {
      return { direction: 'rising', icon: TrendingUp, color: 'text-red-400' };
    } else if (curr < prev) {
      return { direction: 'falling', icon: TrendingDown, color: 'text-emerald-400' };
    }
    return { direction: 'stable', icon: Zap, color: 'text-cyan-400/50' };
  };

  const griTrend = getTrend('gri');

  return (
    <DashboardLayout>
      {/* 4-Card Executive Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {/* Card 1: Overall Risk */}
        <GlassCard glowColor={statusConfig.glow} className={`flex flex-col justify-between p-5 border ${statusConfig.bg}`}>
          <span className="text-[9px] font-mono font-bold text-white/40 uppercase">ATMOSPHERIC STATE</span>
          <div className="my-3">
            <span className={`text-2xl font-extrabold tracking-tight block ${statusConfig.text}`}>
              {status.toUpperCase()}
            </span>
            <span className="text-[10px] text-white/50 block mt-1 font-mono">{statusConfig.label}</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[9px] text-white/30">
            {status === 'Safe' ? <ShieldCheck size={10} className="text-emerald-400" /> : <ShieldAlert size={10} className="text-red-400 animate-bounce" />}
            <span>ACTIVE CONTAINMENT</span>
          </div>
        </GlassCard>

        {/* Card 2: Peak Risk */}
        <GlassCard className="p-5 border-white/5 flex flex-col justify-between">
          <span className="text-[9px] font-mono font-bold text-white/40 uppercase">PEAK DANGER INDEX</span>
          <div className="my-3">
            <span className="text-2xl font-extrabold tracking-tight block text-orange-400 font-mono">
              {highestRiskToday} GRI
            </span>
            <span className="text-[10px] text-white/50 block mt-1 font-mono">Maximum Logged Peak</span>
          </div>
          <span className="text-[9px] font-mono text-white/30 flex items-center gap-1">
            <TrendingUp size={10} className="text-orange-400" />
            <span>DAILY SPIKE BASELINE</span>
          </span>
        </GlassCard>

        {/* Card 3: Ingress Registry alerts */}
        <GlassCard className="p-5 border-white/5 flex flex-col justify-between">
          <span className="text-[9px] font-mono font-bold text-white/40 uppercase">TOTAL SYSTEM INCIDENTS</span>
          <div className="my-3">
            <span className="text-2xl font-extrabold tracking-tight block text-red-400 font-mono">
              {totalAlertsCount} ALERTS
            </span>
            <span className="text-[10px] text-white/50 block mt-1 font-mono">Unresolved & Historical</span>
          </div>
          <span className="text-[9px] font-mono text-white/30 flex items-center gap-1">
            <Flame size={10} className="text-red-400" />
            <span>PUSHBULLET API LINKED</span>
          </span>
        </GlassCard>

        {/* Card 4: Device Health */}
        <GlassCard className="p-5 border-white/5 flex flex-col justify-between">
          <span className="text-[9px] font-mono font-bold text-white/40 uppercase">EDGE DEVICE STABILITY</span>
          <div className="my-3">
            <span className="text-2xl font-extrabold tracking-tight block text-cyan-400 font-mono">
              {getDeviceHealth()}
            </span>
            <span className="text-[10px] text-white/50 block mt-1 font-mono">IP: {telemetry.gri > 0 ? '192.168.1.145' : 'Offline'}</span>
          </div>
          <span className="text-[9px] font-mono text-white/30 flex items-center gap-1">
            <Radio size={10} className="text-cyan-400" />
            <span>ESP32 TRANSCEIVER</span>
          </span>
        </GlassCard>

        {/* Card 5: Air Quality Score */}
        <GlassCard className="p-5 border-white/5 flex flex-col justify-between">
          <span className="text-[9px] font-mono font-bold text-white/40 uppercase">AIR QUALITY SCORE</span>
          <div className="my-3">
            <span className="text-2xl font-extrabold tracking-tight block text-emerald-400 font-mono">
              {airQualityScore} / 100
            </span>
            <span className="text-[10px] text-white/50 block mt-1 font-mono">Relative Purity Score</span>
          </div>
          <span className="text-[9px] font-mono text-white/30 flex items-center gap-1">
            <ShieldCheck size={10} className="text-emerald-400" />
            <span>OPTIMAL HEAP SPACE</span>
          </span>
        </GlassCard>
      </div>

      {/* Grid containing Circular Gauge and Sensor Pods */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        
        {/* GRI Circular dial Card */}
        <GlassCard className="flex flex-col items-center justify-center p-6 text-center lg:col-span-1 border-white/5">
          <div className="w-full flex justify-between items-center mb-6">
            <span className="text-xs font-bold text-white/70 tracking-wide uppercase">Environmental Score</span>
            <div className={`flex items-center gap-1 font-mono text-xs ${griTrend.color}`}>
              <griTrend.icon size={14} />
              <span className="font-bold uppercase tracking-wider">{griTrend.direction}</span>
            </div>
          </div>
          
          <CircularGauge value={telemetry.gri} />

          <p className="text-[11px] text-white/40 leading-relaxed max-w-xs mt-6">
            Calculated as: <span className="font-mono text-white/60">GRI = 0.35×MQ2 + 0.40×MQ7 + 0.25×MQ135</span> based on RVCE EL calibration baselines.
          </p>
        </GlassCard>

        {/* Interactive Sensor Cards Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* MQ2 POD */}
          <GlassCard className="flex flex-col justify-between p-6 border-white/5 hover:border-cyan-500/20 hover:shadow-[0_0_15px_rgba(6,182,212,0.05)] transition-all duration-300">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono font-bold text-white/40 uppercase">COMBUS/LPG</span>
                <h3 className="text-lg font-bold text-white mt-0.5">MQ2 Sensor</h3>
              </div>
              <span className={`w-2 h-2 rounded-full ${telemetry.mq2 > 120 ? 'bg-orange-500 animate-ping' : 'bg-cyan-500'}`} />
            </div>

            <div className="my-6">
              <span className="text-4xl font-extrabold text-white tracking-tight font-mono">{telemetry.mq2}</span>
              <span className="text-xs text-white/30 font-bold ml-1.5 uppercase font-mono">PPM</span>
            </div>

            {/* Micro Sparkline line */}
            <div className="h-10 w-full mb-4">
              <svg width="100%" height="36" className="overflow-visible">
                <polyline
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={generateSparkline('mq2')}
                />
              </svg>
            </div>

            <div className="flex justify-between items-center text-[9px] font-mono text-white/30 border-t border-white/5 pt-3">
              <span>LIMIT: 120 / 250</span>
              <span className="flex items-center gap-1 font-bold text-emerald-400">
                <ShieldCheck size={10} />
                <span>ONLINE</span>
              </span>
            </div>
          </GlassCard>

          {/* MQ7 POD */}
          <GlassCard className="flex flex-col justify-between p-6 border-white/5 hover:border-orange-500/20 hover:shadow-[0_0_15px_rgba(249,115,22,0.05)] transition-all duration-300">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono font-bold text-white/40 uppercase">CARB MONOXIDE</span>
                <h3 className="text-lg font-bold text-white mt-0.5">MQ7 Sensor</h3>
              </div>
              <span className={`w-2 h-2 rounded-full ${telemetry.mq7 > 100 ? 'bg-red-500 animate-ping' : 'bg-orange-500'}`} />
            </div>

            <div className="my-6">
              <span className="text-4xl font-extrabold text-white tracking-tight font-mono">{telemetry.mq7}</span>
              <span className="text-xs text-white/30 font-bold ml-1.5 uppercase font-mono">PPM</span>
            </div>

            {/* Micro Sparkline line */}
            <div className="h-10 w-full mb-4">
              <svg width="100%" height="36" className="overflow-visible">
                <polyline
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={generateSparkline('mq7')}
                />
              </svg>
            </div>

            <div className="flex justify-between items-center text-[9px] font-mono text-white/30 border-t border-white/5 pt-3">
              <span>LIMIT: 100 / 200</span>
              <span className="flex items-center gap-1 font-bold text-emerald-400">
                <ShieldCheck size={10} />
                <span>ONLINE</span>
              </span>
            </div>
          </GlassCard>

          {/* MQ135 POD */}
          <GlassCard className="flex flex-col justify-between p-6 border-white/5 hover:border-teal-500/20 hover:shadow-[0_0_15px_rgba(20,184,166,0.05)] transition-all duration-300">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono font-bold text-white/40 uppercase">AMMONIA/NH3</span>
                <h3 className="text-lg font-bold text-white mt-0.5">MQ135 Sensor</h3>
              </div>
              <span className={`w-2 h-2 rounded-full ${telemetry.mq135 > 150 ? 'bg-orange-500 animate-ping' : 'bg-teal-500'}`} />
            </div>

            <div className="my-6">
              <span className="text-4xl font-extrabold text-white tracking-tight font-mono">{telemetry.mq135}</span>
              <span className="text-xs text-white/30 font-bold ml-1.5 uppercase font-mono">PPM</span>
            </div>

            {/* Micro Sparkline line */}
            <div className="h-10 w-full mb-4">
              <svg width="100%" height="36" className="overflow-visible">
                <polyline
                  fill="none"
                  stroke="#14b8a6"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={generateSparkline('mq135')}
                />
              </svg>
            </div>

            <div className="flex justify-between items-center text-[9px] font-mono text-white/30 border-t border-white/5 pt-3">
              <span>LIMIT: 150 / 300</span>
              <span className="flex items-center gap-1 font-bold text-emerald-400">
                <ShieldCheck size={10} />
                <span>ONLINE</span>
              </span>
            </div>
          </GlassCard>

        </div>
      </div>

      {/* Auxiliary widgets: AI advisor, diagnostic tools, simulator controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        
        {/* Dynamic AI Copilot Panel */}
        <GlassCard className="p-6 border-white/5 lg:col-span-2 flex flex-col justify-between relative overflow-hidden bg-black/55 shadow-[0_4px_30px_rgba(6,182,212,0.02)]">
          <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-cyan-400 animate-pulse" />
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">GasGuard AI Assistant Copilot</h4>
              </div>
              <span className="font-mono text-[8px] font-bold text-cyan-400 px-2 py-0.5 rounded border border-cyan-500/20 bg-cyan-500/5">MODEL v2.0 READY</span>
            </div>

            {/* Tab Selection */}
            <div className="grid grid-cols-4 gap-1 mb-4 font-mono text-[9px] font-bold">
              <button 
                onClick={() => setCopilotTab('status')}
                className={`py-1.5 rounded-lg border transition-all cursor-pointer ${copilotTab === 'status' ? 'bg-cyan-500 border-cyan-500 text-black animate-glow-border' : 'border-white/5 hover:border-white/10 bg-white/5 text-white/60'}`}
              >
                ENV STATUS
              </button>
              <button 
                onClick={() => setCopilotTab('gri')}
                className={`py-1.5 rounded-lg border transition-all cursor-pointer ${copilotTab === 'gri' ? 'bg-cyan-500 border-cyan-500 text-black animate-glow-border' : 'border-white/5 hover:border-white/10 bg-white/5 text-white/60'}`}
              >
                GRI ANALYSIS
              </button>
              <button 
                onClick={() => setCopilotTab('predict')}
                className={`py-1.5 rounded-lg border transition-all cursor-pointer ${copilotTab === 'predict' ? 'bg-cyan-500 border-cyan-500 text-black animate-glow-border' : 'border-white/5 hover:border-white/10 bg-white/5 text-white/60'}`}
              >
                RISK FORECAST
              </button>
              <button 
                onClick={() => setCopilotTab('actions')}
                className={`py-1.5 rounded-lg border transition-all cursor-pointer ${copilotTab === 'actions' ? 'bg-cyan-500 border-cyan-500 text-black animate-glow-border' : 'border-white/5 hover:border-white/10 bg-white/5 text-white/60'}`}
              >
                ADVISORIES
              </button>
            </div>

            {/* Copilot Response Block */}
            {isCopilotThinking ? (
              <div className="py-6 space-y-2">
                <div className="h-3.5 bg-white/5 rounded-full w-3/4 animate-pulse" />
                <div className="h-3.5 bg-white/5 rounded-full w-5/6 animate-pulse" />
                <div className="h-3.5 bg-white/5 rounded-full w-2/3 animate-pulse" />
              </div>
            ) : (
              <div className="p-3.5 rounded-xl border border-white/5 bg-white/5 text-xs text-white/80 leading-relaxed font-sans min-h-[85px] flex items-start gap-2.5">
                <MessageSquare size={16} className="text-cyan-400 shrink-0 mt-0.5 animate-bounce" style={{ animationDuration: '3s' }} />
                <p>{copilotText}</p>
              </div>
            )}
          </div>

          <div className="flex justify-between items-center text-[8px] font-mono text-white/30 pt-3 border-t border-white/5 mt-4">
            <span>LLM TEMPERATURE: 0.15 (EXPLICIT)</span>
            <span className="font-bold">STATUS: COMPILING CONTEXT</span>
          </div>
        </GlassCard>

        {/* Presenter interactive mock-leak injector */}
        <GlassCard className="p-6 border-white/5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Presenter Injector</h4>
              <span className="font-mono text-[9px] text-cyan-400 bg-cyan-950/20 border border-cyan-500/20 px-2 py-0.5 rounded font-bold uppercase">Simulation Tool</span>
            </div>
            <p className="text-xs text-white/50 leading-relaxed mb-6">
              Inject a simulated heavy gas leak to trigger visual hazard flags, audible alarms, and AI mitigations.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => triggerMockLeak('MQ2')}
              className="py-2.5 text-[10px] font-mono font-bold rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 bg-cyan-500/5 text-cyan-400 hover:bg-cyan-500/10 active:scale-95 transition-all cursor-pointer text-center animate-pulse"
            >
              LEAK MQ2
            </button>
            <button
              onClick={() => triggerMockLeak('MQ7')}
              className="py-2.5 text-[10px] font-mono font-bold rounded-lg border border-orange-500/20 hover:border-orange-500/50 bg-orange-500/5 text-orange-400 hover:bg-orange-500/10 active:scale-95 transition-all cursor-pointer text-center"
            >
              LEAK MQ7
            </button>
            <button
              onClick={() => triggerMockLeak('MQ135')}
              className="py-2.5 text-[10px] font-mono font-bold rounded-lg border border-teal-500/20 hover:border-teal-500/50 bg-teal-500/5 text-teal-400 hover:bg-teal-500/10 active:scale-95 transition-all cursor-pointer text-center font-bold"
            >
              LEAK MQ135
            </button>
          </div>
        </GlassCard>
      </div>

      {/* Grid containing Live ThingSpeak details, timeline, sensor health */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        
        {/* Real-time Connection / Live ThingSpeak JSON Node */}
        <GlassCard className="p-6 border-white/5 flex flex-col justify-between lg:col-span-1">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Database size={16} className="text-cyan-400" />
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">ThingSpeak Live Data Feed</h4>
            </div>
            <p className="text-[11px] text-white/55 leading-relaxed mb-4">
              Currently synched telemetry JSON node retrieved from cloud servers:
            </p>
          </div>

          <div className="flex-1 bg-black/60 border border-white/5 rounded-xl p-4 font-mono text-[9px] text-emerald-400/90 overflow-x-auto min-h-[120px] max-h-[160px] select-all">
            {`{
  "channel_id": "${isDeveloperMode ? 'SIM_CH_92819' : 'THING_CHANNEL_LIVE'}",
  "status": "${connectionStatus === 'connected' ? 'OK' : 'OFFLINE'}",
  "updated_at": "${new Date().toISOString()}",
  "telemetry": {
    "field1_mq2": "${telemetry.mq2}",
    "field2_mq7": "${telemetry.mq7}",
    "field3_mq135": "${telemetry.mq135}",
    "gri_calculated": "${telemetry.gri}"
  }
}`}
          </div>

          <div className="text-[9px] font-mono text-white/30 mt-3 flex justify-between items-center">
            <span>SYNC CYCLE: 5S</span>
            <span>MODE: {isDeveloperMode ? 'MOCK SIM' : 'LIVE API'}</span>
          </div>
        </GlassCard>

        {/* Sensor Health Monitoring Card */}
        <GlassCard className="p-6 border-white/5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Sensor Health Matrix</h4>
              <span className="font-mono text-[9px] text-emerald-400 bg-emerald-950/20 border border-emerald-500/20 px-2 py-0.5 rounded font-bold">ALL OPTIMAL</span>
            </div>
            
            <div className="space-y-4">
              {/* MQ2 */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-white/60">MQ2 (Hydrocarbon/LPG)</span>
                  <span className="font-bold text-cyan-400">{sensorHealth.mq2.toFixed(1)}%</span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-500 transition-all duration-500" style={{ width: `${sensorHealth.mq2}%` }} />
                </div>
              </div>

              {/* MQ7 */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-white/60">MQ7 (Carbon Monoxide)</span>
                  <span className="font-bold text-orange-400">{sensorHealth.mq7.toFixed(1)}%</span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-500 transition-all duration-500" style={{ width: `${sensorHealth.mq7}%` }} />
                </div>
              </div>

              {/* MQ135 */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-white/60">MQ135 (Air Toxins/NH3)</span>
                  <span className="font-bold text-teal-400">{sensorHealth.mq135.toFixed(1)}%</span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-teal-500 transition-all duration-500" style={{ width: `${sensorHealth.mq135}%` }} />
                </div>
              </div>
            </div>
          </div>

          <p className="text-[9px] font-mono text-white/30 mt-6 border-t border-white/5 pt-3">
            Health scores reflect chemical drift and signal variance baselines.
          </p>
        </GlassCard>

        {/* Live Incident Event Timeline */}
        <GlassCard className="p-6 border-white/5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Incident Registry</h4>
            <Clock size={14} className="text-white/30" />
          </div>

          <div className="flex-1 overflow-y-auto space-y-3.5 max-h-[180px] pr-2">
            {eventTimeline.slice(0, 4).map((evt, idx) => {
              const dotColors = {
                success: 'bg-emerald-500 shadow-emerald-500/50',
                info: 'bg-cyan-500 shadow-cyan-500/50',
                warning: 'bg-amber-500 shadow-amber-500/50',
                error: 'bg-red-500 shadow-red-500/50 animate-pulse'
              };

              return (
                <div key={evt.id || idx} className="flex gap-3 text-[11px] leading-relaxed">
                  <div className="flex flex-col items-center">
                    <div className={`w-2 h-2 rounded-full mt-1.5 ${dotColors[evt.type as keyof typeof dotColors]}`} />
                    <div className="w-[1px] flex-1 bg-white/5 mt-1" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-white/30">{evt.time}</span>
                    <p className="text-white/70 font-sans mt-0.5">{evt.event}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-[9px] font-mono text-white/30 border-t border-white/5 pt-3 mt-4 text-center">
            LAST COMPLETED SCRUBBER CYCLE: 12 MINS AGO
          </div>
        </GlassCard>

      </div>
    </DashboardLayout>
  );
}
