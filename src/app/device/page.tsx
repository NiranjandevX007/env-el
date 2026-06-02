'use client';

import React, { useState } from 'react';
import { useIoT } from '../../context/IoTContext';
import { DashboardLayout } from '../../components/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { Cpu, Wifi, RefreshCw, Sliders, ShieldCheck, Database, LayoutGrid, Clock } from 'lucide-react';

export default function DeviceManagementPage() {
  const {
    hardwareMetrics,
    triggerRestart,
    triggerCalibrate,
    isHardwareMode,
    setIsHardwareMode
  } = useIoT();

  const [rebooting, setRebooting] = useState(false);
  const [calibrating, setCalibrating] = useState(false);
  const [feedback, setFeedback] = useState('');

  const formatUptime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs}h ${mins}m ${secs}s`;
  };

  const handleReboot = async () => {
    setRebooting(true);
    setFeedback('Reboot command queued...');
    const success = await triggerRestart();
    setTimeout(() => {
      setRebooting(false);
      setFeedback(success ? 'Soft reboot command transmitted to ESP32.' : 'Reboot command timeout.');
      setTimeout(() => setFeedback(''), 3000);
    }, 1500);
  };

  const handleCalibrate = async () => {
    setCalibrating(true);
    setFeedback('Calibration instruction dispatched...');
    const success = await triggerCalibrate();
    setTimeout(() => {
      setCalibrating(false);
      setFeedback(success ? 'Calibration routine initialized on MQ array.' : 'Calibration timeout.');
      setTimeout(() => setFeedback(''), 3000);
    }, 1500);
  };

  return (
    <DashboardLayout>
      {/* Top Title Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest">IIoT Device Orchestrator</span>
          <h2 className="text-2xl font-extrabold text-white tracking-tight mt-0.5">ESP32 Hardware Management</h2>
        </div>
        
        {/* Toggle Hardware integration banner */}
        <div className="flex gap-1 bg-white/5 border border-white/10 p-1 rounded-xl font-mono text-[10px]">
          <button
            onClick={() => setIsHardwareMode(true)}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
              isHardwareMode
                ? 'bg-cyan-500 text-black shadow-[0_0_10px_rgba(6,182,212,0.2)]'
                : 'text-white/50 hover:text-white'
            }`}
          >
            LIVE ESP32 ACTIVE
          </button>
          <button
            onClick={() => setIsHardwareMode(false)}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
              !isHardwareMode
                ? 'bg-purple-500 text-white shadow-[0_0_10px_rgba(168,85,247,0.2)]'
                : 'text-white/50 hover:text-white'
            }`}
          >
            VIRTUAL EMULATION
          </button>
        </div>
      </div>

      {feedback && (
        <div className="p-3.5 rounded-xl border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 text-xs font-mono animate-pulse">
          ⚡ {feedback}
        </div>
      )}

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Device Status */}
        <GlassCard className="p-5 border-white/5 flex flex-col justify-between">
          <span className="text-[9px] font-mono font-bold text-white/40 uppercase">HARDWARE NODE</span>
          <div className="my-2">
            <span className="text-xl font-bold text-white block truncate">{hardwareMetrics.deviceId}</span>
            <span className={`inline-block font-mono text-[10px] font-bold mt-1 px-2 py-0.5 rounded border ${
              hardwareMetrics.status === 'online'
                ? 'border-emerald-500/20 text-emerald-400 bg-emerald-500/5'
                : 'border-red-500/20 text-red-400 bg-red-500/5'
            }`}>
              ● {hardwareMetrics.status.toUpperCase()}
            </span>
          </div>
          <span className="text-[9px] font-mono text-white/30 block mt-2">
            FW: {hardwareMetrics.firmwareVersion}
          </span>
        </GlassCard>

        {/* IP and Connection */}
        <GlassCard className="p-5 border-white/5 flex flex-col justify-between">
          <span className="text-[9px] font-mono font-bold text-white/40 uppercase">LOCAL NETWORK IP</span>
          <div className="my-2">
            <span className="text-xl font-bold text-white font-mono block">{hardwareMetrics.ipAddress}</span>
            <span className="text-[10px] text-white/50 block mt-1 font-mono">Status: {hardwareMetrics.wifiStatus}</span>
          </div>
          <span className="text-[9px] font-mono text-white/30 flex items-center gap-1 mt-2">
            <Wifi size={10} className="text-cyan-400" />
            <span>RSSI: {hardwareMetrics.signalHealth}% SIGNAL HEALTH</span>
          </span>
        </GlassCard>

        {/* Uptime */}
        <GlassCard className="p-5 border-white/5 flex flex-col justify-between">
          <span className="text-[9px] font-mono font-bold text-white/40 uppercase">ACTIVE OPERATION UPTIME</span>
          <div className="my-2">
            <span className="text-xl font-bold text-cyan-400 font-mono block">{formatUptime(hardwareMetrics.uptime)}</span>
            <span className="text-[10px] text-white/40 block mt-1 font-mono">Last Seen: {new Date(hardwareMetrics.lastSeen).toLocaleTimeString()}</span>
          </div>
          <span className="text-[9px] font-mono text-white/30 flex items-center gap-1 mt-2">
            <Clock size={10} />
            <span>STEADY TEMPERATURE STATUS</span>
          </span>
        </GlassCard>

        {/* Uptime */}
        <GlassCard className="p-5 border-white/5 flex flex-col justify-between">
          <span className="text-[9px] font-mono font-bold text-white/40 uppercase">ESP32 RAM AVAILABILITY</span>
          <div className="my-2">
            <span className="text-xl font-bold text-orange-400 font-mono block">{hardwareMetrics.memoryUsage}% USED</span>
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-2">
              <div className="h-full bg-orange-500" style={{ width: `${hardwareMetrics.memoryUsage}%` }} />
            </div>
          </div>
          <span className="text-[9px] font-mono text-white/30 block mt-2">
            HEAP OVERHEAD OK
          </span>
        </GlassCard>
      </div>

      {/* Interactive Command Deck and Network Map */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        
        {/* Left Column: Command buttons */}
        <GlassCard className="p-6 border-white/5 lg:col-span-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Cpu size={18} className="text-cyan-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Bidirectional Command Deck</h3>
            </div>
            <p className="text-xs text-white/50 leading-relaxed mb-6">
              Queue secure operational commands directly to the active hardware module. Execution will launch automatically.
            </p>
          </div>

          <div className="space-y-4">
            {/* Reboot */}
            <button
              onClick={handleReboot}
              disabled={rebooting || hardwareMetrics.status === 'offline'}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-red-500/20 hover:border-red-500/40 bg-red-500/5 hover:bg-red-500/10 text-red-400 font-bold text-xs font-mono tracking-wider transition-all disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw size={14} className={rebooting ? 'animate-spin' : ''} />
              <span>RESTART HARDWARE UNIT</span>
            </button>

            {/* Calibrate */}
            <button
              onClick={handleCalibrate}
              disabled={calibrating || hardwareMetrics.status === 'offline'}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 bg-cyan-500/5 hover:bg-cyan-500/10 text-cyan-400 font-bold text-xs font-mono tracking-wider transition-all disabled:opacity-50 cursor-pointer"
            >
              <Sliders size={14} className={calibrating ? 'animate-pulse' : ''} />
              <span>RE-BASELINE MQ OFFSETS</span>
            </button>
          </div>
        </GlassCard>

        {/* Right Column: Scalability Registry */}
        <GlassCard className="p-6 border-white/5 lg:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Database size={18} className="text-cyan-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Hardware Fleet Registration</h3>
            </div>
            <p className="text-xs text-white/50 leading-relaxed mb-6">
              Enterprise fleet overview detailing dynamic IoT nodes currently registered in our regional environmental labs.
            </p>
          </div>

          {/* Device list */}
          <div className="space-y-3 font-mono text-[10px]">
            {/* Device 1 (Live Physical) */}
            <div className="p-3 rounded-xl border border-cyan-500/20 bg-cyan-500/5 flex justify-between items-center">
              <div>
                <span className="text-white font-bold block">01 • {hardwareMetrics.deviceId}</span>
                <span className="text-white/40 block mt-0.5">Location: RVCE_ENV_LAB_01</span>
              </div>
              <span className="px-2 py-0.5 rounded border border-cyan-500/30 text-cyan-400 font-bold bg-cyan-500/10">
                ACTIVE Telemetry
              </span>
            </div>

            {/* Device 2 (Mock Scaled) */}
            <div className="p-3 rounded-xl border border-white/5 bg-white/5 flex justify-between items-center opacity-70">
              <div>
                <span className="text-white font-bold block">02 • ESP32_GASGUARD_02</span>
                <span className="text-white/40 block mt-0.5">Location: Lab 02 Chem Hood</span>
              </div>
              <span className="px-2 py-0.5 rounded border border-white/10 text-white/40 font-bold bg-white/5">
                STANDBY
              </span>
            </div>

            {/* Device 3 (Mock Scaled) */}
            <div className="p-3 rounded-xl border border-white/5 bg-white/5 flex justify-between items-center opacity-70">
              <div>
                <span className="text-white font-bold block">03 • ESP32_GASGUARD_03</span>
                <span className="text-white/40 block mt-0.5">Location: Facility Boiler Room</span>
              </div>
              <span className="px-2 py-0.5 rounded border border-white/10 text-white/40 font-bold bg-white/5">
                STANDBY
              </span>
            </div>
          </div>
        </GlassCard>

      </div>
    </DashboardLayout>
  );
}
