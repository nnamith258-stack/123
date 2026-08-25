import React, { useState } from 'react';
import {
  Map as MapIcon,
  Layers,
  Home,
  HeartPulse,
  AlertOctagon,
  Navigation,
  ZoomIn,
  ZoomOut,
  Compass,
  ArrowRight,
  ShieldAlert,
  Send,
  Eye,
  CheckCircle2,
  Users
} from 'lucide-react';
import { MAP_SECTORS, SHELTER_POINTS } from '../data/mockData';
import { MapSector, ShelterPoint, ScreenId } from '../types';

interface FloodMapScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onOpenSos: () => void;
}

export const FloodMapScreen: React.FC<FloodMapScreenProps> = ({ onNavigate, onOpenSos }) => {
  const [selectedSector, setSelectedSector] = useState<MapSector>(MAP_SECTORS[0]);
  const [selectedShelter, setSelectedShelter] = useState<ShelterPoint | null>(null);
  const [showRiskZones, setShowRiskZones] = useState(true);
  const [showShelters, setShowShelters] = useState(true);
  const [showHospitals, setShowHospitals] = useState(true);
  const [showBlockedRoads, setShowBlockedRoads] = useState(true);
  const [mapMode, setMapMode] = useState<'topographic' | 'satellite' | 'heatmap'>('topographic');
  const [zoomLevel, setZoomLevel] = useState(1);
  const [routeActive, setRouteActive] = useState(false);

  const handleSelectSector = (sec: MapSector) => {
    setSelectedSector(sec);
    setSelectedShelter(null);
  };

  const handleSelectShelter = (point: ShelterPoint) => {
    setSelectedShelter(point);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 font-sans">
      {/* Top Header & Layer Filter Bar */}
      <div className="bg-white rounded-2xl border border-[#c6c6cd]/50 p-5 shadow-sm flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#131b2e] text-white">
              <MapIcon className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#0b1c30] tracking-tight">
                Interactive GIS Flood Map & Evacuation Matrix
              </h1>
              <p className="text-xs text-[#5c5e68] font-mono mt-0.5">
                Real-time catchment inundation overlays, safe elevation contours & route obstacles
              </p>
            </div>
          </div>
        </div>

        {/* Layer Toggles */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowRiskZones(!showRiskZones)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono flex items-center gap-1.5 border transition-all ${
              showRiskZones
                ? 'bg-red-50 text-[#ba1a1a] border-[#ba1a1a]/40 font-bold'
                : 'bg-white text-[#76777d] border-[#c6c6cd]'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Risk Zones</span>
          </button>

          <button
            onClick={() => setShowShelters(!showShelters)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono flex items-center gap-1.5 border transition-all ${
              showShelters
                ? 'bg-blue-50 text-blue-800 border-blue-300 font-bold'
                : 'bg-white text-[#76777d] border-[#c6c6cd]'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            <span>Shelters</span>
          </button>

          <button
            onClick={() => setShowHospitals(!showHospitals)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono flex items-center gap-1.5 border transition-all ${
              showHospitals
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300 font-bold'
                : 'bg-white text-[#76777d] border-[#c6c6cd]'
            }`}
          >
            <HeartPulse className="w-3.5 h-3.5" />
            <span>Hospitals</span>
          </button>

          <button
            onClick={() => setShowBlockedRoads(!showBlockedRoads)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono flex items-center gap-1.5 border transition-all ${
              showBlockedRoads
                ? 'bg-amber-50 text-amber-900 border-amber-300 font-bold'
                : 'bg-white text-[#76777d] border-[#c6c6cd]'
            }`}
          >
            <AlertOctagon className="w-3.5 h-3.5" />
            <span>Blocked Roads</span>
          </button>

          {/* Map style toggle */}
          <div className="flex items-center gap-1 bg-[#eff4ff] border border-[#c6c6cd] rounded-xl p-1 text-xs font-mono ml-1">
            {(['topographic', 'satellite', 'heatmap'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setMapMode(mode)}
                className={`px-2.5 py-1 rounded-lg capitalize transition-colors ${
                  mapMode === mode
                    ? 'bg-[#131b2e] text-white font-bold'
                    : 'text-[#5c5e68] hover:bg-white'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Map + Inspector Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive GIS Stage (8 Cols) */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-[#c6c6cd]/50 shadow-sm overflow-hidden flex flex-col relative h-[560px]">
          {/* Map Stage Container */}
          <div
            className={`flex-1 relative overflow-hidden select-none cursor-crosshair ${
              mapMode === 'satellite'
                ? 'bg-[#0f1d2f]'
                : mapMode === 'heatmap'
                ? 'bg-[#1a0f2e]'
                : 'bg-[#d8e6f8]'
            }`}
          >
            {/* SVG Base Layers */}
            <svg
              className="w-full h-full absolute inset-0 transition-transform duration-300"
              style={{ transform: `scale(${zoomLevel})` }}
              viewBox="0 0 800 500"
            >
              <defs>
                {/* Heatmap gradient */}
                <radialGradient id="heatFlood1" cx="60%" cy="40%" r="40%">
                  <stop offset="0%" stopColor="rgba(239, 68, 68, 0.7)" />
                  <stop offset="40%" stopColor="rgba(245, 158, 11, 0.5)" />
                  <stop offset="80%" stopColor="rgba(59, 130, 246, 0.2)" />
                  <stop offset="100%" stopColor="transparent" />
                </radialGradient>
                <radialGradient id="heatFlood2" cx="35%" cy="30%" r="35%">
                  <stop offset="0%" stopColor="rgba(239, 68, 68, 0.6)" />
                  <stop offset="50%" stopColor="rgba(245, 158, 11, 0.3)" />
                  <stop offset="100%" stopColor="transparent" />
                </radialGradient>
              </defs>

              {/* Grid Reference Coordinate Lines */}
              <g stroke="rgba(100, 116, 139, 0.15)" strokeWidth="1" strokeDasharray="4 4">
                <line x1="100" y1="0" x2="100" y2="500" />
                <line x1="200" y1="0" x2="200" y2="500" />
                <line x1="300" y1="0" x2="300" y2="500" />
                <line x1="400" y1="0" x2="400" y2="500" />
                <line x1="500" y1="0" x2="500" y2="500" />
                <line x1="600" y1="0" x2="600" y2="500" />
                <line x1="700" y1="0" x2="700" y2="500" />
                <line x1="0" y1="100" x2="800" y2="100" />
                <line x1="0" y1="200" x2="800" y2="200" />
                <line x1="0" y1="300" x2="800" y2="300" />
                <line x1="0" y1="400" x2="800" y2="400" />
              </g>

              {/* Topographic Elevation Contours */}
              <path
                d="M50,450 Q200,380 400,420 T750,390"
                fill="none"
                stroke={mapMode === 'satellite' ? '#263a56' : '#b0c4de'}
                strokeWidth="1.5"
              />
              <path
                d="M30,300 Q250,220 500,280 T780,240"
                fill="none"
                stroke={mapMode === 'satellite' ? '#263a56' : '#b0c4de'}
                strokeWidth="1.5"
              />

              {/* Primary Brahmaputra River Basin Path */}
              <path
                d="M-20,160 Q180,90 380,200 T820,150 L820,270 Q560,340 360,260 T-20,240 Z"
                fill={mapMode === 'satellite' ? '#0d2238' : '#7cb9f8'}
                stroke="#3b82f6"
                strokeWidth="2"
              />

              {/* Heatmap overlay when enabled */}
              {mapMode === 'heatmap' && (
                <>
                  <rect x="0" y="0" width="800" height="500" fill="url(#heatFlood1)" />
                  <rect x="0" y="0" width="800" height="500" fill="url(#heatFlood2)" />
                </>
              )}

              {/* Evacuation Route Line if Active */}
              {routeActive && (
                <path
                  d="M520,230 Q440,210 380,260 T280,210"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="4"
                  strokeDasharray="6 6"
                  className="animate-pulse"
                />
              )}

              {/* Risk Zone Polygons */}
              {showRiskZones && (
                <>
                  {/* Sector 7G Polygon */}
                  <polygon
                    points="440,160 620,130 680,290 500,340"
                    fill="rgba(239, 68, 68, 0.28)"
                    stroke="#ba1a1a"
                    strokeWidth={selectedSector.id === 'sector-7g' ? '3' : '1.5'}
                    strokeDasharray="4 4"
                    className="cursor-pointer hover:fill-red-500/40 transition-colors"
                    onClick={() => handleSelectSector(MAP_SECTORS[0])}
                  />

                  {/* Sector 4 Polygon */}
                  <polygon
                    points="240,90 380,70 420,190 280,210"
                    fill="rgba(239, 68, 68, 0.28)"
                    stroke="#ba1a1a"
                    strokeWidth={selectedSector.id === 'sector-4' ? '3' : '1.5'}
                    strokeDasharray="4 4"
                    className="cursor-pointer hover:fill-red-500/40 transition-colors"
                    onClick={() => handleSelectSector(MAP_SECTORS[1])}
                  />

                  {/* Sector 2 Polygon */}
                  <polygon
                    points="540,320 700,290 750,430 590,460"
                    fill="rgba(245, 158, 11, 0.25)"
                    stroke="#d97706"
                    strokeWidth={selectedSector.id === 'sector-2' ? '3' : '1.5'}
                    className="cursor-pointer hover:fill-amber-500/40 transition-colors"
                    onClick={() => handleSelectSector(MAP_SECTORS[2])}
                  />

                  {/* Sector 9 Highland Safe Polygon */}
                  <polygon
                    points="100,310 230,280 260,400 130,430"
                    fill="rgba(16, 185, 129, 0.18)"
                    stroke="#10b981"
                    strokeWidth={selectedSector.id === 'sector-9' ? '3' : '1.5'}
                    className="cursor-pointer hover:fill-emerald-500/30 transition-colors"
                    onClick={() => handleSelectSector(MAP_SECTORS[3])}
                  />
                </>
              )}
            </svg>

            {/* DOM Markers for Sectors */}
            {showRiskZones &&
              MAP_SECTORS.map((sec) => {
                const isSelected = selectedSector.id === sec.id;
                const isHigh = sec.riskLevel === 'High Risk';
                const isWarn = sec.riskLevel === 'Warning';

                // Positioning coordinates
                const coords: Record<string, { top: string; left: string }> = {
                  'sector-7g': { top: '44%', left: '68%' },
                  'sector-4': { top: '24%', left: '42%' },
                  'sector-2': { top: '74%', left: '78%' },
                  'sector-9': { top: '72%', left: '22%' }
                };
                const pos = coords[sec.id] || { top: '50%', left: '50%' };

                return (
                  <div
                    key={sec.id}
                    onClick={() => handleSelectSector(sec)}
                    style={{ top: pos.top, left: pos.left }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group"
                  >
                    <div
                      className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold shadow-lg border flex items-center gap-1.5 transition-transform ${
                        isSelected ? 'scale-110 ring-2 ring-white' : 'hover:scale-105'
                      } ${
                        isHigh
                          ? 'bg-[#ba1a1a] text-white border-red-400 pulse-red'
                          : isWarn
                          ? 'bg-amber-500 text-white border-amber-300'
                          : 'bg-emerald-600 text-white border-emerald-300'
                      }`}
                    >
                      <span>{sec.name}</span>
                      <span className="text-[9px] opacity-90">({sec.waterLevel})</span>
                    </div>
                  </div>
                );
              })}

            {/* Shelter, Hospital & Blocked Road Pins */}
            {SHELTER_POINTS.map((pt) => {
              if (pt.type === 'Shelter' && !showShelters) return null;
              if (pt.type === 'Hospital' && !showHospitals) return null;
              if (pt.type === 'Blocked Road' && !showBlockedRoads) return null;

              const isShelter = pt.type === 'Shelter';
              const isHospital = pt.type === 'Hospital';
              const isRoad = pt.type === 'Blocked Road';

              return (
                <div
                  key={pt.id}
                  onClick={() => handleSelectShelter(pt)}
                  style={{ top: `${pt.y}%`, left: `${pt.x}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-30 group"
                  title={`${pt.name} - ${pt.status}`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shadow-lg border-2 border-white transition-transform group-hover:scale-125 ${
                      isShelter
                        ? 'bg-blue-600 text-white'
                        : isHospital
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#ba1a1a] text-white animate-bounce'
                    }`}
                  >
                    {isShelter && <Home className="w-3.5 h-3.5" />}
                    {isHospital && <HeartPulse className="w-3.5 h-3.5" />}
                    {isRoad && <AlertOctagon className="w-3.5 h-3.5" />}
                  </div>

                  <div className="hidden group-hover:block absolute bottom-full mb-1.5 left-1/2 -translate-x-1/2 bg-[#0b1c30] text-white text-[10px] font-mono px-2 py-1 rounded whitespace-nowrap z-50 shadow-xl">
                    {pt.name} ({pt.status})
                  </div>
                </div>
              );
            })}

            {/* Live Map Controls (Zoom, Reset, Compass) */}
            <div className="absolute top-4 right-4 flex flex-col gap-2 z-40">
              <div className="bg-white/90 backdrop-blur-xs rounded-xl shadow-md border border-[#c6c6cd] p-1 flex flex-col">
                <button
                  onClick={() => setZoomLevel((prev) => Math.min(prev + 0.2, 2.0))}
                  className="p-2 text-[#0b1c30] hover:bg-[#eff4ff] rounded-lg"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setZoomLevel((prev) => Math.max(prev - 0.2, 0.8))}
                  className="p-2 text-[#0b1c30] hover:bg-[#eff4ff] rounded-lg"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-white/90 backdrop-blur-xs rounded-xl shadow-md border border-[#c6c6cd] p-2 flex items-center justify-center">
                <Compass className="w-5 h-5 text-[#ba1a1a]" />
              </div>
            </div>

            {/* Bottom Status Overlay */}
            <div className="absolute bottom-3 left-3 bg-[#0b1c30]/85 backdrop-blur-xs text-white px-3 py-1.5 rounded-xl text-xs font-mono flex items-center gap-3 z-40 border border-white/10">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>GIS Grid: 26.1445° N, 91.7362° E</span>
              </div>
              <span className="text-white/40">|</span>
              <span>Elevation Range: 11m – 54m</span>
            </div>
          </div>
        </div>

        {/* Target Inspector Panel (4 Cols - matches Image 5) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border-2 border-[#131b2e] p-6 shadow-sm flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-[#eff4ff] mb-4">
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#5c5e68] tracking-wider block font-semibold">
                    Target Inspector
                  </span>
                  <h3 className="text-lg font-bold text-[#0b1c30] font-mono">
                    {selectedSector.name}
                  </h3>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${
                    selectedSector.riskLevel === 'High Risk'
                      ? 'bg-[#ffdad6] text-[#93000a] pulse-red'
                      : selectedSector.riskLevel === 'Warning'
                      ? 'bg-amber-100 text-amber-900'
                      : 'bg-emerald-100 text-emerald-900'
                  }`}
                >
                  {selectedSector.riskLevel.toUpperCase()}
                </span>
              </div>

              {/* Telemetry Metrics */}
              <div className="space-y-3 font-mono">
                <div className="p-3 bg-[#eff4ff] rounded-xl border border-[#c6c6cd]/50">
                  <div className="text-[11px] text-[#5c5e68]">GEO COORDINATES & ELEVATION</div>
                  <div className="text-sm font-bold text-[#0b1c30] mt-0.5">
                    {selectedSector.coordinates.lat}° N, {Math.abs(selectedSector.coordinates.lng)}° W
                  </div>
                  <div className="text-xs text-[#5c5e68] mt-0.5">
                    Ground Elevation: <strong className="text-[#0b1c30]">{selectedSector.coordinates.elevation}m MSL</strong> (High Inundation Risk)
                  </div>
                </div>

                <div className="p-3 bg-red-50/70 rounded-xl border border-red-200">
                  <div className="text-[11px] text-red-700 font-semibold">SURGE WATER LEVEL</div>
                  <div className="text-2xl font-extrabold text-[#ba1a1a]">
                    {selectedSector.waterLevel}
                  </div>
                  <div className="text-xs text-red-600 font-medium mt-0.5">
                    Status: {selectedSector.waterStatus}
                  </div>
                </div>

                {/* Nearest Evacuation Shelter info */}
                <div className="p-3 bg-[#f8f9ff] rounded-xl border border-[#c6c6cd]/60">
                  <div className="flex items-center gap-1.5 text-xs text-[#131b2e] font-bold mb-1">
                    <Home className="w-3.5 h-3.5 text-blue-600" />
                    <span>Nearest Safe Shelter</span>
                  </div>
                  <div className="text-sm font-bold text-[#0b1c30]">
                    {selectedSector.nearestShelter.name}
                  </div>
                  <div className="flex justify-between items-center text-xs text-[#5c5e68] mt-1">
                    <span>{selectedSector.nearestShelter.distance}</span>
                    <span className="font-mono text-blue-700">
                      {selectedSector.nearestShelter.occupancy} / {selectedSector.nearestShelter.capacity} Beds
                    </span>
                  </div>
                  {/* Occupancy bar */}
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2 overflow-hidden">
                    <div
                      className="bg-blue-600 h-full rounded-full"
                      style={{
                        width: `${(selectedSector.nearestShelter.occupancy / selectedSector.nearestShelter.capacity) * 100}%`
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Inspector Action Buttons */}
            <div className="space-y-2.5 pt-6 mt-4 border-t border-[#eff4ff]">
              <button
                onClick={() => setRouteActive(!routeActive)}
                className="w-full py-3 bg-[#131b2e] hover:bg-[#213145] text-white rounded-xl font-mono text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <Navigation className="w-4 h-4 text-emerald-400" />
                <span>{routeActive ? 'Clear Evacuation Route' : 'Plot Emergency Evacuation Route'}</span>
              </button>

              <button
                onClick={() => onNavigate('emergency')}
                className="w-full py-3 bg-[#ba1a1a] hover:bg-[#93000a] text-white rounded-xl font-mono text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Dispatch Water Rescue Alpha</span>
              </button>
            </div>
          </div>

          {/* Selected Shelter Details if clicked */}
          {selectedShelter && (
            <div className="bg-white rounded-2xl border border-blue-300 p-4 shadow-sm animate-in fade-in">
              <div className="flex items-center gap-2 text-blue-900 font-bold text-sm mb-1">
                <Home className="w-4 h-4 text-blue-600" />
                <span>{selectedShelter.name}</span>
              </div>
              <p className="text-xs text-[#5c5e68] mb-2">{selectedShelter.address}</p>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <span className="text-[#5c5e68] block">Status</span>
                  <span className="font-bold text-blue-900">{selectedShelter.status}</span>
                </div>
                <div className="p-2 bg-blue-50 rounded-lg">
                  <span className="text-[#5c5e68] block">Supplies</span>
                  <span className="font-bold text-blue-900">{selectedShelter.suppliesStatus}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
