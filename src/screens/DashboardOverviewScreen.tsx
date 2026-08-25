import React from 'react';
import {
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Droplet,
  Radio,
  Maximize2,
  AlertOctagon,
  FilePlus,
  Navigation,
  UserPlus,
  Clock,
  Activity,
  ArrowUpRight
} from 'lucide-react';
import { SensorSummary, SystemLog, ScreenId } from '../types';

interface DashboardOverviewScreenProps {
  sensors: SensorSummary[];
  logs: SystemLog[];
  onNavigate: (screen: ScreenId) => void;
  onOpenSos: () => void;
  onOpenReportModal: () => void;
}

export const DashboardOverviewScreen: React.FC<DashboardOverviewScreenProps> = ({
  sensors,
  logs,
  onNavigate,
  onOpenSos,
  onOpenReportModal
}) => {
  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Critical Emergency Alert Banner */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-4 md:p-5 flex items-start justify-between gap-4 shadow-xs relative overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-1.5 bg-red-600" />
        <div className="flex items-start gap-3.5 pl-2">
          <div className="p-2 rounded-lg bg-red-600 text-white flex-shrink-0 pulse-red">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-sm md:text-base text-red-950 font-mono tracking-wide">
                CRITICAL FLOOD ALERT
              </h3>
              <span className="bg-red-600 text-white text-[10px] font-mono px-2 py-0.5 rounded-full font-bold uppercase animate-pulse">
                Evacuation Imminent
              </span>
            </div>
            <p className="text-xs md:text-sm text-red-900/90 mt-1 leading-relaxed">
              Water levels rising rapidly in Catchment Section 4 & Sector 7. Levee sensor node 4 reporting 2.8m (93% embankment capacity). Immediate evacuation protocols active.
            </p>
          </div>
        </div>
        <button
          onClick={() => onNavigate('emergency')}
          className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-bold rounded-lg whitespace-nowrap transition-colors shadow-xs self-center"
        >
          <span>Dispatch Unit</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      {/* Main 12-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Risk Gauge, 4 Sensors, Charts (8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Overall Risk & Primary Metric Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
            {/* Circular Gauge */}
            <div className="relative w-44 h-44 flex-shrink-0 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="transparent"
                  stroke="#fee2e2"
                  strokeWidth="8"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="transparent"
                  stroke="#dc2626"
                  strokeWidth="8"
                  strokeDasharray="264"
                  strokeDashoffset="38"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-extrabold text-3xl font-mono text-red-600 tracking-tight">
                  HIGH
                </span>
                <span className="text-[10px] font-mono font-semibold text-slate-500 uppercase tracking-wider">
                  Risk Level
                </span>
              </div>
            </div>

            {/* Risk details */}
            <div className="flex-1 text-center md:text-left space-y-3">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600 pulse-red" />
                <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
                  Severe Flood Warning Active
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Reason: Heavy monsoon precipitation (165mm/24h) combined with rapid water level rise in the primary Brahmaputra catchment basin.
              </p>
              <div className="flex flex-wrap gap-2.5 justify-center md:justify-start pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-50 border border-red-200 font-mono text-xs font-semibold text-red-700">
                  <span className="w-2 h-2 rounded-full bg-red-600 pulse-red" />
                  Action Required
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 font-mono text-xs text-slate-700">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  Telemetry update: 1m ago
                </span>
              </div>
            </div>
          </div>

          {/* 4-Column Sensor Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {/* Temp Sensor */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm relative overflow-hidden flex flex-col justify-between hover:border-slate-300 transition-colors">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500" />
              <div className="flex justify-between items-start mb-2 pl-2">
                <span className="font-mono text-xs text-slate-500 uppercase font-semibold">
                  TEMP_01 (DHT11)
                </span>
                <CheckCircle className="w-4 h-4 text-emerald-500" />
              </div>
              <div className="pl-2">
                <div className="font-mono text-2xl font-bold text-slate-900">28.4°C</div>
                <div className="text-xs font-medium text-emerald-700">Normal Range</div>
              </div>
              <div className="mt-3 pt-2 h-10 w-full">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 100 25">
                  <path
                    className="sparkline"
                    d="M0,15 Q25,8 50,14 T100,12"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2.5"
                  />
                </svg>
              </div>
            </div>

            {/* Humidity Sensor */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm relative overflow-hidden flex flex-col justify-between hover:border-red-300 transition-colors">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-600" />
              <div className="flex justify-between items-start mb-2 pl-2">
                <span className="font-mono text-xs text-slate-500 uppercase font-semibold">
                  HUMID_02
                </span>
                <CheckCircle className="w-4 h-4 text-emerald-500" />
              </div>
              <div className="pl-2">
                <div className="font-mono text-2xl font-bold text-red-600">86%</div>
                <div className="text-xs font-mono font-semibold text-red-600">High Saturated</div>
              </div>
              <div className="mt-3 pt-2 h-10 w-full">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 100 25">
                  <path
                    className="sparkline"
                    d="M0,20 L20,16 L40,12 L60,8 L80,10 L100,3"
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="2.5"
                  />
                </svg>
              </div>
            </div>

            {/* Rain Gauge */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm relative overflow-hidden flex flex-col justify-between hover:border-amber-300 transition-colors">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500" />
              <div className="flex justify-between items-start mb-2 pl-2">
                <span className="font-mono text-xs text-slate-500 uppercase font-semibold">
                  RAIN_01 (ADC)
                </span>
                <CheckCircle className="w-4 h-4 text-emerald-500" />
              </div>
              <div className="pl-2">
                <div className="text-lg font-bold text-amber-700 leading-tight">Heavy Rain</div>
                <div className="text-xs font-mono text-amber-700 mt-0.5">Warning (18mm/h)</div>
              </div>
              <div className="mt-3 pt-2 h-10 w-full flex items-end justify-between px-1">
                <div className="w-2 bg-amber-400 rounded-t h-3"></div>
                <div className="w-2 bg-amber-400 rounded-t h-5"></div>
                <div className="w-2 bg-amber-500 rounded-t h-7"></div>
                <div className="w-2 bg-amber-500 rounded-t h-6"></div>
                <div className="w-2 bg-amber-600 rounded-t h-9"></div>
                <div className="w-2 bg-amber-600 rounded-t h-8"></div>
              </div>
            </div>

            {/* Water Level */}
            <div className="bg-red-50/50 rounded-xl border-2 border-red-600 p-4 shadow-sm relative overflow-hidden flex flex-col justify-between">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-red-600 pulse-red" />
              <div className="flex justify-between items-start mb-2 pl-2">
                <span className="font-mono text-xs text-slate-500 uppercase font-semibold">
                  WL_NODE_4 (HC-SR04)
                </span>
                <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
              </div>
              <div className="pl-2">
                <div className="font-mono text-2xl font-extrabold text-red-600">2.8m</div>
                <div className="text-xs font-mono font-bold text-red-600 tracking-wider">
                  CRITICAL SURGE
                </div>
              </div>
              <div className="mt-3 pt-2 h-10 w-full">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 100 25">
                  <path
                    className="sparkline"
                    d="M0,22 L20,20 L40,15 L60,11 L80,6 L100,2"
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="3"
                  />
                  <path
                    d="M0,22 L20,20 L40,15 L60,11 L80,6 L100,2 L100,25 L0,25 Z"
                    fill="rgba(220,38,38,0.15)"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Side-by-Side Data Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Water Level Trend (24h) */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-red-600" />
                  <h4 className="font-mono text-xs font-bold uppercase text-slate-900">
                    Water Level Trend (24h)
                  </h4>
                </div>
                <span className="text-[11px] font-mono text-slate-500">Breach: 2.5m</span>
              </div>

              <div className="h-48 w-full bg-slate-50 rounded-lg relative overflow-hidden border border-slate-200 p-3 flex flex-col justify-end">
                {/* Dashed Threshold Line */}
                <div className="absolute top-[30%] left-0 right-0 border-t-2 border-dashed border-red-500 z-10 flex items-center justify-end pr-2">
                  <span className="bg-red-600 text-white text-[9px] font-mono px-1.5 py-0.5 rounded font-bold shadow-xs">
                    DANGER THRESHOLD (2.5m)
                  </span>
                </div>

                {/* Bars */}
                <div className="flex items-end justify-between w-full h-full gap-2 z-0 pt-6">
                  <div className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full bg-blue-400 rounded-t h-[28%]" />
                    <span className="text-[10px] font-mono text-slate-500">00h</span>
                  </div>
                  <div className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full bg-blue-400 rounded-t h-[36%]" />
                    <span className="text-[10px] font-mono text-slate-500">04h</span>
                  </div>
                  <div className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full bg-blue-500 rounded-t h-[52%]" />
                    <span className="text-[10px] font-mono text-slate-500">08h</span>
                  </div>
                  <div className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full bg-blue-600 rounded-t h-[68%]" />
                    <span className="text-[10px] font-mono text-slate-500">12h</span>
                  </div>
                  <div className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full bg-red-600 rounded-t h-[86%] pulse-red" />
                    <span className="text-[10px] font-mono font-bold text-red-600">16h</span>
                  </div>
                  <div className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full bg-red-600 rounded-t h-[96%] pulse-red" />
                    <span className="text-[10px] font-mono font-bold text-red-600">Now</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Rainfall Intensity */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Droplet className="w-4 h-4 text-blue-600" />
                  <h4 className="font-mono text-xs font-bold uppercase text-slate-900">
                    Rainfall Intensity (mm/h)
                  </h4>
                </div>
                <span className="text-[11px] font-mono text-slate-500">Peak: 42 mm/h</span>
              </div>

              <div className="h-48 w-full bg-slate-50 rounded-lg relative overflow-hidden border border-slate-200 p-2">
                <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 50">
                  <defs>
                    <linearGradient id="rainGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#f8fafc" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,50 L0,42 Q20,44 40,32 T60,12 T80,18 T100,6 L100,50 Z"
                    fill="url(#rainGrad)"
                  />
                  <path
                    d="M0,42 Q20,44 40,32 T60,12 T80,18 T100,6"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="2.5"
                  />
                </svg>
                <div className="absolute bottom-2 left-3 right-3 flex justify-between text-[10px] font-mono text-slate-500">
                  <span>06:00</span>
                  <span>08:00</span>
                  <span>10:00</span>
                  <span>12:00</span>
                  <span>Live</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Hardware Node Alpha, Mini Map, Quick Actions, Logs (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Live Hardware Status (ESP32 Terminal & LED Matrix) */}
          <div className="bg-slate-900 rounded-xl border border-slate-800 p-5 shadow-sm text-white font-mono">
            <div className="flex justify-between items-center mb-3 pb-2 border-b border-slate-800">
              <span className="text-xs text-slate-300 font-semibold">HARDWARE_NODE_ALPHA</span>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-[10px] text-emerald-300">ESP32 Connected</span>
              </div>
            </div>

            {/* OLED Mockup Display */}
            <div className="bg-black/80 rounded-lg p-3 mb-4 font-mono text-[11px] text-cyan-400 border border-slate-800 shadow-inner space-y-1">
              <div>&gt; SYSTEM BOOT... OK</div>
              <div>&gt; SENSORS INIT (4/4)... OK</div>
              <div>&gt; LORA MESH SYNC: 915MHz</div>
              <div className="text-red-400 font-bold">&gt; ALERT: WL_HIGH SURGE (2.8m)</div>
              <div className="pt-1 text-xs text-slate-200 border-t border-slate-800 mt-2">
                W: 2.8m | R: 18mm/h | T: 28.4C
              </div>
            </div>

            {/* Tri-Color Indicator LEDs */}
            <div className="flex justify-between items-center px-4 bg-slate-950/60 rounded-lg py-3 border border-slate-800">
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-4 h-4 rounded-full bg-emerald-500 border border-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                <span className="text-[10px] text-slate-400">SYS</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-4 h-4 rounded-full bg-amber-400 border border-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
                <span className="text-[10px] text-slate-400">WARN</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-4 h-4 rounded-full bg-red-600 border border-red-500 shadow-[0_0_12px_rgba(239,68,68,1)] pulse-red" />
                <span className="text-[10px] text-red-400 font-bold">CRIT</span>
              </div>
            </div>
          </div>

          {/* Interactive Region Map Mini Preview */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col">
            <div className="flex justify-between items-center mb-2.5">
              <h4 className="font-mono text-xs font-bold uppercase text-slate-900">
                Guwahati Catchment Region
              </h4>
              <button
                onClick={() => onNavigate('map')}
                className="text-slate-500 hover:text-slate-900 p-1 rounded hover:bg-slate-100 transition-colors"
                title="Expand to Full Flood GIS Map"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            <div
              onClick={() => onNavigate('map')}
              className="h-44 bg-blue-50/70 rounded-lg border border-slate-200 relative overflow-hidden flex items-center justify-center cursor-pointer group"
            >
              {/* Simulated SVG Topographic River Canvas */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 200">
                {/* River contour path */}
                <path
                  d="M0,80 Q100,50 200,110 T400,90 L400,130 Q300,150 200,140 T0,110 Z"
                  fill="#93c5fd"
                  opacity="0.8"
                />
                {/* Flooded zone polygon */}
                <polygon
                  points="160,70 260,60 290,140 180,160"
                  fill="rgba(220, 38, 38, 0.25)"
                  stroke="#dc2626"
                  strokeWidth="1.5"
                  strokeDasharray="4,4"
                />
              </svg>

              {/* Pin Markers */}
              <div className="absolute top-[35%] left-[48%] flex flex-col items-center">
                <div className="w-3 h-3 bg-red-600 rounded-full border-2 border-white pulse-red shadow-md" />
                <span className="text-[9px] font-mono font-bold text-red-600 bg-white px-1 rounded shadow-xs mt-0.5 border border-slate-200">
                  Sec 7 (3.2m)
                </span>
              </div>

              <div className="absolute top-[55%] left-[70%] flex flex-col items-center">
                <div className="w-3 h-3 bg-red-600 rounded-full border-2 border-white pulse-red shadow-md" />
                <span className="text-[9px] font-mono font-bold text-red-600 bg-white px-1 rounded shadow-xs mt-0.5 border border-slate-200">
                  Sec 4 (2.8m)
                </span>
              </div>

              <div className="absolute top-[40%] left-[22%] flex flex-col items-center">
                <div className="w-3 h-3 bg-amber-500 rounded-full border-2 border-white shadow-md" />
                <span className="text-[9px] font-mono text-amber-800 bg-white px-1 rounded shadow-xs mt-0.5 border border-slate-200">
                  Sec 2 (1.7m)
                </span>
              </div>

              <div className="absolute bottom-2 right-2 bg-white/95 backdrop-blur-xs px-2 py-1 rounded-md text-[10px] font-mono text-slate-900 border border-slate-200 shadow-xs group-hover:bg-slate-900 group-hover:text-white transition-colors">
                Click to Open GIS Map →
              </div>
            </div>
          </div>

          {/* Quick Actions 4-Grid */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={onOpenSos}
              className="bg-red-600 hover:bg-red-700 text-white rounded-lg p-3.5 flex flex-col items-center justify-center gap-1.5 shadow-xs transition-transform active:scale-95"
            >
              <AlertOctagon className="w-5 h-5" />
              <span className="font-mono text-xs font-bold">SOS Alert</span>
            </button>

            <button
              onClick={onOpenReportModal}
              className="bg-slate-900 hover:bg-slate-800 text-white rounded-lg p-3.5 flex flex-col items-center justify-center gap-1.5 shadow-xs transition-transform active:scale-95"
            >
              <FilePlus className="w-5 h-5 text-blue-300" />
              <span className="font-mono text-xs text-center font-medium">Report Flood</span>
            </button>

            <button
              onClick={() => onNavigate('evacuation')}
              className="bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg p-3.5 flex flex-col items-center justify-center gap-1.5 border border-slate-200 shadow-xs transition-colors"
            >
              <Navigation className="w-5 h-5 text-blue-600" />
              <span className="font-mono text-xs text-center font-medium">Routes</span>
            </button>

            <button
              onClick={() => onNavigate('emergency')}
              className="bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg p-3.5 flex flex-col items-center justify-center gap-1.5 border border-slate-200 shadow-xs transition-colors"
            >
              <UserPlus className="w-5 h-5 text-blue-600" />
              <span className="font-mono text-xs text-center font-medium">Dispatch</span>
            </button>
          </div>

          {/* Recent System Logs */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <h4 className="font-mono text-xs font-bold uppercase text-slate-900 mb-3 border-b border-slate-100 pb-2 flex items-center justify-between">
              <span>Recent System Logs</span>
              <Activity className="w-3.5 h-3.5 text-slate-500" />
            </h4>
            <ul className="space-y-2.5">
              {logs.slice(0, 3).map((log) => {
                const isCrit = log.type === 'critical';
                const isWarn = log.type === 'warning';
                return (
                  <li
                    key={log.id}
                    className={`flex items-start gap-2.5 p-2 rounded-lg border-l-2 text-xs ${
                      isCrit
                        ? 'border-red-600 bg-red-50 text-red-950'
                        : isWarn
                        ? 'border-amber-500 bg-amber-50 text-amber-900'
                        : 'border-emerald-500 bg-slate-50 text-slate-800'
                    }`}
                  >
                    <span className="font-mono text-[10px] text-slate-500 w-10 shrink-0 font-semibold">
                      {log.time}
                    </span>
                    <span className="font-mono text-[11px] leading-tight flex-1">
                      {log.message}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
