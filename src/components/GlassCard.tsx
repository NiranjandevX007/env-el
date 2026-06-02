'use client';

import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'green' | 'orange' | 'red' | 'cyan' | 'purple' | 'none';
  hoverEffect?: boolean;
  onClick?: () => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  glowColor = 'none',
  hoverEffect = false,
  onClick
}) => {
  const glowStyles = {
    green: 'shadow-[0_0_15px_rgba(16,185,129,0.15)] border-emerald-500/30 hover:border-emerald-500/50',
    orange: 'shadow-[0_0_15px_rgba(249,115,22,0.15)] border-orange-500/30 hover:border-orange-500/50',
    red: 'shadow-[0_0_15px_rgba(239,68,68,0.15)] border-red-500/30 hover:border-red-500/50',
    cyan: 'shadow-[0_0_15px_rgba(6,182,212,0.15)] border-cyan-500/30 hover:border-cyan-500/50',
    purple: 'shadow-[0_0_15px_rgba(168,85,247,0.15)] border-purple-500/30 hover:border-purple-500/50',
    none: 'border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.4)]'
  };

  const baseStyle = `
    backdrop-blur-xl
    bg-black/40
    border
    rounded-2xl
    p-6
    transition-all
    duration-300
    ${glowStyles[glowColor]}
    ${hoverEffect ? 'hover:translate-y-[-4px] hover:shadow-[0_10px_30px_rgba(0,243,255,0.08)]' : ''}
    ${onClick ? 'cursor-pointer active:scale-[0.98]' : ''}
  `;

  return (
    <div className={`${baseStyle} ${className}`} onClick={onClick}>
      {children}
    </div>
  );
};
