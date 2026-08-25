import React, { useState } from 'react';
import {
  CloudRain,
  Wind,
  Compass,
  Gauge,
  Sun,
  Eye,
  Radio,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Zap
} from 'lucide-react';
import { FORECAST_DAYS } from '../data/mockData';

export const WeatherRadarScreen: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [timeHour, setTimeHour] = useState(14);
  const [radarLayer, setRadarLayer] = useState<'precipitation' | 'wind' | 'clouds'>('precipitation');

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 font-sans">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-[#c6c6cd]/50 p-5 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-[#131b2e] text-white">
            <CloudRain className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#0b1c30] tracking-tight">
              Doppler Radar & Meteorological Telemetry
            </h1>
            <p className="text-xs text-[#5c5e68] font-mono mt-0.5">
              NOAA / IMD Satellite stream cross-referenced with ground-level IoT rain gauges
            </p>
          </div>
        </div>

        {/* Radar Layer Toggles */}
        <div className="flex items-center gap-1.5 bg-[#eff4ff] border border-[#c6c6cd] rounded-xl p-1 text-xs font-mono">
          {(['precipitation', 'wind', 'clouds'] as const).map((layer) => (
            <button
              key={layer}
              onClick={() => setRadarLayer(layer)}
              className={`px-3 py-1.5 rounded-lg capitalize transition-colors ${
                radarLayer === layer
                  ? 'bg-[#131b2e] text-white font-bold'
                  : 'text-[#5c5e68] hover:bg-white'
              }`}
            >
              {layer}
            </button>
          ))}
        </div>
      </div>

      {/* Main Radar Display & Live Environmental Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Radar Stage (8 Cols) */}
        <div className="lg:col-span-8 bg-[#0d1b2a] rounded-2xl border border-[#213145] p-5 shadow-sm text-white flex flex-col justify-between relative h-[520px] overflow-hidden">
          {/* Top radar status */}
          <div className="flex justify-between items-center z-10">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-300">
                Doppler Sweep: Guwahati Basin 120km Range
              </span>
            </div>
            <span className="text-xs font-mono text-[#bec6e0] bg-[#1b2a47] px-2.5 py-1 rounded-md border border-cyan-500/20">
              Echo Peak: 54 dBZ (Extreme Inundation)
            </span>
          </div>

          {/* Radar Screen with concentric circles & sweep */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* Concentric radar range rings */}
            <div className="w-[420px] h-[420px] rounded-full border border-cyan-500/20 flex items-center justify-center">
              <div className="w-[300px] h-[300px] rounded-full border border-cyan-500/30 flex items-center justify-center">
                <div className="w-[180px] h-[180px] rounded-full border border-cyan-500/40 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></div>
                </div>
              </div>
            </div>

            {/* Crosshairs */}
            <div className="absolute inset-x-0 h-[1px] bg-cyan-500/15"></div>
            <div className="absolute inset-y-0 w-[1px] bg-cyan-500/15"></div>

            {/* Rotating Radar Sweep Line */}
            <div className="absolute w-[440px] h-[440px] radar-sweep rounded-full overflow-hidden">
              <div
                className="w-1/2 h-1/2 origin-bottom-right"
                style={{
                  background:
                    'conic-gradient(from 0deg, rgba(6, 182, 212, 0.45) 0deg, rgba(6, 182, 212, 0.1) 45deg, transparent 90deg)'
                }}
              />
            </div>

            {/* Precipitation Clouds Simulation */}
            <div className="absolute top-[28%] left-[45%] w-48 h-36 bg-red-600/35 rounded-full filter blur-xl animate-pulse"></div>
            <div className="absolute top-[35%] left-[32%] w-60 h-44 bg-amber-500/30 rounded-full filter blur-2xl"></div>
            <div className="absolute top-[48%] left-[55%] w-40 h-30 bg-blue-500/30 rounded-full filter blur-xl"></div>
          </div>

          {/* Radar timeline slider controls */}
          <div className="z-10 bg-[#131b2e]/90 backdrop-blur-md p-4 rounded-xl border border-[#3f465c]/40 space-y-3">
            <div className="flex justify-between items-center text-xs font-mono">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-1.5 bg-cyan-500 text-[#131b2e] rounded-lg font-bold hover:bg-cyan-400 transition-colors"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => setTimeHour(0)}
                  className="p-1.5 bg-[#213145] text-white rounded-lg hover:bg-[#2c3d5a]"
                  title="Rewind to 00:00"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <span className="font-semibold text-white">
                  Simulation: {String(timeHour).padStart(2, '0')}:00 UTC
                </span>
              </div>
              <span className="text-cyan-300 font-mono">Monsoon Precipitation Forecast</span>
            </div>

            <input
              type="range"
              min="0"
              max="24"
              value={timeHour}
              onChange={(e) => setTimeHour(Number(e.target.value))}
              className="w-full accent-cyan-400"
            />
          </div>
        </div>

        {/* Real-time Atmospheric Telemetry & Satellite Diff (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Key Atmospheric Gauges */}
          <div className="bg-white rounded-2xl border border-[#c6c6cd]/50 p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-bold font-mono uppercase text-[#0b1c30] pb-2 border-b border-[#eff4ff] flex items-center justify-between">
              <span>Atmospheric Sensors</span>
              <Gauge className="w-4 h-4 text-[#131b2e]" />
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-[#eff4ff] rounded-xl border border-[#c6c6cd]/40">
                <span className="text-[10px] font-mono text-[#5c5e68] uppercase block">
                  Barometric Pressure
                </span>
                <span className="text-lg font-bold font-mono text-[#0b1c30]">994 hPa</span>
                <span className="text-[10px] text-red-600 font-medium block">
                  Depression (Cyclone Risk)
                </span>
              </div>

              <div className="p-3 bg-[#eff4ff] rounded-xl border border-[#c6c6cd]/40">
                <span className="text-[10px] font-mono text-[#5c5e68] uppercase block">
                  Wind Vector
                </span>
                <span className="text-lg font-bold font-mono text-[#0b1c30]">42 km/h</span>
                <span className="text-[10px] text-blue-600 font-medium block">
                  NE Gusts (Heading 45°)
                </span>
              </div>

              <div className="p-3 bg-[#eff4ff] rounded-xl border border-[#c6c6cd]/40">
                <span className="text-[10px] font-mono text-[#5c5e68] uppercase block">
                  Dew Point
                </span>
                <span className="text-lg font-bold font-mono text-[#0b1c30]">26.2°C</span>
                <span className="text-[10px] text-[#5c5e68] font-medium block">
                  High Condensation
                </span>
              </div>

              <div className="p-3 bg-[#eff4ff] rounded-xl border border-[#c6c6cd]/40">
                <span className="text-[10px] font-mono text-[#5c5e68] uppercase block">
                  Precipitable Water
                </span>
                <span className="text-lg font-bold font-mono text-[#ba1a1a]">68 mm</span>
                <span className="text-[10px] text-red-600 font-bold block">
                  Flash Flood Stage
                </span>
              </div>
            </div>
          </div>

          {/* IoT Ground Sensors vs Satellite Telemetry Validation */}
          <div className="bg-white rounded-2xl border border-[#c6c6cd]/50 p-5 shadow-sm font-mono">
            <h3 className="text-sm font-bold uppercase text-[#0b1c30] pb-2 border-b border-[#eff4ff] flex items-center justify-between">
              <span>Ground vs Satellite Diff</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </h3>

            <div className="space-y-3 mt-3 text-xs">
              <div className="flex justify-between items-center p-2.5 bg-[#f8f9ff] rounded-xl border border-[#c6c6cd]/40">
                <div>
                  <div className="font-bold text-[#0b1c30]">Rain Gauge (ESP32 ADC)</div>
                  <div className="text-[11px] text-[#5c5e68]">Ground Node: 18.2 mm/h</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-blue-700">NOAA Sat: 17.8 mm/h</div>
                  <div className="text-[10px] text-emerald-600 font-semibold">Δ +2.2% (Accurate)</div>
                </div>
              </div>

              <div className="flex justify-between items-center p-2.5 bg-[#f8f9ff] rounded-xl border border-[#c6c6cd]/40">
                <div>
                  <div className="font-bold text-[#0b1c30]">Ambient Temp (DHT11)</div>
                  <div className="text-[11px] text-[#5c5e68]">Ground Node: 28.4°C</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-blue-700">IMD Infra: 28.1°C</div>
                  <div className="text-[10px] text-emerald-600 font-semibold">Δ +0.3°C (Verified)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 7-Day Monsoon Predictive Forecast Strip */}
      <div className="bg-white rounded-2xl border border-[#c6c6cd]/50 p-6 shadow-sm">
        <h3 className="text-base font-bold font-mono uppercase text-[#0b1c30] mb-4 flex items-center gap-2">
          <CloudRain className="w-5 h-5 text-blue-600" />
          <span>7-Day Predictive Catchment Inflow & Weather Forecast</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {FORECAST_DAYS.map((day) => {
            const isCrit = day.riskLevel === 'Critical';
            const isHigh = day.riskLevel === 'High';

            return (
              <div
                key={day.day}
                className={`p-4 rounded-xl border flex flex-col justify-between transition-all ${
                  isCrit
                    ? 'bg-red-50/70 border-red-300 ring-2 ring-red-500/20'
                    : isHigh
                    ? 'bg-amber-50/70 border-amber-200'
                    : 'bg-[#f8f9ff] border-[#c6c6cd]/40 hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-xs font-bold text-[#0b1c30]">{day.day}</span>
                    <span className="text-[10px] font-mono text-[#5c5e68]">{day.date}</span>
                  </div>
                  <div className="my-2">
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                        isCrit
                          ? 'bg-[#ba1a1a] text-white'
                          : isHigh
                          ? 'bg-amber-500 text-white'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {day.riskLevel}
                    </span>
                  </div>
                  <p className="text-xs text-[#5c5e68] leading-tight line-clamp-2 my-2">
                    {day.condition}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#c6c6cd]/30 font-mono text-xs">
                  <div className="flex justify-between text-[#0b1c30] font-bold">
                    <span>{day.tempHigh}°C</span>
                    <span className="text-[#5c5e68] font-normal">{day.tempLow}°C</span>
                  </div>
                  <div className="flex justify-between text-[11px] text-blue-600 mt-1">
                    <span>{day.rainProbability}% Rain</span>
                    <span>{day.precipitationMm}mm</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
