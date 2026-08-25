import React, { useState } from 'react';
import {
  FileText,
  Settings as SettingsIcon,
  Sliders,
  Download,
  Printer,
  CheckCircle,
  Save,
  Radio,
  Cpu,
  BellRing
} from 'lucide-react';
import { downloadCSV, downloadJSON, printTelemetryReport } from '../utils/export';

export const ReportsSettingsScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'reports' | 'settings'>('reports');

  // Calibration Settings
  const [waterDangerThreshold, setWaterDangerThreshold] = useState(2.5);
  const [rainAlertIntensity, setRainAlertIntensity] = useState(15.0);
  const [loraChannelFreq, setLoraChannelFreq] = useState('915.0 MHz (Band US915 / IN865)');
  const [autoSirenEnabled, setAutoSirenEnabled] = useState(true);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 font-sans">
      {/* Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-blue-600 text-white shadow-xs">
            {activeTab === 'reports' ? <FileText className="w-5 h-5" /> : <SettingsIcon className="w-5 h-5" />}
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              {activeTab === 'reports' ? 'Situation Reports (SITREP) & Export' : 'System Calibration & Hardware Config'}
            </h1>
            <p className="text-xs text-slate-500 font-mono mt-0.5">
              {activeTab === 'reports'
                ? 'Automated disaster summary generation, official bulletins & audit records'
                : 'IoT threshold limits, RF LoRa mesh channels & trigger rules'}
            </p>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-lg p-1 text-xs font-mono">
          <button
            onClick={() => setActiveTab('reports')}
            className={`px-4 py-2 rounded-md font-bold transition-colors ${
              activeTab === 'reports' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-200/50'
            }`}
          >
            SITREP Reports
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 rounded-md font-bold transition-colors ${
              activeTab === 'settings' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-200/50'
            }`}
          >
            Hardware Settings
          </button>
        </div>
      </div>

      {activeTab === 'reports' ? (
        <div className="space-y-6">
          {/* Active Situation Report Preview Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm space-y-6">
            <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="text-xs font-mono font-bold text-red-600 uppercase tracking-wider block">
                  OFFICIAL MUNICIPAL DISASTER BULLETIN
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                  FLOODGUARD SITUATION REPORT (SITREP #04)
                </h2>
                <p className="text-xs text-slate-500 font-mono mt-0.5">
                  Generated at 2026-08-25 11:00 UTC | Guwahati Basin Command Center
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => printTelemetryReport('FloodGuard SITREP')}
                  className="flex items-center gap-1.5 px-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 text-xs font-mono font-bold rounded-lg transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Document</span>
                </button>
                <button
                  onClick={() => downloadJSON('FloodGuard_SITREP_04', {
                    reportId: 'SITREP-04',
                    timestamp: new Date().toISOString(),
                    overallRisk: 'HIGH',
                    breachedSectors: ['Sector 7', 'Sector 4'],
                    peakWaterLevel: '2.8m (Breach Limit 2.5m)',
                    evacuatedCount: 420,
                    activeResponders: 4
                  })}
                  className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-mono font-bold rounded-lg transition-colors shadow-xs"
                >
                  <Download className="w-4 h-4" />
                  <span>Export JSON</span>
                </button>
              </div>
            </div>

            {/* SITREP Content Blocks */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
              <div className="p-4 bg-red-50/60 rounded-lg border border-red-200">
                <span className="text-red-800 uppercase font-bold block mb-1">OVERALL STATUS</span>
                <span className="text-xl font-bold text-red-600">CODE RED SURGE</span>
                <p className="text-[11px] text-red-700 mt-1 font-sans">
                  Sustained precipitation 165mm. Peak river crest 2.8m above datum.
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-slate-500 uppercase font-bold block mb-1">DISPATCHED UNITS</span>
                <span className="text-xl font-bold text-slate-900">6 TASK FORCES</span>
                <p className="text-[11px] text-slate-500 mt-1 font-sans">
                  4 inflatable rescue boats active, 2 medical squads deployed.
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-slate-500 uppercase font-bold block mb-1">EVACUATION OCCUPANCY</span>
                <span className="text-xl font-bold text-blue-600">730 / 1,300 BEDS</span>
                <p className="text-[11px] text-slate-500 mt-1 font-sans">
                  Central High School and Municipal Stadium operational.
                </p>
              </div>
            </div>

            <div className="space-y-3 text-sm text-slate-700 leading-relaxed font-sans">
              <h3 className="font-bold text-base font-mono uppercase text-slate-900">
                1. Executive Telemetry Summary
              </h3>
              <p>
                At 10:42 local time, ultrasonic water stage telemetry on GPIO 5/18 (Node Alpha) confirmed river elevation crossed the 2.50m critical breach threshold, currently stabilizing at 2.84m. Low-lying wards in Sector 7 and Catchment Section 4 have experienced water depths between 60cm and 110cm.
              </p>

              <h3 className="font-bold text-base font-mono uppercase text-slate-900 pt-2">
                2. Actions Taken
              </h3>
              <ul className="list-disc pl-5 space-y-1 font-mono text-xs text-slate-600">
                <li>Acoustic siren horns triggered in Sector 4 and Sector 7 (120dB pulses).</li>
                <li>Emergency Cell Broadcast issued advising evacuation to Central High School Shelter.</li>
                <li>NDRF Water Rescue Alpha dispatched with 2 inflatable boats and drone surveillance.</li>
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm max-w-2xl mx-auto">
          <h2 className="text-lg font-bold text-slate-900 font-mono uppercase pb-3 border-b border-slate-100 mb-6">
            Sensor Calibration & Alert Rule Configuration
          </h2>

          <form onSubmit={handleSaveSettings} className="space-y-6">
            <div>
              <div className="flex justify-between mb-1.5 font-mono text-xs">
                <label className="font-bold text-slate-800">
                  Water Stage Critical Danger Threshold (Meters)
                </label>
                <span className="font-bold text-red-600">{waterDangerThreshold} m</span>
              </div>
              <input
                type="range"
                min="1.0"
                max="4.0"
                step="0.1"
                value={waterDangerThreshold}
                onChange={(e) => setWaterDangerThreshold(Number(e.target.value))}
                className="w-full accent-red-600"
              />
              <span className="text-[11px] text-slate-500 mt-1 block">
                Default embankment crest limit is 2.50m. Crossing this triggers automatic audio alarms.
              </span>
            </div>

            <div>
              <div className="flex justify-between mb-1.5 font-mono text-xs">
                <label className="font-bold text-slate-800">
                  Rainfall Alert Intensity (mm/hour)
                </label>
                <span className="font-bold text-amber-700">{rainAlertIntensity} mm/h</span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                step="1"
                value={rainAlertIntensity}
                onChange={(e) => setRainAlertIntensity(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>

            <div>
              <label className="text-xs font-mono font-bold text-slate-800 uppercase block mb-1.5">
                LoRa Mesh Carrier Frequency Band
              </label>
              <select
                value={loraChannelFreq}
                onChange={(e) => setLoraChannelFreq(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono text-slate-900 focus:ring-2 focus:ring-blue-500 focus:bg-white"
              >
                <option value="915.0 MHz (Band US915 / IN865)">915.0 MHz (Band US915 / IN865)</option>
                <option value="868.0 MHz (Band EU868)">868.0 MHz (Band EU868)</option>
                <option value="433.0 MHz (Band AS433)">433.0 MHz (Band AS433)</option>
              </select>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200">
              <div>
                <span className="text-xs font-bold font-mono text-slate-900 block">
                  Automated Siren Tower Activation
                </span>
                <span className="text-[11px] text-slate-500">
                  Automatically trigger physical horn relays when water level exceeds critical limit
                </span>
              </div>
              <input
                type="checkbox"
                checked={autoSirenEnabled}
                onChange={(e) => setAutoSirenEnabled(e.target.checked)}
                className="w-4 h-4 text-red-600 rounded"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs font-bold rounded-lg shadow-sm transition-all flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4 text-white" />
              <span>Save & Flash Configuration to Fleet</span>
            </button>

            {savedSuccess && (
              <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-lg text-emerald-900 text-xs font-mono flex items-center gap-2 animate-in fade-in">
                <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Configuration synchronized with ESP32 fleet via LoRa mesh channel.</span>
              </div>
            )}
          </form>
        </div>
      )}
    </div>
  );
};
