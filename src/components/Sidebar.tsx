'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useIoT } from '../context/IoTContext';
import {
  LayoutDashboard,
  BarChart3,
  BrainCircuit,
  BellRing,
  Activity,
  FileSpreadsheet,
  Sliders,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  Radio,
  Award
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, activeAlerts, connectionStatus } = useIoT();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'AI Insights', path: '/insights', icon: BrainCircuit },
    { name: 'Alerts', path: '/alerts', icon: BellRing, badge: activeAlerts.length },
    { name: 'Sensors', path: '/sensors', icon: Activity },
    { name: 'Device Console', path: '/device', icon: Radio },
    { name: 'Reports', path: '/reports', icon: FileSpreadsheet },
    { name: 'Project Showcase', path: '/showcase', icon: Award },
    { name: 'Settings', path: '/settings', icon: Sliders },
    ...(user?.role === 'Admin' ? [{ name: 'Admin Panel', path: '/admin', icon: ShieldCheck }] : [])
  ];

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const toggleSidebar = () => setIsOpen(!isOpen);

  // Connection Indicator Details
  const statusColors = {
    connected: 'bg-emerald-500 shadow-emerald-500/50',
    connecting: 'bg-amber-500 shadow-amber-500/50 animate-pulse',
    offline: 'bg-red-500 shadow-red-500/50'
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden fixed top-4 left-4 z-50 p-2.5 rounded-xl bg-black/60 border border-white/10 backdrop-blur-md text-white/80 hover:text-white"
        aria-label="Toggle Navigation Menu"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Main Sidebar Wrapper */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-40 w-64 lg:w-72
          flex flex-col justify-between
          backdrop-blur-2xl bg-black/70 border-r border-white/10
          transition-transform duration-300 ease-out
          lg:translate-x-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Upper Sidebar */}
        <div className="flex flex-col px-6 pt-8 overflow-y-auto">
          {/* Logo Section */}
          <Link href="/dashboard" onClick={() => setIsOpen(false)} className="flex items-center gap-3 group px-2 mb-8">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-emerald-500 shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-transform duration-300 group-hover:scale-105">
              <Radio className="text-black stroke-[2.5px]" size={20} />
              <span className="absolute -inset-1 rounded-xl bg-gradient-to-tr from-cyan-500 to-emerald-500 opacity-20 blur-sm group-hover:opacity-40 transition-opacity"></span>
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/70">
                GasGuard <span className="text-cyan-400 font-mono text-xs px-1.5 py-0.5 rounded border border-cyan-400/20 bg-cyan-400/5 ml-1">AI</span>
              </h1>
              <p className="text-[10px] tracking-wider text-emerald-400/80 font-semibold font-mono uppercase mt-0.5">EL ENVIRONMENTAL</p>
            </div>
          </Link>

          {/* User profile capsule */}
          {user && (
            <div className="mb-6 p-4 rounded-xl bg-white/5 border border-white/5 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 border border-cyan-500/30 flex items-center justify-center font-bold text-cyan-400 uppercase">
                  {user.name.charAt(0)}
                </div>
                <div className="overflow-hidden">
                  <h4 className="text-sm font-semibold text-white/90 truncate">{user.name}</h4>
                  <span className="inline-block text-[9px] font-bold tracking-wider font-mono text-cyan-400/90 border border-cyan-400/30 bg-cyan-400/5 px-2 py-0.5 rounded-full mt-0.5">
                    {user.role}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Menu Items */}
          <nav className="space-y-1.5">
            {menuItems.map(item => {
              const isActive = pathname === item.path;
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  href={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`
                    relative flex items-center justify-between px-4 py-3 rounded-xl
                    transition-all duration-200 group
                    ${isActive 
                      ? 'bg-gradient-to-r from-cyan-500/10 to-emerald-500/5 border-l-2 border-cyan-500 text-white shadow-[0_0_20px_rgba(6,182,212,0.05)]' 
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                    }
                  `}
                >
                  <div className="flex items-center gap-3.5">
                    <Icon 
                      size={18} 
                      className={`
                        transition-transform duration-300 group-hover:scale-110
                        ${isActive ? 'text-cyan-400' : 'text-white/40 group-hover:text-cyan-400/80'}
                      `}
                    />
                    <span className="text-sm font-medium tracking-wide">{item.name}</span>
                  </div>

                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 animate-pulse">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Lower Sidebar / Connection Status & Logout */}
        <div className="p-6 border-t border-white/5 space-y-4 bg-black/20">
          {/* Connection Status Widget */}
          <div className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-white/5 border border-white/5 font-mono text-[10px]">
            <div className="flex items-center gap-2 text-white/50">
              <div className={`w-2 h-2 rounded-full ${statusColors[connectionStatus]}`} />
              <span className="tracking-wide uppercase font-semibold">TELEMETRY</span>
            </div>
            <span className="text-white/80 font-bold uppercase tracking-wider">{connectionStatus}</span>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-3.5 px-4 py-3 rounded-xl border border-white/10 hover:border-red-500/30 hover:bg-red-500/5 text-white/60 hover:text-red-400 transition-all duration-300 font-medium text-sm"
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Click Outside Mobile Overlay */}
      {isOpen && (
        <div
          onClick={toggleSidebar}
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-30 transition-opacity"
        />
      )}
    </>
  );
};
