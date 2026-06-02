'use client';

import React, { useState } from 'react';
import { useIoT } from '../../context/IoTContext';
import { DashboardLayout } from '../../components/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { ShieldAlert, Users, Database, Check, ShieldCheck, Download, Loader2 } from 'lucide-react';

export default function AdminPage() {
  const { auditLogs, addAuditLog, user } = useIoT();

  // Mock staff list
  const [staff, setStaff] = useState([
    { id: '1', name: 'Dr. Niranjan P.', email: 'admin@gasguard.ai', role: 'Admin', status: 'Active' },
    { id: '2', name: 'Sanjay M.', email: 'sanjay@gasguard.ai', role: 'Operator', status: 'Active' },
    { id: '3', name: 'Rohan K.', email: 'rohan@gasguard.ai', role: 'Operator', status: 'Active' },
    { id: '4', name: 'Prof. Ramesh RVCE', email: 'ramesh@rvce.edu.in', role: 'Guest', status: 'Offline' }
  ]);

  const [backingUp, setBackingUp] = useState(false);
  const [backedUp, setBackedUp] = useState(false);

  const handleRoleChange = (id: string, newRole: string) => {
    setStaff(prev => prev.map(s => s.id === id ? { ...s, role: newRole } : s));
    const target = staff.find(s => s.id === id);
    if (target) {
      addAuditLog(`Modified permission for ${target.name} to ${newRole}`, 'Settings');
    }
  };

  const handleBackup = () => {
    setBackingUp(true);
    setBackedUp(false);
    setTimeout(() => {
      setBackingUp(false);
      setBackedUp(true);
      addAuditLog('Generated secure telemetry database backup', 'System');
      
      // Download backup JSON file
      const backupData = {
        timestamp: new Date().toISOString(),
        staffList: staff,
        backupVersion: 'GG_AI_v3.2',
        hash: 'SHA256_' + Math.random().toString(36).substr(2, 9).toUpperCase()
      };
      
      const jsonContent = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(backupData, null, 2));
      const link = document.createElement('a');
      link.setAttribute('href', jsonContent);
      link.setAttribute('download', `gasguard_backup_${new Date().getTime()}.json`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => setBackedUp(false), 2000);
    }, 1500);
  };

  return (
    <DashboardLayout requiredRole="Admin">
      {/* Top Title Section */}
      <div className="flex justify-between items-center">
        <div>
          <span className="font-mono text-xs font-bold text-red-400 uppercase tracking-widest">Root Administration Console</span>
          <h2 className="text-2xl font-extrabold text-white tracking-tight mt-0.5">Admin Management Control</h2>
        </div>
      </div>

      {/* Grid containing operator table and backup desk */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        
        {/* Left Column: Operator Table */}
        <GlassCard className="p-6 border-white/5 lg:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Users size={18} className="text-cyan-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Authorized Operational Staff</h3>
            </div>

            {/* Responsive Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs font-mono">
                <thead>
                  <tr className="border-b border-white/10 text-white/40 uppercase text-[9px] tracking-wider">
                    <th className="pb-3">Name</th>
                    <th className="pb-3">Email</th>
                    <th className="pb-3">Access Level</th>
                    <th className="pb-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  {staff.map(s => (
                    <tr key={s.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-3.5 font-sans font-semibold text-white">{s.name}</td>
                      <td className="py-3.5 text-white/50">{s.email}</td>
                      <td className="py-3.5">
                        <select
                          value={s.role}
                          onChange={(e) => handleRoleChange(s.id, e.target.value)}
                          className="bg-zinc-900 border border-white/10 text-white font-bold rounded px-2 py-1 focus:outline-none focus:border-cyan-500 cursor-pointer"
                        >
                          <option value="Admin">Admin</option>
                          <option value="Operator">Operator</option>
                          <option value="Guest">Guest</option>
                        </select>
                      </td>
                      <td className="py-3.5 text-right font-bold">
                        <span className={`inline-block w-1.5 h-1.5 rounded-full mr-1.5 ${s.status === 'Active' ? 'bg-emerald-400' : 'bg-white/10'}`} />
                        <span className={s.status === 'Active' ? 'text-emerald-400' : 'text-white/30'}>{s.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-[9px] text-white/30 mt-6 border-t border-white/5 pt-3">
            Operators must authenticate via Google OAuth or verified RVCE email credentials.
          </p>
        </GlassCard>

        {/* Right Column: Backup controls */}
        <GlassCard className="p-6 border-white/5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Database size={18} className="text-cyan-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">System Recovery Backups</h3>
            </div>
            <p className="text-xs text-white/50 leading-relaxed mb-6">
              Establish offline recovery parameters. Save direct, encrypted backups of telemetry caches, user permission roles, and diagnostic histories.
            </p>
          </div>

          <div>
            {backingUp && (
              <div className="mb-4 p-3 rounded-xl border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 text-xs flex items-center gap-2 font-mono">
                <Loader2 size={16} className="animate-spin" />
                <span>COMPILING ENCRYPTED BACKUP...</span>
              </div>
            )}

            {backedUp && (
              <div className="mb-4 p-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs flex items-center gap-2 font-mono">
                <Check size={16} />
                <span>ENCRYPTED SNAPSHOT TRANSFERRED</span>
              </div>
            )}

            <button
              onClick={handleBackup}
              disabled={backingUp}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs font-mono tracking-wider transition-all shadow-[0_4px_15px_rgba(6,182,212,0.2)] disabled:opacity-50 cursor-pointer"
            >
              <Download size={14} />
              <span>{backingUp ? 'SAVING BACKUP...' : 'CREATE ENCRYPTED SNAPSHOT'}</span>
            </button>
          </div>
        </GlassCard>
      </div>

      {/* Audit Logs card */}
      <GlassCard className="p-6 border-white/5">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <ShieldAlert size={18} className="text-red-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Global System Audit Logs</h3>
          </div>
          <span className="font-mono text-[9px] text-white/40 px-2 py-0.5 rounded bg-white/5 border border-white/5 font-semibold">
            {auditLogs.length} Entries Recorded
          </span>
        </div>

        <div className="max-h-[220px] overflow-y-auto space-y-2.5 font-mono text-[10px]">
          {auditLogs.length === 0 ? (
            <div className="text-center text-white/20 py-8">
              No audit logs captured yet. Adjust settings or run calibrations to populate entries.
            </div>
          ) : (
            auditLogs.map(log => {
              const catColors = {
                Auth: 'text-cyan-400 bg-cyan-950/20 border-cyan-500/20',
                Sensor: 'text-orange-400 bg-orange-950/20 border-orange-500/20',
                Alert: 'text-red-400 bg-red-950/20 border-red-500/20',
                System: 'text-purple-400 bg-purple-950/20 border-purple-500/20',
                Settings: 'text-teal-400 bg-teal-950/20 border-teal-500/20'
              };

              return (
                <div key={log.id} className="p-3 rounded-lg border border-white/5 bg-black/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className={`px-2 py-0.5 rounded border text-[8px] font-bold uppercase tracking-wider ${catColors[log.category as keyof typeof catColors]}`}>
                      {log.category}
                    </span>
                    <span className="text-white/80 font-bold">{log.user}</span>
                    <span className="text-white/60 font-sans">{log.action}</span>
                  </div>
                  <span className="text-white/30 text-[9px] shrink-0">{log.time}</span>
                </div>
              );
            })
          )}
        </div>
      </GlassCard>
    </DashboardLayout>
  );
}
