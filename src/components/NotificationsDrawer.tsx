import React from 'react';
import { X, Bell, AlertTriangle, Info, CheckCircle2, ShieldAlert } from 'lucide-react';
import { SystemLog } from '../types';

interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  logs: SystemLog[];
  onClearLogs: () => void;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({
  isOpen,
  onClose,
  logs,
  onClearLogs
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[90] flex justify-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-xs" onClick={onClose} />

      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10 border-l border-slate-200 animate-in slide-in-from-right duration-200">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-400" />
            <h3 className="font-bold text-sm font-mono">System Alerts & Notifications</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {logs.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500 font-mono">
              No active alerts. All systems operating within baseline parameters.
            </div>
          ) : (
            logs.map((log) => {
              const isCrit = log.type === 'critical';
              const isWarn = log.type === 'warning';

              return (
                <div
                  key={log.id}
                  className={`p-3.5 rounded-lg border transition-all ${
                    isCrit
                      ? 'bg-red-50/70 border-red-200 text-red-900'
                      : isWarn
                      ? 'bg-amber-50 border-amber-200 text-amber-900'
                      : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5 font-mono text-[11px]">
                    <span className="flex items-center gap-1.5 font-semibold">
                      {isCrit && <AlertTriangle className="w-3.5 h-3.5 text-red-600" />}
                      {isWarn && <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />}
                      {!isCrit && !isWarn && <Info className="w-3.5 h-3.5 text-blue-600" />}
                      <span>{log.source}</span>
                    </span>
                    <span className="text-slate-500">{log.time}</span>
                  </div>
                  <p className="text-xs leading-relaxed font-sans">{log.message}</p>
                </div>
              );
            })
          )}
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50 flex gap-2">
          <button
            onClick={onClearLogs}
            className="flex-1 py-2 text-xs font-mono text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg hover:bg-white transition-colors"
          >
            Mark All Read
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-2 text-xs font-mono bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
