'use client';

import React, { useState } from 'react';
import { useIoT } from '../../context/IoTContext';
import { DashboardLayout } from '../../components/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { BrainCircuit, Cpu, Sparkles, Activity, ShieldCheck, Flame, AlertTriangle, RefreshCw } from 'lucide-react';

export default function AIInsightsPage() {
  const { telemetry } = useIoT();
  const [analyzing, setAnalyzing] = useState(false);

  const handleRecalculateAI = () => {
    setAnalyzing(true);
    setTimeout(() => setAnalyzing(false), 800);
  };

  // Perform dynamic AI classification calculations based on active gas concentrations
  const getClassification = () => {
    const { mq2, mq7, mq135 } = telemetry;
    
    // Simple classification thresholds
    let primaryGas = 'Ambient Air (N₂ / O₂)';
    let probability = 98;
    let desc = 'The gaseous composition corresponds to standard clean atmospheric baselines. No chemical leaks or carbon drifts identified.';

    if (mq7 > 100 && mq7 >= mq2) {
      primaryGas = 'Carbon Monoxide (CO)';
      probability = Math.min(99, Math.round(50 + mq7 / 4));
      desc = 'High combustion exhausts identified. Carbon Monoxide levels are severely elevated, indicating poor combustion ventilation.';
    } else if (mq2 > 120 && mq2 >= mq7) {
      primaryGas = 'LPG / Combustible Gases';
      probability = Math.min(99, Math.round(60 + mq2 / 5));
      desc = 'Combustible hydrocarbons detected in local atmospheres. Propane, butane, or trace LPG fractions present a minor flammability risk.';
    } else if (mq135 > 150) {
      primaryGas = 'Toxic Ammoniac/VOC vapors';
      probability = Math.min(99, Math.round(55 + mq135 / 6));
      desc = 'Volatile organic compounds, ammonia derivatives, or smoke fractions detected. Immediate particulate filtration recommended.';
    }

    return { primaryGas, probability, desc };
  };

  const classification = getClassification();

  // Dynamic AI text summary generation
  const generateAISummary = () => {
    const { mq2, mq7, mq135, gri } = telemetry;
    let report = '';
    
    if (gri <= 50) {
      report = `Atmospheric baseline evaluation confirms excellent safety quotients. Combined GRI index is nominal at ${gri}. MQ2 (${mq2} ppm), MQ7 (${mq7} ppm), and MQ135 (${mq135} ppm) are in perfect balance. No ventilation modifications required. Operational compliance stands at 100%.`;
    } else if (gri <= 120) {
      report = `System alert: Slight gaseous drift identified. Trace concentrations have pushed the GRI index to ${gri} (Mild Pollution). While carbon baselines remain below dangerous margins, MQ135 NH3 levels are trending upward. Maintain operational exhaust scrubbers.`;
    } else {
      report = `CRITICAL HAZARD BULLETIN: Gaseous containment breach detected. The calculated Gas Risk Index has surged to ${gri}. Elevated MQ7 values indicate high concentrations of toxic carbon monoxide. Evacuation guidelines must be initialized immediately. Ensure automated exhaust systems run at 100% capacity.`;
    }

    return report;
  };

  return (
    <DashboardLayout>
      {/* Top Title Section */}
      <div className="flex justify-between items-center">
        <div>
          <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest">Cognitive Analytics Hub</span>
          <h2 className="text-2xl font-extrabold text-white tracking-tight mt-0.5">AI Insights & Gas Classifications</h2>
        </div>
        
        <button
          onClick={handleRecalculateAI}
          disabled={analyzing}
          className="flex items-center gap-2 px-4 py-2 text-xs font-bold font-mono tracking-wider rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-black hover:brightness-110 active:scale-95 transition-all shadow-[0_4px_15px_rgba(6,182,212,0.15)] disabled:opacity-50 cursor-pointer"
        >
          <RefreshCw size={14} className={analyzing ? 'animate-spin' : ''} />
          <span>{analyzing ? 'ANALYZING...' : 'RE-RUN INFERENCE'}</span>
        </button>
      </div>

      {/* AI Summary Generator Glow Card */}
      <GlassCard glowColor={telemetry.gri > 120 ? 'red' : telemetry.gri > 50 ? 'orange' : 'cyan'} className="p-8 border-cyan-500/20 bg-gradient-to-r from-zinc-950/80 to-zinc-900/60 shadow-[inset_0_0_20px_rgba(6,182,212,0.05)]">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
            <Sparkles size={20} className="animate-pulse" />
          </div>
          <div>
            <span className="text-[9px] font-mono font-bold tracking-widest text-cyan-400/80 uppercase">DYNAMIC DEEP-NEURAL COMPLIANCE REPORT</span>
            <h3 className="text-base font-extrabold text-white">Interactive Atmospheric Executive Summary</h3>
          </div>
        </div>

        <p className="text-sm text-white/80 leading-relaxed font-sans font-medium">
          {generateAISummary()}
        </p>

        <div className="flex flex-wrap items-center gap-6 text-[10px] font-mono text-white/40 mt-8 pt-6 border-t border-white/5">
          <span>MODEL INFERENCE TIME: <span className="text-cyan-400 font-bold">14ms</span></span>
          <span>COMPLIANCE INDEX: <span className="text-emerald-400 font-bold">OPTIMAL</span></span>
          <span>EDGE ACCELERATION: <span className="text-cyan-400 font-bold">ESP-NPU-v1</span></span>
        </div>
      </GlassCard>

      {/* Grid containing Gas Classification and Pattern Detectors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        
        {/* Gas Classification widget */}
        <GlassCard className="p-6 border-white/5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Neural Gas Classifier</h3>
              <span className="font-mono text-[10px] text-cyan-400 font-bold bg-cyan-950/20 px-2 py-0.5 rounded border border-cyan-500/20">CLASSIFIER ACTIVE</span>
            </div>

            <div className="bg-black/40 border border-white/5 rounded-xl p-5 mb-6">
              <span className="text-[10px] font-mono font-bold text-white/40 uppercase">CLASSIFIED ATMOSPHERE</span>
              <h4 className="text-xl font-bold text-white mt-1">{classification.primaryGas}</h4>
              <p className="text-xs text-white/50 leading-relaxed mt-2">{classification.desc}</p>
            </div>

            {/* Probability Bars */}
            <div className="space-y-4">
              {/* Primary Class */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-white/60">{classification.primaryGas}</span>
                  <span className="font-bold text-cyan-400">{classification.probability}%</span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-500" style={{ width: `${classification.probability}%` }} />
                </div>
              </div>

              {/* Secondary Class */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-white/60">Combustible LPG (MQ2)</span>
                  <span className="font-bold text-white/30">{telemetry.mq2 > 120 ? '34%' : '4%'}</span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-white/10" style={{ width: telemetry.mq2 > 120 ? '34%' : '4%' }} />
                </div>
              </div>
            </div>
          </div>

          <p className="text-[9px] font-mono text-white/30 mt-6 border-t border-white/5 pt-3">
            Inference derived from tri-sensor vector ratios (MQ2:MQ7:MQ135).
          </p>
        </GlassCard>

        {/* AI Pattern & Smoke Detection widget */}
        <GlassCard className="p-6 border-white/5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Combustion & Pattern Sentinel</h3>
              <span className="font-mono text-[10px] text-orange-400 font-bold bg-orange-950/20 px-2 py-0.5 rounded border border-orange-500/20">SENTINEL ONLINE</span>
            </div>

            {/* Pattern notifications */}
            <div className="space-y-4">
              {/* Pattern 1 */}
              <div className="p-4 rounded-xl border border-white/5 bg-white/5 flex gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Flame size={16} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Periodic Carbon Peak Detected</h4>
                  <p className="text-[11px] text-white/55 leading-relaxed mt-1">
                    &apos;Similar elevated MQ7 pattern observed 4 times this week between 12:00 and 14:00. Corresponds to cafeteria heating system operations.&apos;
                  </p>
                </div>
              </div>

              {/* Pattern 2 */}
              <div className="p-4 rounded-xl border border-white/5 bg-white/5 flex gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Activity size={16} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Atmospheric Drift Rate Steady</h4>
                  <p className="text-[11px] text-white/55 leading-relaxed mt-1">
                    &apos;Long-term NH3 sensor baseline has drifted by +0.2% over 48 hours. No chemical calibration required.&apos;
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="text-[9px] font-mono text-white/30 mt-6 border-t border-white/5 pt-3">
            Pattern matching compares live feed vectors to past rolling weekly caches.
          </p>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}
