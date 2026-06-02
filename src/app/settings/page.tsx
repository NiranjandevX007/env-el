'use client';

import React, { useState } from 'react';
import { useIoT } from '../../context/IoTContext';
import { DashboardLayout } from '../../components/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { Sliders, Key, Bell, Check, Save } from 'lucide-react';

export default function SettingsPage() {
  const {
    apiKeys,
    setApiKeys,
    thresholds,
    setThresholds,
    calibration
  } = useIoT();

  // API State
  const [channelId, setChannelId] = useState(apiKeys.thingSpeakChannelId);
  const [readKey, setReadKey] = useState(apiKeys.thingSpeakReadApiKey);
  const [pbToken, setPbToken] = useState(apiKeys.pushbulletToken);
  const [fbApiKey, setFbApiKey] = useState(apiKeys.firebaseApiKey);

  // Threshold State
  const [mq2Warn, setMq2Warn] = useState(thresholds.mq2.warn);
  const [mq2Crit, setMq2Crit] = useState(thresholds.mq2.critical);
  const [mq7Warn, setMq7Warn] = useState(thresholds.mq7.warn);
  const [mq7Crit, setMq7Crit] = useState(thresholds.mq7.critical);
  const [mq135Warn, setMq135Warn] = useState(thresholds.mq135.warn);
  const [mq135Crit, setMq135Crit] = useState(thresholds.mq135.critical);

  const [savingKeys, setSavingKeys] = useState(false);
  const [savedKeys, setSavedKeys] = useState(false);
  const [savingLimits, setSavingLimits] = useState(false);
  const [savedLimits, setSavedLimits] = useState(false);

  const handleSaveKeys = (e: React.FormEvent) => {
    e.preventDefault();
    setSavingKeys(true);
    setSavedKeys(false);

    setTimeout(() => {
      setApiKeys({
        thingSpeakChannelId: channelId,
        thingSpeakReadApiKey: readKey,
        pushbulletToken: pbToken,
        firebaseApiKey: fbApiKey
      });
      setSavingKeys(false);
      setSavedKeys(true);
      setTimeout(() => setSavedKeys(false), 2000);
    }, 1000);
  };

  const handleSaveLimits = (e: React.FormEvent) => {
    e.preventDefault();
    setSavingLimits(true);
    setSavedLimits(false);

    setTimeout(() => {
      setThresholds({
        mq2: { warn: Number(mq2Warn), critical: Number(mq2Crit) },
        mq7: { warn: Number(mq7Warn), critical: Number(mq7Crit) },
        mq135: { warn: Number(mq135Warn), critical: Number(mq135Crit) },
        gri: { warn: 120, critical: 250 }
      });
      setSavingLimits(false);
      setSavedLimits(true);
      setTimeout(() => setSavedLimits(false), 2000);
    }, 1000);
  };

  return (
    <DashboardLayout>
      {/* Top Title Section */}
      <div className="flex justify-between items-center">
        <div>
          <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest">Global Control Variables</span>
          <h2 className="text-2xl font-extrabold text-white tracking-tight mt-0.5">Operational Settings</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        
        {/* Left Column: API Keys setup */}
        <GlassCard className="p-6 border-white/5">
          <div className="flex items-center gap-2 mb-6">
            <Key size={18} className="text-cyan-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Cloud Integrations & API Keys</h3>
          </div>

          {savedKeys && (
            <div className="mb-4 p-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs flex items-center gap-2 font-mono">
              <Check size={16} />
              <span>CLOUD CREDENTIALS SYNCHRONIZED</span>
            </div>
          )}

          <form onSubmit={handleSaveKeys} className="space-y-4">
            {/* ThingSpeak Channel */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono font-bold tracking-wider text-white/50 uppercase">ThingSpeak Channel ID</label>
              <input
                type="text"
                value={channelId}
                onChange={(e) => setChannelId(e.target.value)}
                placeholder="e.g. 2456789"
                className="w-full px-4 py-2.5 text-sm text-white bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500 font-mono"
              />
            </div>

            {/* ThingSpeak Read API Key */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono font-bold tracking-wider text-white/50 uppercase">ThingSpeak Read API Key</label>
              <input
                type="password"
                value={readKey}
                onChange={(e) => setReadKey(e.target.value)}
                placeholder="••••••••••••••••"
                className="w-full px-4 py-2.5 text-sm text-white bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500 font-mono"
              />
            </div>

            {/* Pushbullet Token */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono font-bold tracking-wider text-white/50 uppercase">Pushbullet API Token</label>
              <input
                type="password"
                value={pbToken}
                onChange={(e) => setPbToken(e.target.value)}
                placeholder="e.g. o.abcdefghijklmnopqrstuvw"
                className="w-full px-4 py-2.5 text-sm text-white bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500 font-mono"
              />
            </div>

            {/* Firebase Config Key */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono font-bold tracking-wider text-white/50 uppercase">Firebase API Key</label>
              <input
                type="password"
                value={fbApiKey}
                onChange={(e) => setFbApiKey(e.target.value)}
                placeholder="••••••••••••••••"
                className="w-full px-4 py-2.5 text-sm text-white bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500 font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={savingKeys}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs font-mono tracking-wider transition-all shadow-[0_4px_15px_rgba(6,182,212,0.2)] disabled:opacity-50 cursor-pointer mt-6"
            >
              <Save size={14} />
              <span>{savingKeys ? 'SAVING KEYS...' : 'SAVE CONFIGURATIONS'}</span>
            </button>
          </form>
        </GlassCard>

        {/* Right Column: Threshold Configs */}
        <GlassCard className="p-6 border-white/5">
          <div className="flex items-center gap-2 mb-6">
            <Sliders size={18} className="text-cyan-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Telemetry Hazard Thresholds</h3>
          </div>

          {savedLimits && (
            <div className="mb-4 p-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs flex items-center gap-2 font-mono">
              <Check size={16} />
              <span>LIMIT BASES RELOADED</span>
            </div>
          )}

          <form onSubmit={handleSaveLimits} className="space-y-4 font-mono text-xs">
            {/* MQ2 */}
            <div className="grid grid-cols-2 gap-4 pb-4 border-b border-white/5">
              <div className="space-y-1.5">
                <label className="text-[9px] text-white/40 block">MQ2 WARNING (ppm)</label>
                <input
                  type="number"
                  value={mq2Warn}
                  onChange={(e) => setMq2Warn(Number(e.target.value))}
                  className="w-full px-3 py-2 text-white bg-white/5 border border-white/10 rounded-lg focus:outline-none font-bold"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] text-white/40 block">MQ2 CRITICAL (ppm)</label>
                <input
                  type="number"
                  value={mq2Crit}
                  onChange={(e) => setMq2Crit(Number(e.target.value))}
                  className="w-full px-3 py-2 text-white bg-white/5 border border-white/10 rounded-lg focus:outline-none font-bold"
                />
              </div>
            </div>

            {/* MQ7 */}
            <div className="grid grid-cols-2 gap-4 pb-4 border-b border-white/5">
              <div className="space-y-1.5">
                <label className="text-[9px] text-white/40 block">MQ7 WARNING (ppm)</label>
                <input
                  type="number"
                  value={mq7Warn}
                  onChange={(e) => setMq7Warn(Number(e.target.value))}
                  className="w-full px-3 py-2 text-white bg-white/5 border border-white/10 rounded-lg focus:outline-none font-bold"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] text-white/40 block">MQ7 CRITICAL (ppm)</label>
                <input
                  type="number"
                  value={mq7Crit}
                  onChange={(e) => setMq7Crit(Number(e.target.value))}
                  className="w-full px-3 py-2 text-white bg-white/5 border border-white/10 rounded-lg focus:outline-none font-bold"
                />
              </div>
            </div>

            {/* MQ135 */}
            <div className="grid grid-cols-2 gap-4 pb-4">
              <div className="space-y-1.5">
                <label className="text-[9px] text-white/40 block">MQ135 WARNING (ppm)</label>
                <input
                  type="number"
                  value={mq135Warn}
                  onChange={(e) => setMq135Warn(Number(e.target.value))}
                  className="w-full px-3 py-2 text-white bg-white/5 border border-white/10 rounded-lg focus:outline-none font-bold"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] text-white/40 block">MQ135 CRITICAL (ppm)</label>
                <input
                  type="number"
                  value={mq135Crit}
                  onChange={(e) => setMq135Crit(Number(e.target.value))}
                  className="w-full px-3 py-2 text-white bg-white/5 border border-white/10 rounded-lg focus:outline-none font-bold"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={savingLimits}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs font-mono tracking-wider transition-all shadow-[0_4px_15px_rgba(6,182,212,0.2)] disabled:opacity-50 cursor-pointer mt-6"
            >
              <Save size={14} />
              <span>{savingLimits ? 'UPDATING THRESHOLDS...' : 'SAVE THRESHOLDS'}</span>
            </button>
          </form>
        </GlassCard>

      </div>
    </DashboardLayout>
  );
}
