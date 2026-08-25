import React, { useState } from 'react';
import {
  LineChart as ChartIcon,
  TrendingUp,
  Download,
  FileText,
  AlertTriangle,
  BrainCircuit,
  Zap,
  Activity,
  CheckCircle,
  Calendar,
  Layers
} from 'lucide-react';
import { downloadCSV, downloadJSON, printTelemetryReport } from '../utils/export';

export const AnalyticsScreen: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d' | 'season'>('24h');
  const [selectedModel, setSelectedModel] = useState('Ensemble Hydrological AI v3.1');

  const handleExportData = (type: 'csv' | 'json' | 'print') => {
    const sampleData = [
      { timestamp: '2026-08-25 00:00', waterLevelM: 1.2, rainfallMmh: 4.2, anomalyScore: 0.05 },
      { timestamp: '2026-08-25 04:00', waterLevelM: 1.6, rainfallMmh: 12.5, anomalyScore: 0.12 },
      { timestamp: '2026-08-25 08:00', waterLevelM: 2.1, rainfallMmh: 28.0, anomalyScore: 0.45 },
      { timestamp: '2026-08-25 12:00', waterLevelM: 2.5, rainfallMmh: 42.0, anomalyScore: 0.88 },
      { timestamp: '2026-08-25 16:00', waterLevelM: 2.8, rainfallMmh: 18.0, anomalyScore: 0.94 }
    ];

    if (type === 'csv') downloadCSV('FloodGuard_Hydrology_Analytics', sampleData);
    else if (type === 'json') downloadJSON('FloodGuard_Hydrology_Analytics', sampleData);
    else printTelemetryReport('FloodGuard SITREP');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 font-sans">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-[#c6c6cd]/50 p-5 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-[#131b2e] text-white">
            <ChartIcon className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#0b1c30] tracking-tight">
              Predictive Telemetry & Hydrological Analytics
            </h1>
            <p className="text-xs text-[#5c5e68] font-mono mt-0.5">
              Catchment runoff forecasting, rate-of-rise anomaly detection & historical discharge curves
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1 bg-[#eff4ff] border border-[#c6c6cd] rounded-xl p-1 text-xs font-mono">
            {(['24h', '7d', '30d', 'season'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1 rounded-lg uppercase transition-colors ${
                  timeRange === range
                    ? 'bg-[#131b2e] text-white font-bold'
                    : 'text-[#5c5e68] hover:bg-white'
                }`}
              >
                {range}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleExportData('csv')}
              className="flex items-center gap-1 px-3 py-2 bg-white border border-[#c6c6cd] hover:bg-[#eff4ff] text-[#0b1c30] text-xs font-mono rounded-xl transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>CSV</span>
            </button>
            <button
              onClick={() => handleExportData('print')}
              className="flex items-center gap-1 px-3 py-2 bg-[#131b2e] hover:bg-[#213145] text-white text-xs font-mono rounded-xl transition-colors shadow-xs"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Generate SITREP</span>
            </button>
          </div>
        </div>
      </div>

      {/* AI Hydrological Anomaly Banner */}
      <div className="bg-[#131b2e] text-white rounded-2xl border border-[#213145] p-5 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-mono">
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
            <BrainCircuit className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-sm text-cyan-300">
                Hydrological Anomaly Detected: Flash Surge Rate +1.8x
              </h3>
              <span className="text-[10px] bg-red-500/30 text-red-300 border border-red-500/50 px-2 py-0.5 rounded-full font-bold">
                Confidence: 94.2%
              </span>
            </div>
            <p className="text-xs text-[#bec6e0] mt-1 font-sans leading-relaxed">
              Ground sensor gradient indicates rate-of-water-rise (0.42m/hour) exceeds 10-year historical baseline for equivalent 165mm rainfall. Upstream embankment breach likely near Km 42.
            </p>
          </div>
        </div>
        <div className="text-right whitespace-nowrap hidden md:block">
          <span className="text-xs text-cyan-300 block font-bold">Model Engine:</span>
          <span className="text-[11px] text-[#bec6e0]">{selectedModel}</span>
        </div>
      </div>

      {/* Primary Comparative Dual Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Runoff vs Surge Chart (8 Cols) */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-[#c6c6cd]/50 p-6 shadow-sm space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-[#eff4ff]">
            <div>
              <h3 className="text-base font-bold font-mono uppercase text-[#0b1c30]">
                Precipitation vs River Stage Inflow
              </h3>
              <p className="text-xs text-[#5c5e68] font-mono">
                Catchment lag correlation: 45 min lag between rainfall peak and gauge peak
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs font-mono">
              <span className="flex items-center gap-1.5 text-blue-600 font-semibold">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                Rainfall (mm/h)
              </span>
              <span className="flex items-center gap-1.5 text-[#ba1a1a] font-semibold">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ba1a1a]" />
                Water Stage (m)
              </span>
            </div>
          </div>

          {/* SVG Multi-axis chart */}
          <div className="h-72 w-full bg-[#eff4ff]/60 rounded-xl relative overflow-hidden border border-[#c6c6cd]/40 p-4 flex flex-col justify-between">
            {/* Dashed Danger Line */}
            <div className="absolute top-[28%] left-0 right-0 border-t-2 border-dashed border-[#ba1a1a] z-10 flex items-center justify-between px-3">
              <span className="text-[10px] font-mono text-[#ba1a1a] font-bold">
                EMBANKMENT CREST LIMIT: 2.50m
              </span>
              <span className="bg-[#ba1a1a] text-white text-[9px] font-mono px-1.5 py-0.5 rounded font-bold">
                BREACH RISK
              </span>
            </div>

            <svg className="w-full h-full overflow-visible" viewBox="0 0 500 200" preserveAspectRatio="none">
              {/* Rain bars (Blue) */}
              <g fill="#93c5fd" opacity="0.6">
                <rect x="20" y="140" width="16" height="60" rx="2" />
                <rect x="70" y="110" width="16" height="90" rx="2" />
                <rect x="120" y="80" width="16" height="120" rx="2" />
                <rect x="170" y="40" width="16" height="160" rx="2" />
                <rect x="220" y="20" width="16" height="180" rx="2" fill="#3b82f6" />
                <rect x="270" y="60" width="16" height="140" rx="2" />
                <rect x="320" y="90" width="16" height="110" rx="2" />
                <rect x="370" y="130" width="16" height="70" rx="2" />
                <rect x="420" y="160" width="16" height="40" rx="2" />
              </g>

              {/* Water level curve (Red) */}
              <path
                d="M20,170 Q120,160 220,110 T320,40 T460,25"
                fill="none"
                stroke="#ba1a1a"
                strokeWidth="3.5"
              />
              {/* Points */}
              <circle cx="220" cy="110" r="4" fill="#ba1a1a" />
              <circle cx="320" cy="40" r="5" fill="#ba1a1a" className="pulse-red" />
              <circle cx="460" cy="25" r="5" fill="#ba1a1a" className="pulse-red" />
            </svg>

            {/* Time labels */}
            <div className="flex justify-between text-[11px] font-mono text-[#5c5e68] border-t border-[#c6c6cd]/50 pt-2">
              <span>00:00</span>
              <span>04:00</span>
              <span>08:00 (Rain Peak)</span>
              <span>12:00</span>
              <span>16:00 (Surge Peak)</span>
              <span>20:00</span>
            </div>
          </div>
        </div>

        {/* Telemetry Accuracy & Battery Degradation Gauge (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-[#c6c6cd]/50 p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-bold font-mono uppercase text-[#0b1c30] pb-2 border-b border-[#eff4ff] flex items-center justify-between">
              <span>Hardware Health & Uptime</span>
              <Zap className="w-4 h-4 text-amber-500" />
            </h3>

            <div className="space-y-3 font-mono text-xs">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-[#5c5e68]">Sensor Fleet Uptime</span>
                  <span className="font-bold text-emerald-600">99.8% (30 Days)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-emerald-500 h-2 rounded-full w-[99.8%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-[#5c5e68]">Solar LiFePO4 Reserve</span>
                  <span className="font-bold text-amber-600">64% (2.4 Days Autonomy)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-amber-500 h-2 rounded-full w-[64%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-[#5c5e68]">Ultrasonic Sensor Drift</span>
                  <span className="font-bold text-blue-600">&lt; 0.4% Calibrated</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full w-[96%]" />
                </div>
              </div>
            </div>

            <div className="p-3 bg-[#eff4ff] rounded-xl border border-[#c6c6cd]/40 text-xs text-[#0b1c30]">
              <strong className="block font-bold mb-1">Preventative Maintenance Notice:</strong>
              Node 3 (Bridge Pier) ultrasonic transducer has accumulated mud splatter. Auto-calibration offset applied.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
