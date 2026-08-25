import React from 'react';
import {
  LayoutDashboard,
  Cpu,
  Map as MapIcon,
  CloudRain,
  LineChart,
  ShieldAlert,
  Megaphone,
  Users,
  LogOut as ExitIcon,
  HeartPulse,
  FileText,
  Settings as SettingsIcon,
  BellRing,
  Activity
} from 'lucide-react';
import { ScreenId } from '../types';

interface SideNavBarProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  onTriggerAlarm: () => void;
}

export const SideNavBar: React.FC<SideNavBarProps> = ({
  currentScreen,
  onNavigate,
  onTriggerAlarm
}) => {
  const navItems: { id: ScreenId; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'sensors', label: 'Live Sensors', icon: Cpu },
    { id: 'map', label: 'Flood Map', icon: MapIcon },
    { id: 'weather', label: 'Weather', icon: CloudRain },
    { id: 'analytics', label: 'Analytics', icon: LineChart },
    { id: 'emergency', label: 'Emergency', icon: ShieldAlert },
    { id: 'citizen', label: 'Citizen Reports', icon: Megaphone },
    { id: 'volunteers', label: 'Volunteers', icon: Users },
    { id: 'evacuation', label: 'Evacuation', icon: ExitIcon },
    { id: 'triage', label: 'Triage', icon: HeartPulse },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-64 z-40 bg-slate-900 text-slate-100 shadow-lg flex flex-col py-5 overflow-y-auto hidden md:flex border-r border-slate-800">
      {/* Header section */}
      <div className="px-5 mb-5">
        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60">
          <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold shadow-xs">
            <Activity className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white tracking-wide">
              Command Center
            </h2>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-[11px] font-mono text-slate-400">V.2.4 Operational</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav Links */}
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg font-sans text-xs transition-all text-left group ${
                isActive
                  ? 'bg-blue-600 text-white font-semibold shadow-xs'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
              }`}
            >
              <Icon
                className={`w-4 h-4 transition-transform group-hover:scale-105 ${
                  isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                }`}
              />
              <span className="flex-1 tracking-tight">{item.label}</span>
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Trigger Alarm CTA Button */}
      <div className="px-4 mt-4 pt-3 border-t border-slate-800">
        <button
          onClick={onTriggerAlarm}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-2.5 rounded-lg font-mono text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-all active:scale-95"
        >
          <BellRing className="w-4 h-4" />
          <span>Trigger Alarm</span>
        </button>
      </div>
    </aside>
  );
};
