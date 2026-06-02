'use client';

import React, { useState } from 'react';
import { useIoT } from '../../context/IoTContext';
import { DashboardLayout } from '../../components/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { 
  BellRing, 
  Check, 
  Trash2, 
  Sliders, 
  AlertTriangle, 
  Flame, 
  Volume2, 
  Send,
  Radio
} from 'lucide-react';

export default function AlertsPage() {
  const {
    activeAlerts,
    alertHistory,
    acknowledgeAlert,
    clearAllAlerts,
    thresholds,
    setThresholds,
    apiKeys
  } = useIoT();

  const [activeTab, setActiveTab] = useState<'active' | 'history'>('active');

  const getAlertStyle = (level: string) => {
    switch (level) {
      case 'Critical':
        return { border: 'border-red-500/30', bg: 'bg-red-500/5', text: 'text-red-400', badge: 'bg-red-500/20 border-red-500/40 text-red-400' };
      case 'Hazardous':
        return { border: 'border-orange-500/30', bg: 'bg-orange-500/5', text: 'text-orange-400', badge: 'bg-orange-500/20 border-orange-500/40 text-orange-400' };
      default:
        return { border: 'border-amber-500/30', bg: 'bg-amber-500/5', text: 'text-amber-400', badge: 'bg-amber-500/20 border-amber-500/40 text-amber-400' };
    }
  };

  return (
    <DashboardLayout>
      {/* Top Title Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest">Atmospheric Response Console</span>
          <h2 className="text-2xl font-extrabold text-white tracking-tight mt-0.5">Alert Management Center</h2>
        </div>

        {/* Clear active triggers */}
        {activeAlerts.length > 0 && (
          <button
            onClick={clearAllAlerts}
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold font-mono tracking-wider rounded-xl border border-red-500/30 hover:border-red-500/50 bg-red-500/5 text-red-400 hover:bg-red-500/10 transition-all cursor-pointer"
          >
            <Trash2 size={14} />
            <span>DISMISS ALL ALARMS</span>
          </button>
        )}
      </div>

      {/* Grid containing Active Incident center and Escalation Rules */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Left Columns: Alerts Tab Panel */}
        <div className="lg:col-span-2 space-y-6">
          <GlassCard className="p-6 border-white/5">
            <div className="flex border-b border-white/5 mb-6">
              <button
                onClick={() => setActiveTab('active')}
                className={`pb-3 text-sm font-bold tracking-wide transition-all border-b-2 mr-6 ${
                  activeTab === 'active'
                    ? 'border-cyan-500 text-white'
                    : 'border-transparent text-white/40 hover:text-white/70'
                }`}
              >
                Active Incidents ({activeAlerts.length})
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`pb-3 text-sm font-bold tracking-wide transition-all border-b-2 ${
                  activeTab === 'history'
                    ? 'border-cyan-500 text-white'
                    : 'border-transparent text-white/40 hover:text-white/70'
                }`}
              >
                Alert History Logs ({alertHistory.length})
              </button>
            </div>

            {/* List */}
            <div className="space-y-4">
              {activeTab === 'active' ? (
                activeAlerts.length === 0 ? (
                  <div className="flex flex-col items-center justify-center p-12 text-center">
                    <div className="w-12 h-12 rounded-full border border-emerald-500/20 bg-emerald-500/5 flex items-center justify-center text-emerald-400 mb-4 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
                      <Check size={20} />
                    </div>
                    <h4 className="text-base font-bold text-white">Atmosphere Fully Secure</h4>
                    <p className="text-xs text-white/40 mt-1 max-w-sm">No environmental alerts are active. Telemetry checks are balanced and online.</p>
                  </div>
                ) : (
                  activeAlerts.map(alert => {
                    const style = getAlertStyle(alert.level);
                    return (
                      <div key={alert.id} className={`p-5 rounded-2xl border ${style.border} ${style.bg} flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all duration-200`}>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded-full border text-[9px] font-bold font-mono uppercase tracking-wider ${style.badge}`}>
                              {alert.level}
                            </span>
                            <span className="font-mono text-[10px] text-white/30">{alert.time}</span>
                          </div>
                          <p className="text-xs text-white/80 font-medium leading-relaxed font-sans">{alert.msg}</p>
                        </div>
                        <button
                          onClick={() => acknowledgeAlert(alert.id)}
                          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-500 text-black hover:bg-cyan-400 text-xs font-bold font-mono tracking-wider transition-colors shrink-0 cursor-pointer"
                        >
                          <Check size={14} strokeWidth={3} />
                          <span>ACKNOWLEDGE</span>
                        </button>
                      </div>
                    );
                  })
                )
              ) : (
                alertHistory.length === 0 ? (
                  <div className="flex flex-col items-center justify-center p-12 text-center">
                    <span className="text-white/20 text-3xl">📭</span>
                    <h4 className="text-sm font-bold text-white mt-4">History Log Empty</h4>
                    <p className="text-[10px] text-white/40 mt-1">No past incidents stored in current session.</p>
                  </div>
                ) : (
                  alertHistory.map((alert, idx) => {
                    const style = getAlertStyle(alert.level);
                    return (
                      <div key={idx} className="p-4 rounded-xl border border-white/5 bg-white/5 flex justify-between items-center text-xs">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-white/70 font-semibold">{alert.sensor} Incident</span>
                            <span className="text-[10px] font-mono text-white/30">{alert.time}</span>
                          </div>
                          <p className="text-[11px] text-white/50">{alert.msg.substring(0, 75)}...</p>
                        </div>
                        <span className={`font-mono text-[9px] font-bold tracking-wider px-2 py-0.5 rounded border uppercase ${
                          alert.acknowledged 
                            ? 'border-emerald-500/20 text-emerald-400 bg-emerald-500/5' 
                            : 'border-white/5 text-white/40 bg-white/5'
                        }`}>
                          {alert.acknowledged ? 'RESOLVED' : 'FIRED'}
                        </span>
                      </div>
                    );
                  })
                )
              )}
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Escalation rules and notification settings */}
        <div className="space-y-6">
          {/* Notification channel setup details */}
          <GlassCard className="p-6 border-white/5">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Emergency Escalation matrix</h3>
            <p className="text-xs text-white/50 leading-relaxed mb-6">
              When gas thresholds are breached, the ESP32 and dashboard synchronize to execute automated defensive pathways:
            </p>

            <div className="space-y-4 font-mono text-[11px]">
              {/* Step 1: buzzer */}
              <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-start gap-3">
                <Volume2 className="text-cyan-400 mt-0.5 shrink-0" size={16} />
                <div>
                  <span className="text-white font-bold block">1. Audible Local Siren</span>
                  <span className="text-white/50 text-[10px] mt-0.5 block leading-relaxed">Runs 880Hz audio oscillators directly inside active operator screens.</span>
                </div>
              </div>

              {/* Step 2: Pushbullet */}
              <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-start gap-3">
                <Send className="text-purple-400 mt-0.5 shrink-0" size={16} />
                <div>
                  <span className="text-white font-bold block">2. Pushbullet SMS Broadcast</span>
                  <span className="text-white/50 text-[10px] mt-0.5 block leading-relaxed">
                    {apiKeys.pushbulletToken 
                      ? 'Pushbullet token synched. Dispatching emergency alerts to mobile channels.' 
                      : 'No Pushbullet key entered. Add API token in Settings to enable mobile alerts.'}
                  </span>
                </div>
              </div>

              {/* Step 3: Hardware shutoff */}
              <div className="p-3 rounded-lg bg-white/5 border border-white/5 flex items-start gap-3">
                <Radio className="text-emerald-400 mt-0.5 shrink-0" size={16} />
                <div>
                  <span className="text-white font-bold block">3. ESP32 Relay Vent Cycle</span>
                  <span className="text-white/50 text-[10px] mt-0.5 block leading-relaxed">Sends automated triggers to open industrial ventilation relays.</span>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

      </div>
    </DashboardLayout>
  );
}
