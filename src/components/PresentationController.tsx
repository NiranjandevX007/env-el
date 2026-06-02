'use client';

import React, { useEffect, useState, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Play, Pause, SkipForward, SkipBack, MonitorPlay, Sparkles } from 'lucide-react';

export const PresentationController: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  
  const [isActive, setIsActive] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const presentationRoutes = [
    '/dashboard',
    '/analytics',
    '/insights',
    '/alerts',
    '/reports',
    '/showcase'
  ];

  const routeNames: Record<string, string> = {
    '/dashboard': 'Core Control Dashboard',
    '/analytics': 'Advanced Analytics Pod',
    '/insights': 'AI Exposure Insights',
    '/alerts': 'Emergency Alert Registry',
    '/reports': 'Weekly Telemetry Reports',
    '/showcase': 'Exhibition Research Deck'
  };

  // Sync state with local storage to persist across route transitions
  useEffect(() => {
    const stored = localStorage.getItem('gasguard_presentation_active');
    if (stored === 'true') {
      setIsActive(true);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('gasguard_presentation_active', isActive ? 'true' : 'false');
    
    if (isActive) {
      startCycle();
    } else {
      stopCycle();
    }

    return () => {
      stopCycle();
    };
  }, [isActive, pathname]);

  const startCycle = () => {
    stopCycle();
    setProgress(0);

    const stepMs = 100;
    const totalDuration = 8000; // 8 seconds per slide
    let elapsed = 0;

    progressIntervalRef.current = setInterval(() => {
      elapsed += stepMs;
      const percent = (elapsed / totalDuration) * 100;
      setProgress(Math.min(100, percent));
    }, stepMs);

    timerRef.current = setTimeout(() => {
      const currentIndex = presentationRoutes.indexOf(pathname);
      let nextIndex = currentIndex + 1;
      if (nextIndex >= presentationRoutes.length || nextIndex < 0) {
        nextIndex = 0;
      }
      
      const nextRoute = presentationRoutes[nextIndex];
      router.push(nextRoute);
    }, totalDuration);
  };

  const stopCycle = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    setProgress(0);
  };

  const handleToggle = () => {
    setIsActive(!isActive);
  };

  const handleNext = () => {
    const currentIndex = presentationRoutes.indexOf(pathname);
    let nextIndex = currentIndex + 1;
    if (nextIndex >= presentationRoutes.length || nextIndex < 0) nextIndex = 0;
    router.push(presentationRoutes[nextIndex]);
  };

  const handlePrev = () => {
    const currentIndex = presentationRoutes.indexOf(pathname);
    let prevIndex = currentIndex - 1;
    if (prevIndex < 0) prevIndex = presentationRoutes.length - 1;
    router.push(presentationRoutes[prevIndex]);
  };

  const isCurrentInPresentation = presentationRoutes.includes(pathname);

  // If the path is a login/landing page, do not render presentation HUD controls!
  if (!isCurrentInPresentation) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="glass-panel p-4.5 rounded-2xl flex flex-col gap-3 min-w-[280px] shadow-[0_15px_50px_rgba(0,0,0,0.8)] border border-cyan-500/20 bg-black/85 relative overflow-hidden">
        {/* Glow behind controller */}
        <div className="absolute -inset-10 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
        
        {/* Top Header */}
        <div className="flex justify-between items-center relative z-10">
          <div className="flex items-center gap-2">
            <div className={`p-1.5 rounded-lg border flex items-center justify-center ${isActive ? 'border-cyan-500/30 text-cyan-400 bg-cyan-500/5 animate-pulse' : 'border-white/10 text-white/50 bg-white/5'}`}>
              <MonitorPlay size={14} />
            </div>
            <div>
              <span className="text-[9px] font-mono font-bold tracking-widest text-cyan-400 block uppercase">Auto Judging Pilot</span>
              <span className="text-[10px] text-white font-bold block mt-0.5">
                {isActive ? 'Exhibition Running' : 'Judging Show Standby'}
              </span>
            </div>
          </div>

          <button 
            onClick={handleToggle}
            className={`px-2.5 py-1 rounded-lg font-mono text-[9px] font-bold flex items-center gap-1 cursor-pointer transition-all border ${
              isActive 
                ? 'bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/20'
                : 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/20'
            }`}
          >
            <Sparkles size={10} />
            <span>{isActive ? 'STOP DEMO' : 'START DEMO'}</span>
          </button>
        </div>

        {/* Current Active view indication */}
        <div className="p-2.5 rounded-xl border border-white/5 bg-white/5 font-mono text-[10px] text-white/70 relative z-10 flex justify-between items-center">
          <span>Active View:</span>
          <span className="text-cyan-400 font-bold">{routeNames[pathname] || 'Custom Screen'}</span>
        </div>

        {/* Controls Layout */}
        <div className="flex items-center justify-between gap-3 relative z-10 border-t border-white/5 pt-3">
          <div className="flex items-center gap-2">
            <button 
              onClick={handlePrev}
              className="p-2 rounded-lg border border-white/5 hover:border-white/20 bg-white/5 text-white/60 hover:text-white transition-all cursor-pointer"
              title="Previous View"
            >
              <SkipBack size={12} />
            </button>
            <button 
              onClick={handleToggle}
              className={`p-2 rounded-lg border transition-all cursor-pointer ${
                isActive 
                  ? 'border-orange-500/20 bg-orange-500/5 text-orange-400 hover:border-orange-500/40 hover:bg-orange-500/10'
                  : 'border-cyan-500/20 bg-cyan-500/5 text-cyan-400 hover:border-cyan-500/40 hover:bg-cyan-500/10'
              }`}
              title={isActive ? 'Pause Auto-cycle' : 'Start Auto-cycle'}
            >
              {isActive ? <Pause size={12} /> : <Play size={12} />}
            </button>
            <button 
              onClick={handleNext}
              className="p-2 rounded-lg border border-white/5 hover:border-white/20 bg-white/5 text-white/60 hover:text-white transition-all cursor-pointer"
              title="Next View"
            >
              <SkipForward size={12} />
            </button>
          </div>

          <span className="font-mono text-[9px] text-white/40">
            {isActive ? `Next screen in ${Math.ceil((100 - progress) / 12.5)}s` : 'Manual Step Active'}
          </span>
        </div>

        {/* Glow progress bar line */}
        {isActive && (
          <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-1 relative z-10">
            <div 
              className="h-full bg-gradient-to-r from-cyan-500 to-emerald-500 shadow-[0_0_8px_rgba(6,182,212,0.8)] transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
};
