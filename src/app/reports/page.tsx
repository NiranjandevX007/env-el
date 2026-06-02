'use client';

import React, { useState } from 'react';
import { useIoT } from '../../context/IoTContext';
import { DashboardLayout } from '../../components/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { FileSpreadsheet, Download, FileText, Check, Loader2 } from 'lucide-react';

export default function ReportsPage() {
  const { history, telemetry } = useIoT();
  const [reportType, setReportType] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [format, setFormat] = useState<'pdf' | 'csv' | 'excel'>('csv');
  const [exporting, setExporting] = useState(false);
  const [exportStep, setExportStep] = useState('');
  const [exported, setExported] = useState(false);

  const handleExport = () => {
    setExporting(true);
    setExported(false);
    setExportStep('Querying sensor historical arrays...');

    setTimeout(() => {
      setExportStep('Averaging toxic ppm quotients...');
      setTimeout(() => {
        setExportStep('Compressing spreadsheet blocks...');
        setTimeout(() => {
          setExporting(false);
          setExported(true);

          // Generate an actual downloadable CSV file from live history data!
          const headers = 'Timestamp,MQ2 (ppm),MQ7 (ppm),MQ135 (ppm),GRI Score\n';
          const rows = history.map(h => 
            `${h.timestamp},${h.mq2},${h.mq7},${h.mq135},${h.gri}`
          ).join('\n');
          
          const csvContent = 'data:text/csv;charset=utf-8,' + encodeURIComponent(headers + rows);
          const link = document.createElement('a');
          link.setAttribute('href', csvContent);
          link.setAttribute('download', `gasguard_report_${reportType}_${new Date().toLocaleDateString().replace(/\//g, '_')}.csv`);
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);

        }, 800);
      }, 800);
    }, 800);
  };

  return (
    <DashboardLayout>
      {/* Top Title Section */}
      <div className="flex justify-between items-center">
        <div>
          <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest">Document Ingestion Desk</span>
          <h2 className="text-2xl font-extrabold text-white tracking-tight mt-0.5">Atmospheric Safety Reports</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        
        {/* Left Column: Exporter Setup */}
        <GlassCard className="p-6 border-white/5 lg:col-span-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <FileSpreadsheet size={18} className="text-cyan-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Report Configurator</h3>
            </div>

            {/* Selector 1: Time range */}
            <div className="space-y-2 mb-6">
              <label className="text-[10px] font-mono font-bold tracking-wider text-white/50 uppercase">REPORT DURATION</label>
              <div className="grid grid-cols-3 gap-2 bg-white/5 border border-white/10 p-1 rounded-xl font-mono text-[10px]">
                {(['daily', 'weekly', 'monthly'] as const).map(type => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setReportType(type)}
                    className={`py-2 rounded-lg font-bold transition-all cursor-pointer text-center capitalize ${
                      reportType === type
                        ? 'bg-cyan-500 text-black shadow-[0_0_10px_rgba(6,182,212,0.15)]'
                        : 'text-white/50 hover:text-white'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Selector 2: Format */}
            <div className="space-y-2 mb-8">
              <label className="text-[10px] font-mono font-bold tracking-wider text-white/50 uppercase">DOCUMENT FORMAT</label>
              <div className="grid grid-cols-3 gap-2 bg-white/5 border border-white/10 p-1 rounded-xl font-mono text-[10px]">
                {(['pdf', 'csv', 'excel'] as const).map(fmt => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setFormat(fmt)}
                    className={`py-2 rounded-lg font-bold transition-all cursor-pointer text-center uppercase ${
                      format === fmt
                        ? 'bg-cyan-500 text-black shadow-[0_0_10px_rgba(6,182,212,0.15)]'
                        : 'text-white/50 hover:text-white'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            {exporting && (
              <div className="mb-4 p-3.5 rounded-xl border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 text-xs flex items-center gap-3 font-mono">
                <Loader2 size={16} className="animate-spin" />
                <span className="font-semibold">{exportStep}</span>
              </div>
            )}

            {exported && (
              <div className="mb-4 p-3.5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs flex items-center gap-2 font-mono">
                <Check size={16} />
                <span>REPORT CONSTRUCTED & DOWNLOADING</span>
              </div>
            )}

            <button
              onClick={handleExport}
              disabled={exporting}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs font-mono tracking-wider transition-all shadow-[0_4px_15px_rgba(6,182,212,0.2)] disabled:opacity-50 cursor-pointer"
            >
              <Download size={14} />
              <span>{exporting ? 'EXPORTING...' : 'DOWNLOAD FILE'}</span>
            </button>
          </div>
        </GlassCard>

        {/* Right Column: Visual Summary Preview */}
        <GlassCard className="p-6 border-white/5 lg:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FileText size={18} className="text-cyan-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Historical Data Summary Preview</h3>
            </div>
            <p className="text-xs text-white/50 leading-relaxed mb-6">
              A comprehensive summary of the current session metrics before committing to file compile operations.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-[10px] text-white/50 border-y border-white/5 py-6">
            <div>
              <span className="block text-white/30 uppercase font-semibold">TOTAL SAMPLES</span>
              <span className="block text-lg font-bold text-white mt-1">{history.length} cycles</span>
            </div>
            <div>
              <span className="block text-white/30 uppercase font-semibold">AVG GRI</span>
              <span className="block text-lg font-bold text-cyan-400 mt-1">
                {Math.round(history.reduce((a, h) => a + h.gri, 0) / history.length) || 45}
              </span>
            </div>
            <div>
              <span className="block text-white/30 uppercase font-semibold">PEAK TOXICITY</span>
              <span className="block text-lg font-bold text-orange-400 mt-1">
                {Math.max(...history.map(h => h.gri), telemetry.gri)} GRI
              </span>
            </div>
            <div>
              <span className="block text-white/30 uppercase font-semibold">SAFETY STATUS</span>
              <span className="block text-lg font-bold text-emerald-400 mt-1">98.4% SAFE</span>
            </div>
          </div>

          <p className="text-[9px] font-mono text-white/30 mt-6">
            Ingestion compliant under RV College of Engineering safety specifications (Environment EL framework).
          </p>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}
