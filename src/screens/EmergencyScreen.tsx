import React, { useState } from 'react';
import {
  ShieldAlert,
  Send,
  Users,
  Radio,
  CheckCircle,
  AlertTriangle,
  Clock,
  MapPin,
  Anchor,
  PhoneCall,
  Activity
} from 'lucide-react';
import { IncidentTicket } from '../types';
import { playBeep } from '../utils/audio';

interface EmergencyScreenProps {
  incidents: IncidentTicket[];
  onUpdateIncident: (id: string, updates: Partial<IncidentTicket>) => void;
  onOpenSos: () => void;
}

export const EmergencyScreen: React.FC<EmergencyScreenProps> = ({
  incidents,
  onUpdateIncident,
  onOpenSos
}) => {
  const [selectedIncident, setSelectedIncident] = useState<IncidentTicket>(incidents[0]);
  const [teamSelection, setTeamSelection] = useState('NDRF Water Rescue Alpha');
  const [resourceBoats, setResourceBoats] = useState(2);
  const [resourceMedics, setResourceMedics] = useState(2);
  const [resourceDrones, setResourceDrones] = useState(1);
  const [notes, setNotes] = useState('');
  const [dispatchSuccess, setDispatchSuccess] = useState(false);

  const handleSelectIncident = (inc: IncidentTicket) => {
    setSelectedIncident(inc);
    setDispatchSuccess(false);
  };

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    playBeep(900, 'triangle', 0.15);

    const resources = [
      `${resourceBoats} Inflatable Boats`,
      `${resourceMedics} Paramedics`,
      `${resourceDrones} Thermal Drone`
    ];

    onUpdateIncident(selectedIncident.id, {
      status: 'IN PROGRESS',
      assignedUnit: teamSelection,
      allocatedResources: resources,
      briefingNotes: notes || selectedIncident.briefingNotes
    });

    setDispatchSuccess(true);
    setTimeout(() => {
      setDispatchSuccess(false);
    }, 2500);
  };

  const handleResolveIncident = () => {
    onUpdateIncident(selectedIncident.id, {
      status: 'RESOLVED',
      priority: 'Resolved'
    });
    setSelectedIncident({
      ...selectedIncident,
      status: 'RESOLVED',
      priority: 'Resolved'
    });
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 font-sans">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-[#c6c6cd]/50 p-5 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-[#ba1a1a] text-white">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#0b1c30] tracking-tight">
              Emergency Dispatch & Incident Command
            </h1>
            <p className="text-xs text-[#5c5e68] font-mono mt-0.5">
              Live casualty rescue coordination, resource routing & unit deployment
            </p>
          </div>
        </div>

        <button
          onClick={onOpenSos}
          className="px-4 py-2 bg-[#ba1a1a] hover:bg-[#93000a] text-white font-mono text-xs font-bold rounded-xl flex items-center gap-2 shadow-sm pulse-red"
        >
          <ShieldAlert className="w-4 h-4" />
          <span>Broadcast City SOS</span>
        </button>
      </div>

      {/* Split Queue & Dispatch Station */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Incident Queue List (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#c6c6cd]/50 shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 bg-[#eff4ff] border-b border-[#c6c6cd]/40 flex justify-between items-center">
            <h3 className="text-xs font-bold font-mono uppercase text-[#0b1c30]">
              Active Incident Queue ({incidents.length})
            </h3>
            <span className="text-[11px] font-mono text-[#ba1a1a] font-bold">
              {incidents.filter((i) => i.priority === 'Critical').length} Critical
            </span>
          </div>

          <div className="divide-y divide-[#c6c6cd]/30 overflow-y-auto max-h-[600px]">
            {incidents.map((inc) => {
              const isSelected = selectedIncident.id === inc.id;
              const isCrit = inc.priority === 'Critical';
              const isHigh = inc.priority === 'High' || inc.priority === 'Serious';
              const isResolved = inc.status === 'RESOLVED';

              return (
                <div
                  key={inc.id}
                  onClick={() => handleSelectIncident(inc)}
                  className={`p-4 cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-[#eff4ff] border-l-4 border-[#ba1a1a]'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#131b2e]">
                        {inc.id}
                      </span>
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                          isResolved
                            ? 'bg-emerald-100 text-emerald-800'
                            : isCrit
                            ? 'bg-[#ffdad6] text-[#93000a] pulse-red'
                            : isHigh
                            ? 'bg-amber-100 text-amber-900'
                            : 'bg-blue-100 text-blue-900'
                        }`}
                      >
                        {inc.priority.toUpperCase()}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-[#5c5e68] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {inc.timestamp}
                    </span>
                  </div>

                  <h4 className="font-bold text-sm text-[#0b1c30] mt-1">{inc.title}</h4>

                  <div className="flex items-center gap-1 text-xs text-[#5c5e68] mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#ba1a1a] flex-shrink-0" />
                    <span className="truncate">{inc.location}</span>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono mt-3 pt-2 border-t border-gray-100">
                    <span className="text-red-700 font-bold">
                      Water: {inc.waterLevel} ({inc.waterTrend})
                    </span>
                    <span className="text-[#131b2e] font-semibold">
                      {inc.affectedCount} Trapped
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dispatch & Operations Station (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#c6c6cd]/50 p-6 shadow-sm flex flex-col justify-between">
          <div>
            {/* Header of selected incident */}
            <div className="flex justify-between items-start pb-4 border-b border-[#eff4ff] mb-5">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-[#ba1a1a]">
                    INCIDENT DETAILS
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#131b2e] text-white">
                    {selectedIncident.status}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-[#0b1c30] mt-1">
                  {selectedIncident.title}
                </h2>
                <p className="text-xs text-[#5c5e68] font-mono mt-0.5">
                  Location: {selectedIncident.location}
                </p>
              </div>

              {selectedIncident.status !== 'RESOLVED' && (
                <button
                  onClick={handleResolveIncident}
                  className="px-3 py-1.5 border border-emerald-600 text-emerald-700 hover:bg-emerald-50 text-xs font-mono font-bold rounded-xl transition-colors"
                >
                  Mark Resolved
                </button>
              )}
            </div>

            {/* Incident Briefing card */}
            <div className="p-4 bg-[#eff4ff] rounded-xl border border-[#c6c6cd]/40 mb-6 font-mono text-xs space-y-2">
              <div className="text-[#5c5e68] uppercase font-bold">Field Briefing:</div>
              <p className="text-sm font-sans text-[#0b1c30] leading-relaxed">
                {selectedIncident.briefingNotes || 'No specific hazard notes. Exercise extreme care near swirling drain inlets.'}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {selectedIncident.allocatedResources?.map((res, i) => (
                  <span
                    key={i}
                    className="bg-white border border-[#c6c6cd] text-[#131b2e] px-2 py-1 rounded-md text-[11px] font-semibold"
                  >
                    {res}
                  </span>
                ))}
              </div>
            </div>

            {/* Dispatch Form */}
            <form onSubmit={handleDispatch} className="space-y-4">
              <h3 className="text-xs font-mono font-bold uppercase text-[#0b1c30]">
                Assign Units & Allocate Assets
              </h3>

              <div>
                <label className="text-xs font-mono text-[#5c5e68] uppercase block mb-1">
                  Primary Task Force
                </label>
                <select
                  value={teamSelection}
                  onChange={(e) => setTeamSelection(e.target.value)}
                  className="w-full p-2.5 bg-[#eff4ff] border border-[#c6c6cd] rounded-xl text-sm font-mono text-[#0b1c30] focus:ring-2 focus:ring-[#131b2e]"
                >
                  <option value="NDRF Water Rescue Alpha">NDRF Water Rescue Alpha (Specialized Swimmers)</option>
                  <option value="SDRF Quick Response Unit 2">SDRF Quick Response Unit 2 (Engineered Inflatables)</option>
                  <option value="Civic Defense Medical Squad">Civic Defense Medical Squad (Triage Lift)</option>
                  <option value="Volunteer Drone Survey Wing">Volunteer Drone Survey Wing (Thermal Search)</option>
                </select>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 bg-[#f8f9ff] rounded-xl border border-[#c6c6cd]/40 text-center">
                  <label className="text-[10px] font-mono text-[#5c5e68] uppercase block">
                    Rescue Boats
                  </label>
                  <div className="flex items-center justify-center gap-3 mt-2">
                    <button
                      type="button"
                      onClick={() => setResourceBoats(Math.max(0, resourceBoats - 1))}
                      className="w-7 h-7 bg-white border border-[#c6c6cd] rounded-lg font-bold hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="font-mono text-base font-bold">{resourceBoats}</span>
                    <button
                      type="button"
                      onClick={() => setResourceBoats(resourceBoats + 1)}
                      className="w-7 h-7 bg-white border border-[#c6c6cd] rounded-lg font-bold hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="p-3 bg-[#f8f9ff] rounded-xl border border-[#c6c6cd]/40 text-center">
                  <label className="text-[10px] font-mono text-[#5c5e68] uppercase block">
                    Paramedics
                  </label>
                  <div className="flex items-center justify-center gap-3 mt-2">
                    <button
                      type="button"
                      onClick={() => setResourceMedics(Math.max(0, resourceMedics - 1))}
                      className="w-7 h-7 bg-white border border-[#c6c6cd] rounded-lg font-bold hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="font-mono text-base font-bold">{resourceMedics}</span>
                    <button
                      type="button"
                      onClick={() => setResourceMedics(resourceMedics + 1)}
                      className="w-7 h-7 bg-white border border-[#c6c6cd] rounded-lg font-bold hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="p-3 bg-[#f8f9ff] rounded-xl border border-[#c6c6cd]/40 text-center">
                  <label className="text-[10px] font-mono text-[#5c5e68] uppercase block">
                    Thermal Drones
                  </label>
                  <div className="flex items-center justify-center gap-3 mt-2">
                    <button
                      type="button"
                      onClick={() => setResourceDrones(Math.max(0, resourceDrones - 1))}
                      className="w-7 h-7 bg-white border border-[#c6c6cd] rounded-lg font-bold hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="font-mono text-base font-bold">{resourceDrones}</span>
                    <button
                      type="button"
                      onClick={() => setResourceDrones(resourceDrones + 1)}
                      className="w-7 h-7 bg-white border border-[#c6c6cd] rounded-lg font-bold hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-[#5c5e68] uppercase block mb-1">
                  Tactical Order / Incident Notes
                </label>
                <input
                  type="text"
                  placeholder="e.g. Approach via North levee road; south span is impassable..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2 bg-[#eff4ff] border border-[#c6c6cd] rounded-xl text-sm focus:ring-2 focus:ring-[#131b2e]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#131b2e] hover:bg-[#213145] text-white font-mono text-xs font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-emerald-400" />
                  <span>Authorize & Deploy Units (RF LoRa Push)</span>
                </button>
              </div>

              {dispatchSuccess && (
                <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-xl text-emerald-900 text-xs font-mono flex items-center gap-2 animate-in fade-in">
                  <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Deployment order broadcasted to {teamSelection} with priority GPS waypoint.</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
