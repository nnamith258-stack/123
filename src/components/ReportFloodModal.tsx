import React, { useState } from 'react';
import { X, Camera, MapPin, CheckCircle, Upload, AlertCircle } from 'lucide-react';
import { CitizenReport } from '../types';

interface ReportFloodModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitReport: (report: CitizenReport) => void;
}

export const ReportFloodModal: React.FC<ReportFloodModalProps> = ({
  isOpen,
  onClose,
  onSubmitReport
}) => {
  const [reporterName, setReporterName] = useState('');
  const [location, setLocation] = useState('');
  const [waterDepthCm, setWaterDepthCm] = useState(60);
  const [urgency, setUrgency] = useState<'Low' | 'Medium' | 'Urgent' | 'Life Threatening'>('Medium');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const newReport: CitizenReport = {
      id: `CR-${Math.floor(400 + Math.random() * 500)}`,
      reporterName: reporterName.trim() || 'Anonymous Responder',
      location: location.trim() || 'Sector 7 Riverfront',
      timestamp: 'Just now',
      waterDepthCm: Number(waterDepthCm),
      urgency,
      description: description.trim() || 'Observed rapid water influx and drain backflow.',
      verified: false,
      upvotes: 1,
      status: 'Investigating'
    };

    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      onSubmitReport(newReport);
      setTimeout(() => {
        setSuccess(false);
        onClose();
        // reset
        setReporterName('');
        setLocation('');
        setDescription('');
      }, 1400);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#0b1c30]/75 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95">
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-xs">
              <Camera className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base">Report Flood Incident</h3>
              <p className="text-[11px] text-slate-400 font-mono">
                Crowdsourced Emergency Telemetry
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white p-1 rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {success ? (
          <div className="p-8 text-center space-y-3">
            <CheckCircle className="w-14 h-14 text-emerald-600 mx-auto" />
            <h4 className="font-bold text-lg text-slate-900">Report Submitted to Command Queue</h4>
            <p className="text-xs text-slate-500">
              Emergency responders and telemetry nodes in your sector have been alerted.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-mono text-slate-500 uppercase block mb-1">
                  Your Name / Agency
                </label>
                <input
                  type="text"
                  placeholder="e.g. Priyo Roy or Ward 4 Volunteer"
                  value={reporterName}
                  onChange={(e) => setReporterName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-slate-500 uppercase block mb-1">
                  Incident Location
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-red-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Near Kali Ghat, Sector 7"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-mono text-slate-500 uppercase">
                    Water Depth (cm)
                  </label>
                  <span className="text-xs font-mono font-bold text-red-600">
                    {waterDepthCm} cm ({((waterDepthCm / 100) * 3.28).toFixed(1)} ft)
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="300"
                  step="5"
                  value={waterDepthCm}
                  onChange={(e) => setWaterDepthCm(Number(e.target.value))}
                  className="w-full accent-red-600"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-slate-500 uppercase block mb-1">
                  Urgency Level
                </label>
                <select
                  value={urgency}
                  onChange={(e) => setUrgency(e.target.value as unknown as CitizenReport['urgency'])}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-mono text-slate-900 focus:ring-2 focus:ring-blue-500 focus:bg-white"
                >
                  <option value="Low">Low - Minor Street Inundation</option>
                  <option value="Medium">Medium - Vehicles Stalled</option>
                  <option value="Urgent">Urgent - Ground Floors Flooded</option>
                  <option value="Life Threatening">Life Threatening - Citizens Trapped</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-mono text-slate-500 uppercase block mb-1">
                Description & Notes
              </label>
              <textarea
                rows={3}
                required
                placeholder="Describe current status, trapped persons, impassable bridges, or power lines down..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:bg-white resize-none"
              />
            </div>

            <div className="p-3 border border-dashed border-slate-300 rounded-lg flex items-center justify-center gap-3 bg-slate-50 text-slate-500 hover:bg-slate-100 cursor-pointer transition-colors">
              <Upload className="w-5 h-5 text-slate-400" />
              <div className="text-xs">
                <span className="font-semibold text-slate-800">Upload Field Photo or Geo-Tag</span> (Optional)
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 px-4 border border-slate-200 text-slate-700 font-mono text-xs rounded-lg hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs font-bold rounded-lg shadow-sm transition-all disabled:opacity-50"
              >
                {isSubmitting ? 'Verifying & Submitting...' : 'Dispatch Report'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
