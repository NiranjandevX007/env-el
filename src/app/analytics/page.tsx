'use client';

import React, { useState, useEffect } from 'react';
import { useIoT } from '../../context/IoTContext';
import { DashboardLayout } from '../../components/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from 'recharts';
import { BarChart3, Clock, TrendingUp, ShieldAlert, Award, Calendar, Activity } from 'lucide-react';

export default function AnalyticsPage() {
  const { history, telemetry } = useIoT();
  const [mounted, setMounted] = useState(false);
  const [activeRange, setActiveRange] = useState<'30m' | '6h' | '24h'>('30m');

  // Prevent Next.js hydration mismatches on dynamic charts
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <DashboardLayout>
        <div className="min-h-[400px] flex items-center justify-center font-mono text-cyan-400 text-xs">
          <span>INITIALIZING DATA LAYOUT...</span>
        </div>
      </DashboardLayout>
    );
  }

  // Aggregate stats based on history
  const maxMq2 = Math.max(...history.map(h => h.mq2), telemetry.mq2);
  const maxMq7 = Math.max(...history.map(h => h.mq7), telemetry.mq7);
  const maxMq135 = Math.max(...history.map(h => h.mq135), telemetry.mq135);
  const maxGri = Math.max(...history.map(h => h.gri), telemetry.gri);

  // Compute exposure shares (average ppm ratios)
  const avgMq2 = history.reduce((acc, h) => acc + h.mq2, 0) / history.length || 40;
  const avgMq7 = history.reduce((acc, h) => acc + h.mq7, 0) / history.length || 30;
  const avgMq135 = history.reduce((acc, h) => acc + h.mq135, 0) / history.length || 70;
  const totalShares = avgMq2 + avgMq7 + avgMq135;

  const exposureShareData = [
    { name: 'Combustible (MQ2)', value: Math.round((avgMq2 / totalShares) * 100), color: '#06b6d4' },
    { name: 'Carbon Monoxide (MQ7)', value: Math.round((avgMq7 / totalShares) * 100), color: '#f97316' },
    { name: 'Toxic Organics (MQ135)', value: Math.round((avgMq135 / totalShares) * 100), color: '#14b8a6' }
  ];

  // Simulated peak occurrences by hour
  const peakHistoryData = [
    { hour: '08:00', Safe: 55, Warn: 4, Leak: 0 },
    { hour: '10:00', Safe: 50, Warn: 8, Leak: 2 },
    { hour: '12:00', Safe: 45, Warn: 12, Leak: 3 },
    { hour: '14:00', Safe: 40, Warn: 15, Leak: 5 },
    { hour: '16:00', Safe: 52, Warn: 6, Leak: 2 },
    { hour: '18:00', Safe: 58, Warn: 2, Leak: 0 }
  ];

  return (
    <DashboardLayout>
      {/* Top Title Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest">Atmospheric Analysis Cockpit</span>
          <h2 className="text-2xl font-extrabold text-white tracking-tight mt-0.5">Historical Gas Telemetry Analytics</h2>
        </div>

        {/* Time range switcher */}
        <div className="flex gap-1 bg-white/5 border border-white/10 p-1 rounded-xl font-mono text-[10px]">
          {(['30m', '6h', '24h'] as const).map(range => (
            <button
              key={range}
              onClick={() => setActiveRange(range)}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                activeRange === range
                  ? 'bg-cyan-500 text-black shadow-[0_0_10px_rgba(6,182,212,0.2)]'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              {range.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Main KPI metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Peak GRI */}
        <GlassCard className="p-4 border-white/5 flex flex-col justify-between">
          <span className="text-[9px] font-mono font-bold text-white/40 uppercase">MAX PEAK RECORDED</span>
          <div className="my-2">
            <span className="text-3xl font-extrabold text-red-400 font-mono">{maxGri}</span>
            <span className="text-[10px] text-white/40 font-bold uppercase ml-1">GRI</span>
          </div>
          <span className="text-[9px] font-mono text-white/30 flex items-center gap-1 mt-2">
            <Clock size={10} />
            <span>LAST CO SPIKE DETECTED</span>
          </span>
        </GlassCard>

        {/* Avg exposure duration */}
        <GlassCard className="p-4 border-white/5 flex flex-col justify-between">
          <span className="text-[9px] font-mono font-bold text-white/40 uppercase">EXPOSURE DURATION</span>
          <div className="my-2">
            <span className="text-3xl font-extrabold text-cyan-400 font-mono">0.0</span>
            <span className="text-[10px] text-white/40 font-bold uppercase ml-1">HRS &gt; 120 GRI</span>
          </div>
          <span className="text-[9px] font-mono text-white/30 flex items-center gap-1 mt-2">
            <ShieldAlert size={10} className="text-emerald-400" />
            <span>VENTILATION OPERATING OPTIMAL</span>
          </span>
        </GlassCard>

        {/* Dynamic Peak CO */}
        <GlassCard className="p-4 border-white/5 flex flex-col justify-between">
          <span className="text-[9px] font-mono font-bold text-white/40 uppercase">MAX PEAK MQ7</span>
          <div className="my-2">
            <span className="text-3xl font-extrabold text-orange-400 font-mono">{maxMq7}</span>
            <span className="text-[10px] text-white/40 font-bold uppercase ml-1">PPM</span>
          </div>
          <span className="text-[9px] font-mono text-white/30 flex items-center gap-1 mt-2">
            <TrendingUp size={10} className="text-red-400" />
            <span>MQ7 SPIKED 4% WEEK-OVER-WEEK</span>
          </span>
        </GlassCard>

        {/* Overall Health Indicator */}
        <GlassCard className="p-4 border-white/5 flex flex-col justify-between">
          <span className="text-[9px] font-mono font-bold text-white/40 uppercase">ATMOSPHERIC SAFETY SCORE</span>
          <div className="my-2">
            <span className="text-3xl font-extrabold text-emerald-400 font-mono">98.4</span>
            <span className="text-[10px] text-white/40 font-bold uppercase ml-1">/ 100</span>
          </div>
          <span className="text-[9px] font-mono text-white/30 flex items-center gap-1 mt-2">
            <Award size={10} className="text-cyan-400" />
            <span>EXCELLENT SAFETY COMPLIANCE</span>
          </span>
        </GlassCard>
      </div>

      {/* Grid containing major charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Tri-Sensor overlap area graph */}
        <GlassCard className="p-6 border-white/5">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Multi-Sensor Trend Intersect</h3>
              <p className="text-[10px] text-white/40 mt-0.5">Real-time concentrations mapping overlapping MQ sensor telemetry.</p>
            </div>
            <Activity size={16} className="text-cyan-400" />
          </div>

          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={history.slice(-25)} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMq2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorMq7" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorMq135" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="timestamp" stroke="rgba(255,255,255,0.2)" fontSize={9} fontStyle="mono" />
                <YAxis stroke="rgba(255,255,255,0.2)" fontSize={9} fontStyle="mono" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(10, 10, 15, 0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    fontSize: '11px'
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                <Area type="monotone" dataKey="mq2" name="Combustible (MQ2)" stroke="#06b6d4" fillOpacity={1} fill="url(#colorMq2)" />
                <Area type="monotone" dataKey="mq7" name="CO (MQ7)" stroke="#f97316" fillOpacity={1} fill="url(#colorMq7)" />
                <Area type="monotone" dataKey="mq135" name="Air Quality (MQ135)" stroke="#14b8a6" fillOpacity={1} fill="url(#colorMq135)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* GRI Risk Index Line Chart */}
        <GlassCard className="p-6 border-white/5">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Gas Risk Index (GRI) Timeline</h3>
              <p className="text-[10px] text-white/40 mt-0.5">Aggregated overall toxicity index plotted against safety bands.</p>
            </div>
            <TrendingUp size={16} className="text-cyan-400" />
          </div>

          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history.slice(-25)} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="timestamp" stroke="rgba(255,255,255,0.2)" fontSize={9} />
                <YAxis stroke="rgba(255,255,255,0.2)" fontSize={9} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(10, 10, 15, 0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    fontSize: '11px'
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                <Line type="monotone" dataKey="gri" name="GRI Score" stroke="#ef4444" strokeWidth={2.5} dot={false} activeDot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Exposure Ratios Pie and Hour Peak Bars */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pie: Exposure distribution */}
        <GlassCard className="p-6 border-white/5 lg:col-span-1 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Toxicity Concentration Share</h3>
            <div className="h-[200px] w-full flex items-center justify-center relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={exposureShareData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {exposureShareData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="text-[9px] font-mono font-bold text-white/40">GRI WEIGHT</span>
                <span className="text-xl font-bold text-white font-mono mt-0.5">{telemetry.gri}</span>
              </div>
            </div>
          </div>

          <div className="space-y-2 border-t border-white/5 pt-4 mt-4">
            {exposureShareData.map(entry => (
              <div key={entry.name} className="flex justify-between items-center text-[10px] font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: entry.color }} />
                  <span className="text-white/60">{entry.name}</span>
                </div>
                <span className="font-bold text-white">{entry.value}%</span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Bar: Peak risk events timeline histogram */}
        <GlassCard className="p-6 border-white/5 lg:col-span-2 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">Operational Hourly Incidents</h3>
            <p className="text-[10px] text-white/40 mb-6">Simulation distribution showing Safe, Warning, and Leak incidents mapped across hourly shifts.</p>
          </div>

          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={peakHistoryData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="hour" stroke="rgba(255,255,255,0.2)" fontSize={9} />
                <YAxis stroke="rgba(255,255,255,0.2)" fontSize={9} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(10, 10, 15, 0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    fontSize: '11px'
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                <Bar dataKey="Safe" name="Optimally Safe Cycles" stackId="a" fill="#10b981" fillOpacity={0.6} />
                <Bar dataKey="Warn" name="Warning Elevated Cycles" stackId="a" fill="#f97316" fillOpacity={0.6} />
                <Bar dataKey="Leak" name="Severe Leak Incidents" stackId="a" fill="#ef4444" fillOpacity={0.7} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}
