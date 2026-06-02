'use client';

import React, { useState } from 'react';
import { useIoT } from '../context/IoTContext';
import { Bell, Search, AlertTriangle, ShieldCheck, Flame, Info, Check, RefreshCw } from 'lucide-react';

export const Header: React.FC = () => {
  const {
    activeAlerts,
    acknowledgeAlert,
    isDeveloperMode,
    toggleDeveloperMode,
    isHardwareMode,
    setIsHardwareMode,
    connectionStatus,
    fetchLiveThingSpeak
  } = useIoT();

  const [showNotifications, setShowNotifications] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    await fetchLiveThingSpeak();
    setTimeout(() => setIsRefreshing(false), 500);
  };

  const getAlertColor = (level: string) => {
    if (level === 'Critical') return 'border-red-500 bg-red-500/10 text-red-400';
    if (level === 'Hazardous') return 'border-orange-500 bg-orange-500/10 text-orange-400';
    return 'border-amber-500 bg-amber-500/10 text-amber-400';
  };

  const getAlertIcon = (level: string) => {
    if (level === 'Critical') return <Flame size={16} className="text-red-400 animate-bounce" />;
    if (level === 'Hazardous') return <AlertTriangle size={16} className="text-orange-400" />;
    return <Info size={16} className="text-amber-400" />;
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-black/30 border-b border-white/5">
      {/* Search Bar / Panel Title */}
      <div className="flex items-center gap-4 flex-1 max-w-md hidden md:flex">
        <div className="relative w-full">
          <span className="absolute inset-y-0 left-3 flex items-center text-white/30">
            <Search size={18} />
          </span>
          <input
            type="text"
            placeholder="Search gas metrics, logs, sensors..."
            className="w-full pl-10 pr-4 py-2 text-sm text-white/95 placeholder-white/30 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all font-sans"
          />
        </div>
      </div>

      {/* Mobile Title Placeholder */}
      <div className="md:hidden text-lg font-bold text-white tracking-wide">
        GasGuard <span className="text-cyan-400 font-mono text-xs">AI</span>
      </div>

      {/* Control Widgets */}
      <div className="flex items-center gap-4">
        {/* Manual Fetch from ThingSpeak */}
        {!isDeveloperMode && (
          <button
            onClick={handleManualRefresh}
            disabled={isRefreshing}
            className="p-2.5 rounded-xl border border-white/10 bg-white/5 text-white/60 hover:text-white hover:border-white/20 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
            title="Force telemetry sync"
          >
            <RefreshCw size={16} className={`${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        )}

        {/* Unified 3-State Telemetry Ingestion Pill Selector */}
        <div className="flex bg-white/5 border border-white/10 p-0.5 rounded-full font-mono text-[9px]">
          {/* ESP32 Wifi */}
          <button
            onClick={() => {
              setIsHardwareMode(true);
            }}
            className={`px-3 py-1.5 rounded-full font-bold transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
              isHardwareMode && !isDeveloperMode
                ? 'bg-cyan-500 text-black shadow-[0_0_10px_rgba(6,182,212,0.3)]'
                : 'text-white/50 hover:text-white'
            }`}
          >
            <span className={`w-1 h-1 rounded-full ${isHardwareMode && !isDeveloperMode ? 'bg-black animate-pulse' : 'bg-cyan-400'}`} />
            <span>ESP32 WIFI</span>
          </button>

          {/* ThingSpeak Cloud */}
          <button
            onClick={() => {
              setIsHardwareMode(false);
            }}
            className={`px-3 py-1.5 rounded-full font-bold transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
              !isHardwareMode && !isDeveloperMode
                ? 'bg-emerald-500 text-black shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                : 'text-white/50 hover:text-white'
            }`}
          >
            <span className={`w-1 h-1 rounded-full ${!isHardwareMode && !isDeveloperMode ? 'bg-black' : 'bg-emerald-400'}`} />
            <span>CLOUDSYNC</span>
          </button>

          {/* Simulation */}
          <button
            onClick={toggleDeveloperMode}
            className={`px-3 py-1.5 rounded-full font-bold transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
              isDeveloperMode
                ? 'bg-purple-500 text-white shadow-[0_0_10px_rgba(168,85,247,0.3)]'
                : 'text-white/50 hover:text-white'
            }`}
          >
            <span className={`w-1 h-1 rounded-full ${isDeveloperMode ? 'bg-white animate-ping' : 'bg-purple-400'}`} />
            <span>VIRTUAL SIM</span>
          </button>
        </div>

        {/* Notifications Icon with active alerts */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2.5 rounded-xl border border-white/10 bg-white/5 text-white/70 hover:text-white hover:border-white/20 active:scale-95 transition-all"
            aria-label="View Active Gas Alerts"
          >
            <Bell size={18} />
            {activeAlerts.length > 0 && (
              <span className="absolute top-1 right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
            )}
          </button>

          {/* Notifications Dropdown Panel */}
          {showNotifications && (
            <>
              {/* Backdrop closer */}
              <div onClick={() => setShowNotifications(false)} className="fixed inset-0 z-40" />
              
              <div className="absolute right-0 mt-3 w-80 md:w-96 rounded-2xl bg-zinc-950/95 border border-white/10 backdrop-blur-2xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] z-50 overflow-hidden">
                <div className="flex items-center justify-between p-4 border-b border-white/10 bg-white/5">
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={16} className="text-cyan-400" />
                    <span className="text-sm font-bold text-white tracking-wide">Gas Risk Notifications</span>
                  </div>
                  <span className="font-mono text-xs text-white/55 px-2 py-0.5 rounded bg-white/5 border border-white/5 font-semibold">
                    {activeAlerts.length} Active
                  </span>
                </div>

                <div className="max-h-[300px] overflow-y-auto divide-y divide-white/5">
                  {activeAlerts.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-8 text-center">
                      <div className="w-10 h-10 rounded-full border border-emerald-500/20 bg-emerald-500/5 flex items-center justify-center text-emerald-400 mb-3">
                        <Check size={18} />
                      </div>
                      <p className="text-xs font-semibold text-white/90">Environmental Risk Safe</p>
                      <p className="text-[10px] text-white/40 mt-1">No elevated gas readings monitored.</p>
                    </div>
                  ) : (
                    activeAlerts.map(alert => (
                      <div key={alert.id} className="p-4 flex flex-col gap-2 hover:bg-white/5 transition-colors">
                        <div className="flex items-start justify-between gap-3">
                          <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[10px] font-bold font-mono uppercase ${getAlertColor(alert.level)}`}>
                            {getAlertIcon(alert.level)}
                            <span>{alert.level}</span>
                          </div>
                          <span className="font-mono text-[9px] text-white/40">{alert.time}</span>
                        </div>
                        <p className="text-xs text-white/80 leading-relaxed font-sans">{alert.msg}</p>
                        
                        <div className="flex justify-end mt-1">
                          <button
                            onClick={() => {
                              acknowledgeAlert(alert.id);
                              if (activeAlerts.length === 1) setShowNotifications(false);
                            }}
                            className="flex items-center gap-1 text-[10px] font-bold font-mono px-3 py-1 rounded bg-cyan-500 text-black hover:bg-cyan-400 transition-colors"
                          >
                            <Check size={12} strokeWidth={3} />
                            <span>ACKNOWLEDGE</span>
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Profile indicator mockup */}
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-emerald-500 p-[1px] shadow-[0_0_10px_rgba(6,182,212,0.15)] flex items-center justify-center">
          <div className="w-full h-full rounded-xl bg-zinc-950 flex items-center justify-center font-bold text-xs text-white tracking-wide select-none uppercase font-mono">
            RV
          </div>
        </div>
      </div>
    </header>
  );
};
