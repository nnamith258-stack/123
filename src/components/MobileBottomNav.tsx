import React from 'react';
import { LayoutDashboard, Map, LineChart, ShieldAlert, Menu } from 'lucide-react';
import { ScreenId } from '../types';

interface MobileBottomNavProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  onOpenSos: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentScreen,
  onNavigate,
  onOpenSos
}) => {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 bg-white border-t border-slate-200 shadow-sm md:hidden flex justify-around items-center h-16 px-2">
      <button
        onClick={() => onNavigate('overview')}
        className={`flex flex-col items-center gap-1 p-1 text-xs transition-colors ${
          currentScreen === 'overview' ? 'text-blue-600 font-semibold' : 'text-slate-500'
        }`}
      >
        <LayoutDashboard className="w-5 h-5" />
        <span className="text-[10px]">Overview</span>
      </button>

      <button
        onClick={() => onNavigate('map')}
        className={`flex flex-col items-center gap-1 p-1 text-xs transition-colors ${
          currentScreen === 'map' ? 'text-blue-600 font-semibold' : 'text-slate-500'
        }`}
      >
        <Map className="w-5 h-5" />
        <span className="text-[10px]">Map</span>
      </button>

      {/* Floating Center SOS Button */}
      <div className="relative -top-4">
        <button
          onClick={onOpenSos}
          className="bg-red-600 hover:bg-red-700 text-white rounded-full p-3.5 shadow-lg flex items-center justify-center pulse-red active:scale-90 transition-transform"
        >
          <ShieldAlert className="w-6 h-6" />
        </button>
      </div>

      <button
        onClick={() => onNavigate('analytics')}
        className={`flex flex-col items-center gap-1 p-1 text-xs transition-colors ${
          currentScreen === 'analytics' ? 'text-blue-600 font-semibold' : 'text-slate-500'
        }`}
      >
        <LineChart className="w-5 h-5" />
        <span className="text-[10px]">Data</span>
      </button>

      <button
        onClick={() => onNavigate('emergency')}
        className={`flex flex-col items-center gap-1 p-1 text-xs transition-colors ${
          currentScreen === 'emergency' ? 'text-blue-600 font-semibold' : 'text-slate-500'
        }`}
      >
        <Menu className="w-5 h-5" />
        <span className="text-[10px]">Command</span>
      </button>
    </nav>
  );
};
