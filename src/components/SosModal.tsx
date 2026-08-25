import React, { useState } from 'react';
import { AlertTriangle, Satellite, Radio, CheckCircle, X, Volume2, VolumeX } from 'lucide-react';
import { playEmergencyAlert } from '../utils/audio';

interface SosModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmSos: (details: { sector: string; alertLevel: string; broadcastSms: boolean }) => void;
}

export const SosModal: React.FC<SosModalProps> = ({ isOpen, onClose, onConfirmSos }) => {
  const [selectedSector, setSelectedSector] = useState('ALL SECTORS');
  const [alertLevel, setAlertLevel] = useState('EVACUATION_IMMEDIATE');
  const [broadcastSms, setBroadcastSms] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [playAudio, setPlayAudio] = useState(true);

  if (!isOpen) return null;

  const handleSend = () => {
    setIsSending(true);
    if (playAudio) {
      playEmergencyAlert(2000);
    }
    setTimeout(() => {
      setIsSending(false);
      setSentSuccess(true);
      onConfirmSos({ sector: selectedSector, alertLevel, broadcastSms });
      setTimeout(() => {
        setSentSuccess(false);
        onClose();
      }, 1600);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#0b1c30]/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Dialog card */}
      <div className="relative bg-white rounded-xl shadow-2xl border border-red-500 w-full max-w-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Banner */}
        <div className="bg-red-600 text-white p-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
          <AlertTriangle className="w-14 h-14 mb-2 animate-bounce" />
          <h2 className="text-2xl font-bold font-mono uppercase tracking-widest">
            Broadcast SOS Alert?
          </h2>
          <p className="text-xs text-white/90 font-mono mt-1">
            MUNICIPAL DISASTER DEFENSE INTERFACE
          </p>
        </div>

        {sentSuccess ? (
          <div className="p-8 flex flex-col items-center justify-center text-center space-y-3">
            <CheckCircle className="w-16 h-16 text-emerald-600 animate-in zoom-in" />
            <h3 className="text-xl font-bold text-slate-900">Emergency Broadcast Transmitted</h3>
            <p className="text-sm text-slate-500">
              Cell broadcast, siren towers, and LoRa mesh relays have been activated for {selectedSector}.
            </p>
          </div>
        ) : (
          <div className="p-6 space-y-5">
            <div className="bg-red-50 p-4 rounded-lg border border-red-200">
              <p className="font-semibold text-sm text-red-900 text-center mb-3">
                You are about to trigger a critical system-wide emergency alert and summon immediate disaster response units.
              </p>

              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="bg-white p-3 rounded-lg border border-red-100">
                  <span className="text-[10px] font-mono text-slate-500 block uppercase">
                    Target Scope
                  </span>
                  <span className="text-sm font-bold text-slate-900">{selectedSector}</span>
                </div>
                <div className="bg-white p-3 rounded-lg border border-red-100">
                  <span className="text-[10px] font-mono text-slate-500 block uppercase">
                    Telemetry Trigger
                  </span>
                  <span className="text-sm font-bold text-red-600">CRITICAL OVERFLOW</span>
                </div>
              </div>
            </div>

            {/* Scope select */}
            <div className="space-y-3">
              <div>
                <label className="text-xs font-mono text-slate-500 uppercase block mb-1">
                  Select Target Sector
                </label>
                <select
                  value={selectedSector}
                  onChange={(e) => setSelectedSector(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm font-mono text-slate-900 focus:ring-2 focus:ring-blue-500 focus:bg-white"
                >
                  <option value="ALL SECTORS">ALL SECTORS (City-Wide Alert)</option>
                  <option value="Sector 7 & 4 (Catchment Basin)">Sector 7 & 4 (Catchment Basin)</option>
                  <option value="Sector 2 (Lowlands)">Sector 2 (Lowlands)</option>
                  <option value="Brahmaputra Riverfront Corridor">Brahmaputra Riverfront Corridor</option>
                </select>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div className="flex items-center gap-2">
                  <Satellite className="w-4 h-4 text-slate-700" />
                  <span className="text-xs font-medium text-slate-800">
                    Push Emergency SMS & Sirens
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={broadcastSms}
                  onChange={(e) => setBroadcastSms(e.target.checked)}
                  className="w-4 h-4 text-red-600 rounded focus:ring-red-500"
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div className="flex items-center gap-2">
                  {playAudio ? <Volume2 className="w-4 h-4 text-red-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
                  <span className="text-xs font-medium text-slate-800">
                    Audio Siren Synthesis (Web Audio)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setPlayAudio(!playAudio)}
                  className={`text-xs font-mono px-2.5 py-1 rounded-md border ${
                    playAudio ? 'bg-red-50 text-red-700 border-red-200' : 'bg-slate-100 text-slate-600 border-slate-200'
                  }`}
                >
                  {playAudio ? 'Enabled' : 'Muted'}
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 px-4 border border-slate-200 text-slate-700 font-mono text-xs font-semibold rounded-lg hover:bg-slate-50 transition-colors"
              >
                Cancel Action
              </button>
              <button
                type="button"
                disabled={isSending}
                onClick={handleSend}
                className="flex-1 py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white font-mono text-xs font-bold rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSending ? (
                  <>
                    <Radio className="w-4 h-4 animate-spin" />
                    <span>Transmitting...</span>
                  </>
                ) : (
                  <>
                    <Satellite className="w-4 h-4" />
                    <span>Confirm & Send SOS</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
