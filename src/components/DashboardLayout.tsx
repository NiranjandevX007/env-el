'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useIoT } from '../context/IoTContext';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { PresentationController } from './PresentationController';
import { Cpu } from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
  requiredRole?: 'Admin' | 'Operator' | 'Guest';
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  requiredRole
}) => {
  const router = useRouter();
  const { user, connectionStatus } = useIoT();
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    // Check local storage for persistent session
    const stored = localStorage.getItem('gasguard_user');
    
    if (!user && !stored) {
      router.push('/login');
    } else {
      if (requiredRole && user && user.role !== requiredRole && user.role !== 'Admin') {
        router.push('/dashboard');
      } else {
        setCheckingAuth(false);
      }
    }
  }, [user, router, requiredRole]);

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#030305] flex flex-col items-center justify-center font-mono">
        <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 to-emerald-500 shadow-[0_0_30px_rgba(6,182,212,0.3)] animate-pulse mb-6">
          <Cpu className="text-black stroke-[2.5px] animate-spin" size={28} style={{ animationDuration: '3s' }} />
        </div>
        <div className="text-sm font-bold text-white tracking-widest uppercase">Authorizing Console Link</div>
        <div className="text-[10px] text-cyan-400/70 font-semibold tracking-wider uppercase mt-2">SECURE GATEWAY v3.1</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030305] flex">
      {/* Sleek Navigation Column */}
      <Sidebar />

      {/* Main Control Panel */}
      <div className="flex-1 flex flex-col pl-0 lg:pl-62 xl:pl-72 min-h-screen overflow-x-hidden">
        {/* Top Control Header */}
        <Header />

        {/* Dynamic Panel Content */}
        <main className="flex-grow p-6 lg:p-8 relative z-10">
          <div className="absolute inset-0 mesh-bg opacity-20 pointer-events-none z-0" />
          <div className="relative z-10 max-w-7xl mx-auto space-y-8">
            {children}
          </div>
        </main>
      </div>
      
      {/* Floating Judging exhibition controller */}
      <PresentationController />
    </div>
  );
};
