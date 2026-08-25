import React, { useState } from 'react';
import {
  Megaphone,
  Plus,
  ThumbsUp,
  MapPin,
  CheckCircle,
  Clock,
  Filter,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';
import { CitizenReport } from '../types';

interface CitizenReportsScreenProps {
  reports: CitizenReport[];
  onUpvote: (id: string) => void;
  onOpenReportModal: () => void;
  onVerifyReport: (id: string) => void;
}

export const CitizenReportsScreen: React.FC<CitizenReportsScreenProps> = ({
  reports,
  onUpvote,
  onOpenReportModal,
  onVerifyReport
}) => {
  const [filterUrgency, setFilterUrgency] = useState<string>('ALL');

  const filtered = reports.filter((r) => {
    if (filterUrgency === 'ALL') return true;
    return r.urgency === filterUrgency;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 font-sans">
      {/* Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-blue-600 text-white shadow-xs">
            <Megaphone className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              Citizen Crowdsourced Flood Telemetry
            </h1>
            <p className="text-xs text-slate-500 font-mono mt-0.5">
              Verified ground-truth reports from affected residents and local volunteers
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-lg p-1 text-xs font-mono">
            {['ALL', 'Life Threatening', 'Urgent', 'Medium', 'Low'].map((u) => (
              <button
                key={u}
                onClick={() => setFilterUrgency(u)}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  filterUrgency === u
                    ? 'bg-slate-900 text-white font-bold'
                    : 'text-slate-500 hover:bg-slate-200/50'
                }`}
              >
                {u}
              </button>
            ))}
          </div>

          <button
            onClick={onOpenReportModal}
            className="flex items-center gap-1.5 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-mono text-xs font-bold rounded-lg shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Submit Report</span>
          </button>
        </div>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((rep) => {
          const isUrgent = rep.urgency === 'Urgent' || rep.urgency === 'Life Threatening';

          return (
            <div
              key={rep.id}
              className={`bg-white rounded-xl border p-5 shadow-sm flex flex-col justify-between transition-all ${
                isUrgent ? 'border-red-300 ring-1 ring-red-100' : 'border-slate-200'
              }`}
            >
              <div>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <span className="font-mono text-xs font-bold text-blue-600">
                      {rep.id}
                    </span>
                    <h3 className="font-bold text-sm text-slate-900 mt-0.5">{rep.reporterName}</h3>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                      rep.urgency === 'Life Threatening'
                        ? 'bg-red-600 text-white pulse-red'
                        : rep.urgency === 'Urgent'
                        ? 'bg-red-50 text-red-700 border border-red-200'
                        : rep.urgency === 'Medium'
                        ? 'bg-amber-50 text-amber-800 border border-amber-200'
                        : 'bg-blue-50 text-blue-800 border border-blue-200'
                    }`}
                  >
                    {rep.urgency.toUpperCase()}
                  </span>
                </div>

                <div className="flex items-center gap-1 text-xs text-slate-500 mb-3">
                  <MapPin className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
                  <span className="truncate">{rep.location}</span>
                </div>

                <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-200 mb-3">
                  {rep.description}
                </p>

                <div className="flex items-center justify-between font-mono text-xs mb-3">
                  <span className="text-red-600 font-bold">
                    Water Depth: {rep.waterDepthCm} cm ({((rep.waterDepthCm / 100) * 3.28).toFixed(1)} ft)
                  </span>
                  <span className="text-slate-500 text-[11px] flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {rep.timestamp}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => onUpvote(rep.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 text-xs font-mono rounded-lg transition-colors"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>Verify ({rep.upvotes})</span>
                </button>

                {rep.verified ? (
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-emerald-700 font-semibold">
                    <ShieldCheck className="w-4 h-4" />
                    Verified by Field Team
                  </span>
                ) : (
                  <button
                    onClick={() => onVerifyReport(rep.id)}
                    className="text-xs font-mono text-blue-600 hover:text-blue-800 underline"
                  >
                    Confirm as Officer
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
