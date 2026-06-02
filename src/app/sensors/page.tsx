'use client';

import React, { useState } from 'react';
import { useIoT } from '../../context/IoTContext';
import { DashboardLayout } from '../../components/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { Cpu, Sliders, Check, Settings, ShieldAlert, Activity, RefreshCw } from 'lucide-react';

export default function SensorsPage() {
  const {
    calibration,
    setCalibration,
    sensorHealth,
    telemetry
  } = useIoT();

  const [mq2Offset, setMq2Offset] = useState(calibration.mq2Offset);
  const [mq7Offset, setMq7Offset] = useState(calibration.mq7Offset);
  const [mq135Offset, setMq135Offset] = useState(calibration.mq135Offset);
  const [calibrating, setCalibrating] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleCalibrate = (e: React.FormEvent) => {
    e.preventDefault();
    setCalibrating(true);
    setSuccess(false);

    setTimeout(() => {
      setCalibration({
        mq2Offset: Number(mq2Offset),
        mq7Offset: Number(mq7Offset),
        mq135Offset: Number(mq135Offset)
      });
      setCalibrating(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
    }, 1000);
  };

  return (
    <DashboardLayout>
      {/* Top Title Section */}
      <div className="flex justify-between items-center">
        <div>
          <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest">Hardware Calibration Desk</span>
          <h2 className="text-2xl font-extrabold text-white tracking-tight mt-0.5">Sensor Management & Diagnostics</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        
        {/* Left Column: Interactive Calibration Panel */}
        <GlassCard className="p-6 border-white/5 lg:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <Sliders size={18} className="text-cyan-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Operational Offset Tuning</h3>
          </div>

          {success && (
            <div className="mb-4 p-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs flex items-center gap-2 font-mono">
              <Check size={16} />
              <span>CALIBRATION CACHE DEPLOYED</span>
            </div>
          )}

          <form onSubmit={handleCalibrate} className="space-y-6">
            {/* MQ2 Offset Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white/60">MQ2 (Combustible) Offset</span>
                <span className="font-bold text-cyan-400">{mq2Offset > 0 ? `+${mq2Offset}` : mq2Offset} ppm</span>
              </div>
              <input
                type="range"
                min="-50"
                max="50"
                value={mq2Offset}
                onChange={(e) => setMq2Offset(Number(e.target.value))}
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
            </div>

            {/* MQ7 Offset Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white/60">MQ7 (Carbon Monoxide) Offset</span>
                <span className="font-bold text-orange-400">{mq7Offset > 0 ? `+${mq7Offset}` : mq7Offset} ppm</span>
              </div>
              <input
                type="range"
                min="-50"
                max="50"
                value={mq7Offset}
                onChange={(e) => setMq7Offset(Number(e.target.value))}
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
            </div>

            {/* MQ135 Offset Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white/60">MQ135 (NH3/VOC) Offset</span>
                <span className="font-bold text-teal-400">{mq135Offset > 0 ? `+${mq135Offset}` : mq135Offset} ppm</span>
              </div>
              <input
                type="range"
                min="-50"
                max="50"
                value={mq135Offset}
                onChange={(e) => setMq135Offset(Number(e.target.value))}
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-teal-500"
              />
            </div>

            <button
              type="submit"
              disabled={calibrating}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs font-mono tracking-wider transition-all shadow-[0_4px_15px_rgba(6,182,212,0.2)] disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw size={14} className={calibrating ? 'animate-spin' : ''} />
              <span>{calibrating ? 'INGESTING OFFSETS...' : 'SYNC CALIBRATION DATA'}</span>
            </button>
          </form>
        </GlassCard>

        {/* Middle Column: ESP32 Hardware Wiring Map */}
        <GlassCard className="p-6 border-white/5 lg:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Cpu size={18} className="text-cyan-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">ESP32 Pin Allocation Map</h3>
            </div>
            <p className="text-xs text-white/50 leading-relaxed mb-6">
              Engineering schematic reference mapping the sensor array to the ESP32 micro-controller board pins.
            </p>
          </div>

          <div className="bg-black/60 border border-white/5 rounded-2xl p-6 flex flex-col md:flex-row justify-around items-center gap-6">
            {/* ESP32 Mock Node */}
            <div className="p-4 rounded-xl border border-cyan-500/20 bg-cyan-500/5 text-center w-40 flex flex-col items-center">
              <Cpu size={32} className="text-cyan-400 mb-2" />
              <span className="font-mono text-[10px] font-bold text-white uppercase">ESP32 MCU</span>
              <span className="text-[8px] font-mono text-cyan-400/80 mt-1">GND • VCC • GPIOs</span>
            </div>

            {/* Cable paths representation */}
            <div className="flex flex-col gap-3 font-mono text-[9px] text-white/50 w-full max-w-[200px]">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <span>MQ2 (Combustible)</span>
                <span className="text-cyan-400 font-bold">GPIO 34</span>
              </div>
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <span>MQ7 (CO Gas)</span>
                <span className="text-orange-400 font-bold">GPIO 35</span>
              </div>
              <div className="flex justify-between items-center pb-1">
                <span>MQ135 (Air Toxins)</span>
                <span className="text-teal-400 font-bold">GPIO 32</span>
              </div>
            </div>
          </div>

          <div className="text-[9px] font-mono text-white/30 mt-6 border-t border-white/5 pt-3">
            ALL SIGNALS RUN AS ANALOG INGESTIONS (ADC1). BASES OPERATING VOLTAGE: 5.0V VCC.
          </div>
        </GlassCard>
      </div>

      {/* Sensor Diagnostics Subsystem health values */}
      <GlassCard className="p-6 border-white/5">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Interactive Diagnostics Matrix</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-[11px]">
          {/* MQ2 */}
          <div className="p-4 rounded-xl border border-white/5 bg-white/5 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-white font-bold">MQ2 DIAGNOSTICS</span>
              <span className="text-cyan-400 font-bold">{sensorHealth.mq2.toFixed(0)}% HEALTH</span>
            </div>
            <div className="space-y-1.5 text-[10px] text-white/50">
              <div className="flex justify-between">
                <span>Voltage level</span>
                <span className="text-white">5.02 V</span>
              </div>
              <div className="flex justify-between">
                <span>ADC Margin Noise</span>
                <span className="text-white">0.03 ppm</span>
              </div>
              <div className="flex justify-between">
                <span>Latency</span>
                <span className="text-white">35ms</span>
              </div>
            </div>
          </div>

          {/* MQ7 */}
          <div className="p-4 rounded-xl border border-white/5 bg-white/5 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-white font-bold">MQ7 DIAGNOSTICS</span>
              <span className="text-orange-400 font-bold">{sensorHealth.mq7.toFixed(0)}% HEALTH</span>
            </div>
            <div className="space-y-1.5 text-[10px] text-white/50">
              <div className="flex justify-between">
                <span>Voltage level</span>
                <span className="text-white">4.98 V</span>
              </div>
              <div className="flex justify-between">
                <span>ADC Margin Noise</span>
                <span className="text-white">0.04 ppm</span>
              </div>
              <div className="flex justify-between">
                <span>Latency</span>
                <span className="text-white">32ms</span>
              </div>
            </div>
          </div>

          {/* MQ135 */}
          <div className="p-4 rounded-xl border border-white/5 bg-white/5 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-white font-bold">MQ135 DIAGNOSTICS</span>
              <span className="text-teal-400 font-bold">{sensorHealth.mq135.toFixed(0)}% HEALTH</span>
            </div>
            <div className="space-y-1.5 text-[10px] text-white/50">
              <div className="flex justify-between">
                <span>Voltage level</span>
                <span className="text-white">5.01 V</span>
              </div>
              <div className="flex justify-between">
                <span>ADC Margin Noise</span>
                <span className="text-white">0.02 ppm</span>
              </div>
              <div className="flex justify-between">
                <span>Latency</span>
                <span className="text-white">38ms</span>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </DashboardLayout>
  );
}
