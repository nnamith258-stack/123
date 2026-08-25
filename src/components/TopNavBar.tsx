import React, { useState } from 'react';
import {
  ShieldAlert,
  MapPin,
  Wifi,
  RefreshCw,
  Search,
  Bell,
  Settings,
  User,
  Globe,
  Radio
} from 'lucide-react';
import { ScreenId } from '../types';

interface TopNavBarProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  onOpenSos: () => void;
  onOpenReportModal: () => void;
  isSyncing: boolean;
  onManualSync: () => void;
  unreadCount?: number;
  onToggleNotifications: () => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  currentScreen,
  onNavigate,
  onOpenSos,
  onOpenReportModal,
  isSyncing,
  onManualSync,
  unreadCount = 3,
  onToggleNotifications
}) => {
  const [selectedLang, setSelectedLang] = useState('English');
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const languages = ['English', 'অসমীয়া (Assamese)', 'हिन्दी (Hindi)', 'বাংলা (Bengali)', 'Español'];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white border-b border-slate-200 shadow-xs flex items-center justify-between h-16 px-4 md:px-8">
      {/* Brand & Logo */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => onNavigate('overview')}
          className="flex items-center gap-2.5 text-left focus:outline-none group"
        >
          <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center shadow-xs text-white group-hover:bg-blue-700 transition-all">
            <Radio className="w-4 h-4 text-white" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-lg tracking-tight text-slate-900">
                FloodGuard
              </span>
              <span className="bg-blue-50 text-blue-700 text-[10px] font-mono px-1.5 py-0.5 rounded font-semibold border border-blue-200">
                IoT
              </span>
            </div>
            <span className="text-[11px] text-slate-500 hidden sm:inline -mt-0.5">
              Disaster Monitoring & Dispatch
            </span>
          </div>
        </button>
      </div>

      {/* Global Search Telemetry Bar */}
      <div className="hidden lg:flex items-center flex-1 max-w-md mx-6">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search telemetry, sensors, sectors, shelters..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-1.5 bg-slate-100 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all font-sans"
          />
        </div>
      </div>

      {/* Trailing Metrics & Action Buttons */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Location pill */}
        <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-mono text-slate-600">
          <MapPin className="w-3.5 h-3.5 text-red-600" />
          <span>Guwahati, Assam</span>
        </div>

        {/* Online Status pill */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-mono text-emerald-700 font-semibold">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <Wifi className="w-3.5 h-3.5 text-emerald-600" />
          <span>Online</span>
        </div>

        {/* Sync telemetry action */}
        <button
          onClick={onManualSync}
          title="Refresh Telemetry Packet"
          className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all"
        >
          <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin text-blue-600' : ''}`} />
        </button>

        {/* SOS EMERGENCY Button */}
        <button
          id="btn-sos-trigger"
          onClick={onOpenSos}
          className="bg-red-600 hover:bg-red-700 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-mono font-bold tracking-wider flex items-center gap-2 shadow-xs pulse-red transition-all active:scale-95"
        >
          <ShieldAlert className="w-4 h-4" />
          <span>SOS EMERGENCY</span>
        </button>

        {/* Language selector */}
        <div className="relative hidden md:block">
          <button
            onClick={() => setShowLangMenu(!showLangMenu)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <span>{selectedLang}</span>
          </button>

          {showLangMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-lg py-1 z-50 animate-in fade-in zoom-in-95">
              {languages.map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    setSelectedLang(lang.split(' ')[0]);
                    setShowLangMenu(false);
                  }}
                  className="w-full text-left px-4 py-2 text-xs text-slate-900 hover:bg-slate-50 flex items-center justify-between"
                >
                  <span>{lang}</span>
                  {selectedLang === lang.split(' ')[0] && (
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications */}
        <button
          onClick={onToggleNotifications}
          className="relative p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors"
          title="System Notifications"
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-mono font-bold flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>

        {/* Settings shortcut */}
        <button
          onClick={() => onNavigate('settings')}
          className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors"
          title="System Settings"
        >
          <Settings className="w-5 h-5" />
        </button>

        {/* Coordinator Profile Avatar */}
        <div className="flex items-center pl-2 border-l border-slate-200">
          <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs shadow-xs ring-2 ring-slate-100">
            <User className="w-4 h-4" />
          </div>
        </div>
      </div>
    </header>
  );
};
