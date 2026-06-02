'use client';

import React from 'react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { 
  Award, 
  Cpu, 
  Settings, 
  Database, 
  Flame, 
  Zap, 
  CheckCircle2, 
  Compass, 
  TrendingUp, 
  ArrowRight, 
  Layers,
  FileText
} from 'lucide-react';

export default function ProjectShowcasePage() {
  const hardwareComponents = [
    { name: 'ESP32 DevKit v1', type: 'Microcontroller', desc: 'Dual-core 240MHz Tensilica processor with integrated WiFi & Bluetooth BLE modules acting as the primary edge ingestion engine.' },
    { name: 'MQ2 Sensor', type: 'Gas Transducer', desc: 'Highly sensitive SnO2 sensor mapping Combustible Hydrocarbons, LPG, Propane, and Smoke concentrations.' },
    { name: 'MQ7 Sensor', type: 'Gas Transducer', desc: 'Electrochemical-thermal SnO2 sensor dedicated to tracking dangerous Carbon Monoxide (CO) levels.' },
    { name: 'MQ135 Sensor', type: 'Air Quality Transducer', desc: 'Wide-spectrum sensor detecting Ammonia (NH3), Benzene, alcohol, smoke, and general toxic environmental gases.' },
    { name: 'Active Buzzer Module', type: 'Siren Actuator', desc: 'Piezoelectric audio transducer delivering loud emergency edge warning tones during safe limit breaches.' }
  ];

  return (
    <DashboardLayout>
      {/* Page Title */}
      <div>
        <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest">Competition Exhibition Deck</span>
        <h2 className="text-2xl font-extrabold text-white tracking-tight mt-0.5">Project Research & Technical Methodology</h2>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        
        {/* Core Objectives & Methodology */}
        <div className="lg:col-span-2 space-y-6">
          <GlassCard className="p-6 border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="flex items-center gap-3 mb-4">
              <Compass className="text-cyan-400" size={22} />
              <h3 className="text-base font-bold text-white uppercase tracking-wider">Academic Project Objectives</h3>
            </div>
            
            <div className="space-y-4 text-xs text-white/70 leading-relaxed font-sans">
              <p>
                The **GasGuard AI Environmental Gas Risk Monitoring System** was developed as a competition-grade academic project under the **Environmental Sciences Engineering Lab (Environment EL) curriculum at RV College of Engineering (RVCE)**.
              </p>
              <p>
                Our objective was to solve the critical latency gaps inside current industrial environmental monitors. By using high-fidelity edge calculations, dynamic threshold synchronization, and localized predictive algorithms, the platform ensures rapid gas leakage warning before hazardous dispersion occurs.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex gap-2">
                  <CheckCircle2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-bold block text-[11px]">Real-Time Edge Response</span>
                    <span className="text-[10px] text-white/50 block mt-0.5">Dual-core ESP32 maps input thresholds in milliseconds and triggers piezo audio alerts without cloud delay.</span>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex gap-2">
                  <CheckCircle2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-bold block text-[11px]">Bi-directional Sync</span>
                    <span className="text-[10px] text-white/50 block mt-0.5">Control calibration values and buzzer triggers directly from the SaaS Dashboard down to the physical chip.</span>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Scientific Methodology & Calibration Formula */}
          <GlassCard className="p-6 border-white/5">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="text-cyan-400" size={22} />
              <h3 className="text-base font-bold text-white uppercase tracking-wider">Gas Risk Index (GRI) Formula</h3>
            </div>
            
            <div className="space-y-4 text-xs text-white/70 leading-relaxed font-sans">
              <p>
                The **Gas Risk Index (GRI)** is an environmental danger score calculated dynamically at the edge. The weights represent the relative toxicity, immediate lethal exposure hazards, and molecular density ratios of the respective target gases:
              </p>
              
              <div className="p-5 rounded-2xl bg-black/60 border border-white/5 text-center my-6">
                <span className="text-[10px] font-mono text-cyan-400 block tracking-widest mb-2 font-bold">EDGE MATHEMATICAL MODEL</span>
                <span className="text-xl md:text-2xl font-bold font-mono tracking-wider text-white">
                  GRI = 0.35 × MQ2 + 0.40 × MQ7 + 0.25 × MQ135
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="text-white font-bold text-xs">Index Scaling Ranges:</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 font-mono text-[9px] text-center">
                  <div className="p-2.5 rounded-lg border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 font-bold">
                    0 – 50<br />SAFE
                  </div>
                  <div className="p-2.5 rounded-lg border border-orange-500/20 bg-orange-500/5 text-orange-400 font-bold">
                    51 – 120<br />MILD RISK
                  </div>
                  <div className="p-2.5 rounded-lg border border-red-500/20 bg-red-500/5 text-red-400 font-bold">
                    121 – 250<br />HAZARDOUS
                  </div>
                  <div className="p-2.5 rounded-lg border border-red-700/20 bg-red-700/5 text-red-500 font-bold">
                    &gt; 250<br />CRITICAL
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Software Stack */}
          <GlassCard className="p-6 border-white/5">
            <div className="flex items-center gap-3 mb-4">
              <Layers className="text-cyan-400" size={22} />
              <h3 className="text-base font-bold text-white uppercase tracking-wider">Enterprise Software Stack</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-[10px]">
              <div className="p-4 rounded-xl border border-white/5 bg-white/5">
                <span className="text-cyan-400 font-bold block mb-1">FRONTEND LAYER</span>
                <span className="text-white block font-bold">Next.js 15 App Router</span>
                <span className="text-white/40 block mt-1">TypeScript Architecture</span>
                <span className="text-white/40 block">Tailwind CSS v4 Styling</span>
                <span className="text-white/40 block">Framer Motion Animations</span>
              </div>
              <div className="p-4 rounded-xl border border-white/5 bg-white/5">
                <span className="text-emerald-400 font-bold block mb-1">CORE BACKEND</span>
                <span className="text-white block font-bold">Node.js Serverless</span>
                <span className="text-white/40 block mt-1">Next.js REST Dynamic APIs</span>
                <span className="text-white/40 block">Global Active Cache Thread</span>
                <span className="text-white/40 block">ThingSpeak JSON feeds</span>
              </div>
              <div className="p-4 rounded-xl border border-white/5 bg-white/5">
                <span className="text-purple-400 font-bold block mb-1">HARDWARE LAYER</span>
                <span className="text-white block font-bold">Arduino C++ Core</span>
                <span className="text-white/40 block mt-1">ESP32 Espressif SDK</span>
                <span className="text-white/40 block">Dynamic Memory Calibrations</span>
                <span className="text-white/40 block">Volatile RAM Offsets</span>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Hardware Inventory & Future Plans */}
        <div className="space-y-6 lg:col-span-1">
          {/* Hardware Components Card */}
          <GlassCard className="p-6 border-white/5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Cpu className="text-cyan-400" size={22} />
                <h3 className="text-base font-bold text-white uppercase tracking-wider">Hardware Bill of Materials</h3>
              </div>
              
              <div className="space-y-4">
                {hardwareComponents.map((comp, idx) => (
                  <div key={idx} className="border-b border-white/5 pb-3 last:border-b-0 last:pb-0">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs font-bold text-white block">{comp.name}</span>
                      <span className="font-mono text-[8px] font-bold text-cyan-400/80 px-2 py-0.5 rounded border border-cyan-500/20 bg-cyan-500/5">{comp.type}</span>
                    </div>
                    <p className="text-[10px] text-white/50 leading-relaxed mt-1 font-sans">
                      {comp.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>

          {/* Future Scaling Deck */}
          <GlassCard className="p-6 border-white/5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Settings className="text-cyan-400" size={22} />
                <h3 className="text-base font-bold text-white uppercase tracking-wider">Future Enhancements</h3>
              </div>
              
              <div className="space-y-4 font-sans text-xs text-white/60 leading-relaxed">
                <div className="flex gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-2 shrink-0 animate-ping" />
                  <p>
                    <strong className="text-white">LoRaWAN Integration</strong>: Scale physical transmission ranges to over 10km for industrial open-cast mine monitoring.
                  </p>
                </div>
                <div className="flex gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-2 shrink-0 animate-ping" />
                  <p>
                    <strong className="text-white">Predictive Edge ML</strong>: Flash lightweight TinyML TensorFlow graphs directly on the ESP32 chip for raw chemical pattern anomaly recognition.
                  </p>
                </div>
                <div className="flex gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-2 shrink-0 animate-ping" />
                  <p>
                    <strong className="text-white">Autonomous Extractors</strong>: Relay physical signals to solar exhaust dampers or chemical charcoal filtration loops to isolate local hazardous air compartments automatically.
                  </p>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

      </div>
    </DashboardLayout>
  );
}
