import React, { useState } from 'react';
import { BellRing, X, Volume2, ShieldCheck, Radio, Check, AlertOctagon } from 'lucide-react';
import { playEmergencyAlert } from '../utils/audio';

interface TriggerAlarmModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TriggerAlarmModal: React.FC<TriggerAlarmModalProps> = ({ isOpen, onClose }) => {
  const [alarmActive, setAlarmActive] = useState(false);
  const [soundLevel, setSoundLevel] = useState<'3-Pulse Test' | 'Full Continuous Siren' | 'Evacuation Chime'>('Full Continuous Siren');
  const [targetSectors, setTargetSectors] = useState<string[]>(['Sector 4', 'Sector 7']);

  if (!isOpen) return null;

  const handleToggleSector = (sec: string) => {
    if (targetSectors.includes(sec)) {
      setTargetSectors(targetSectors.filter(s => s !== sec));
    } else {
      setTargetSectors([...targetSectors, sec]);
    }
  };

  const handleTrigger = () => {
    setAlarmActive(true);
    playEmergencyAlert(3000);
  };

  const handleSilence = () => {
    setAlarmActive(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#0b1c30]/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white rounded-xl shadow-2xl border border-red-500 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95">
        <div className="bg-red-600 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BellRing className="w-6 h-6 animate-bounce" />
            <div>
              <h3 className="font-bold text-lg">Acoustic Siren & Alarm Controller</h3>
              <p className="text-xs text-white/80 font-mono">LoRa Node Horns & Civic Loudspeakers</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {alarmActive ? (
            <div className="p-6 bg-red-50 border border-red-300 rounded-lg text-center space-y-4 animate-pulse">
              <AlertOctagon className="w-16 h-16 text-red-600 mx-auto" />
              <div>
                <h4 className="text-xl font-bold text-red-600 font-mono">SIRENS SOUNDING LIVE</h4>
                <p className="text-xs text-slate-500 mt-1">
                  Transmitting 120dB acoustic evacuation patterns to: {targetSectors.join(', ') || 'All Sectors'}.
                </p>
              </div>
              <button
                onClick={handleSilence}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs font-bold rounded-lg shadow-sm transition-all"
              >
                Silence All Alarms
              </button>
            </div>
          ) : (
            <>
              <div>
                <label className="text-xs font-mono text-slate-500 uppercase block mb-2">
                  Select Horn / Siren Sectors
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['Sector 4 (River Basin)', 'Sector 7 (East Ghat)', 'Sector 2 (Lowlands)', 'Sector 9 (Highland Ridge)'].map((sec) => {
                    const isSelected = targetSectors.some(s => sec.includes(s));
                    return (
                      <button
                        key={sec}
                        type="button"
                        onClick={() => handleToggleSector(sec.split(' ')[0] + ' ' + sec.split(' ')[1])}
                        className={`p-3 rounded-lg border text-xs font-medium text-left flex items-center justify-between transition-all ${
                          isSelected
                            ? 'bg-blue-50 border-blue-600 text-blue-900 font-bold'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <span>{sec}</span>
                        {isSelected && <Check className="w-4 h-4 text-blue-600" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-slate-500 uppercase block mb-2">
                  Siren Profile
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['3-Pulse Test', 'Full Continuous Siren', 'Evacuation Chime'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setSoundLevel(mode)}
                      className={`p-2.5 rounded-lg border text-xs font-mono text-center transition-all ${
                        soundLevel === mode
                          ? 'bg-slate-900 text-white border-slate-900 font-bold'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center gap-3">
                <Volume2 className="w-5 h-5 text-red-600 flex-shrink-0" />
                <p className="text-xs text-slate-700">
                  Sound triggers browser audio oscillator + sends RF SPI packet to ESP32 hardware relay pin.
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2.5 border border-slate-200 text-slate-700 font-mono text-xs rounded-lg hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleTrigger}
                  className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white font-mono text-xs font-bold rounded-lg shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <BellRing className="w-4 h-4" />
                  <span>Activate Siren Horns</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
