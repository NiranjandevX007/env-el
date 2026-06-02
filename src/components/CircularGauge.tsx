'use client';

import React, { useEffect, useState } from 'react';

interface CircularGaugeProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
}

export const CircularGauge: React.FC<CircularGaugeProps> = ({
  value,
  max = 300,
  size = 200,
  strokeWidth = 14
}) => {
  const [offset, setOffset] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  
  // Constrain value
  const safeVal = Math.min(max, Math.max(0, value));
  
  useEffect(() => {
    const progress = safeVal / max;
    const progressOffset = circumference - progress * circumference;
    setOffset(progressOffset);
  }, [safeVal, max, circumference]);

  // Color selection based on value
  const getColor = (val: number) => {
    if (val <= 50) return '#10b981'; // Emerald Green
    if (val <= 120) return '#f97316'; // Neon Orange
    if (val <= 250) return '#ef4444'; // Red Alert
    return '#dc2626'; // Deep Critical Red
  };

  const getStatusName = (val: number) => {
    if (val <= 50) return 'SAFE';
    if (val <= 120) return 'MILD RISK';
    if (val <= 250) return 'HAZARDOUS';
    return 'CRITICAL ZONE';
  };

  const color = getColor(safeVal);
  const statusStr = getStatusName(safeVal);

  return (
    <div className="flex flex-col items-center justify-center relative select-none">
      <svg
        width={size}
        height={size}
        className="transform -rotate-90 filter drop-shadow-[0_0_8px_rgba(0,0,0,0.5)]"
      >
        <defs>
          <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.4" />
            <stop offset="100%" stopColor={color} stopOpacity="1" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Background Circle */}
        <circle
          className="stroke-white/5"
          fill="transparent"
          strokeWidth={strokeWidth}
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        
        {/* Progress Circle with glow */}
        <circle
          fill="transparent"
          stroke="url(#gaugeGradient)"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          style={{
            transition: 'stroke-dashoffset 1s ease-in-out, stroke 0.5s ease',
          }}
          filter="url(#glow)"
        />
      </svg>

      {/* Internal dashboard value overlays */}
      <div className="absolute flex flex-col items-center justify-center text-center">
        <span className="text-sm font-semibold tracking-[0.2em] text-white/40 uppercase">GRI SCORE</span>
        <span 
          className="text-5xl font-bold tracking-tight mt-1 transition-all duration-500 font-mono"
          style={{ color, textShadow: `0 0 15px ${color}33` }}
        >
          {safeVal}
        </span>
        <span 
          className="text-xs font-bold tracking-wider px-3 py-1 rounded-full mt-2 transition-all duration-300 border bg-black/60"
          style={{ 
            color, 
            borderColor: `${color}40`,
            boxShadow: `inset 0 0 10px ${color}15`
          }}
        >
          {statusStr}
        </span>
      </div>
    </div>
  );
};
