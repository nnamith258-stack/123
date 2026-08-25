import React, { useState } from 'react';
import {
  Home,
  HeartPulse,
  Users,
  AlertCircle,
  Package,
  Bed,
  CheckCircle2,
  Phone,
  Droplet
} from 'lucide-react';
import { SHELTER_POINTS } from '../data/mockData';
import { ShelterPoint } from '../types';

interface PatientTriage {
  id: string;
  name: string;
  category: 'Immediate (Red)' | 'Delayed (Yellow)' | 'Minor (Green)' | 'Deceased (Black)';
  vitals: string;
  injury: string;
  shelterLocation: string;
  timeAdmitted: string;
}

export const EvacuationTriageScreen: React.FC = () => {
  const [shelters, setShelters] = useState<ShelterPoint[]>(SHELTER_POINTS);
  const [activeTab, setActiveTab] = useState<'shelters' | 'triage'>('shelters');

  const [patients, setPatients] = useState<PatientTriage[]>([
    {
      id: 'PT-801',
      name: 'Hemanta Borah (64M)',
      category: 'Immediate (Red)',
      vitals: 'HR 130 | BP 85/50 | SpO2 88%',
      injury: 'Near-drowning & Acute hypothermia from levee breach',
      shelterLocation: 'Central High School Triage Bay 1',
      timeAdmitted: '22m ago'
    },
    {
      id: 'PT-802',
      name: 'Rupali Saikia (29F)',
      category: 'Delayed (Yellow)',
      vitals: 'HR 92 | BP 120/80 | SpO2 98%',
      injury: 'Compound fracture right fibula from floating debris',
      shelterLocation: 'Central High School Triage Bay 3',
      timeAdmitted: '45m ago'
    },
    {
      id: 'PT-803',
      name: 'Deepak Roy (12M)',
      category: 'Minor (Green)',
      vitals: 'HR 80 | SpO2 99%',
      injury: 'Superficial lacerations, mild dehydration',
      shelterLocation: 'Municipal Sports Complex Ward 2',
      timeAdmitted: '1h 10m ago'
    }
  ]);

  const [newPatientName, setNewPatientName] = useState('');
  const [newCategory, setNewCategory] = useState<PatientTriage['category']>('Immediate (Red)');
  const [newInjury, setNewInjury] = useState('');

  const handleAddPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatientName) return;

    const pt: PatientTriage = {
      id: `PT-${Math.floor(804 + Math.random() * 50)}`,
      name: newPatientName,
      category: newCategory,
      vitals: 'Vitals Initializing...',
      injury: newInjury || 'Flood injury',
      shelterLocation: 'Central High School Triage Bay 2',
      timeAdmitted: 'Just now'
    };

    setPatients([pt, ...patients]);
    setNewPatientName('');
    setNewInjury('');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 font-sans">
      {/* Header with Switcher */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-blue-600 text-white shadow-xs">
            {activeTab === 'shelters' ? <Home className="w-5 h-5" /> : <HeartPulse className="w-5 h-5" />}
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              {activeTab === 'shelters' ? 'Evacuation Shelters & Capacity Logistics' : 'Emergency Medical Triage Matrix'}
            </h1>
            <p className="text-xs text-slate-500 font-mono mt-0.5">
              {activeTab === 'shelters'
                ? 'Real-time bed occupancy, food rations, clean water & generator status'
                : 'START field triage casualty sorting and trauma bed allocation'}
            </p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-lg p-1 text-xs font-mono">
          <button
            onClick={() => setActiveTab('shelters')}
            className={`px-4 py-2 rounded-md font-bold transition-colors ${
              activeTab === 'shelters' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-200/50'
            }`}
          >
            Shelters ({shelters.filter(s => s.type === 'Shelter').length})
          </button>
          <button
            onClick={() => setActiveTab('triage')}
            className={`px-4 py-2 rounded-md font-bold transition-colors ${
              activeTab === 'triage' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-200/50'
            }`}
          >
            Triage & Trauma ({patients.length})
          </button>
        </div>
      </div>

      {activeTab === 'shelters' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shelters.map((sh) => {
            const occupancyPct = sh.capacity > 0 ? Math.round((sh.occupancy / sh.capacity) * 100) : 0;
            const isCrowded = occupancyPct >= 80;

            return (
              <div
                key={sh.id}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-slate-400">
                        {sh.type.toUpperCase()}
                      </span>
                      <h3 className="font-bold text-base text-slate-900">{sh.name}</h3>
                    </div>
                    <span
                      className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full ${
                        isCrowded ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      }`}
                    >
                      {sh.status.toUpperCase()}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 mb-4">{sh.address}</p>

                  {sh.capacity > 0 && (
                    <div className="space-y-2 mb-4 font-mono text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Bed Occupancy</span>
                        <span className="font-bold text-slate-900">
                          {sh.occupancy} / {sh.capacity} ({occupancyPct}%)
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            occupancyPct > 80 ? 'bg-red-600' : 'bg-blue-600'
                          }`}
                          style={{ width: `${occupancyPct}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-slate-50 p-3 rounded-lg border border-slate-200">
                    <div>
                      <span className="text-slate-500 block text-[10px]">SUPPLIES</span>
                      <span className="font-bold text-slate-800">{sh.suppliesStatus}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[10px]">WATER / POWER</span>
                      <span className="font-bold text-emerald-700">RO + Generator OK</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex gap-2">
                  <button className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-mono font-semibold transition-colors">
                    Allocate Beds
                  </button>
                  <button className="py-2 px-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 rounded-lg text-xs font-mono transition-colors">
                    Restock
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Patients Queue (8 Cols) */}
          <div className="lg:col-span-8 space-y-4">
            {patients.map((pt) => {
              const isRed = pt.category.includes('Red');
              const isYellow = pt.category.includes('Yellow');

              return (
                <div
                  key={pt.id}
                  className={`p-5 rounded-xl border bg-white shadow-sm flex flex-col justify-between ${
                    isRed ? 'border-red-300 ring-1 ring-red-100' : 'border-slate-200'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-slate-400">{pt.id}</span>
                      <h3 className="text-base font-bold text-slate-900">{pt.name}</h3>
                    </div>
                    <span
                      className={`text-xs font-mono font-bold px-3 py-1 rounded-full ${
                        isRed
                          ? 'bg-red-600 text-white pulse-red'
                          : isYellow
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      }`}
                    >
                      {pt.category.toUpperCase()}
                    </span>
                  </div>

                  <p className="text-xs text-slate-800 font-semibold mb-2">
                    Injury / Condition: <span className="font-normal text-slate-600">{pt.injury}</span>
                  </p>

                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 font-mono text-xs text-slate-800 mb-2 flex justify-between">
                    <span>Vitals: {pt.vitals}</span>
                    <span className="text-slate-500">{pt.timeAdmitted}</span>
                  </div>

                  <div className="text-xs text-slate-500 font-mono">
                    Facility: <strong className="text-slate-900">{pt.shelterLocation}</strong>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Triage Intake Form (4 Cols) */}
          <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-mono text-sm font-bold uppercase text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
              <HeartPulse className="w-4 h-4 text-red-600" />
              <span>Admit & Triage Casualty</span>
            </h3>

            <form onSubmit={handleAddPatient} className="space-y-4">
              <div>
                <label className="text-xs font-mono text-slate-500 uppercase block mb-1">
                  Patient Full Name & Age
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Biren Das (48M)"
                  value={newPatientName}
                  onChange={(e) => setNewPatientName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-slate-500 uppercase block mb-1">
                  START Triage Color
                </label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as PatientTriage['category'])}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-mono text-slate-900 focus:ring-2 focus:ring-blue-500 focus:bg-white"
                >
                  <option value="Immediate (Red)">Immediate (Red) - Life Threatening</option>
                  <option value="Delayed (Yellow)">Delayed (Yellow) - Serious Fractures</option>
                  <option value="Minor (Green)">Minor (Green) - Walking Wounded</option>
                  <option value="Deceased (Black)">Deceased (Black)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-mono text-slate-500 uppercase block mb-1">
                  Clinical Assessment / Injury
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="e.g. Submersion asphyxia, head contusion..."
                  value={newInjury}
                  onChange={(e) => setNewInjury(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm resize-none text-slate-900 focus:ring-2 focus:ring-blue-500 focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white font-mono text-xs font-bold rounded-lg shadow-sm transition-all"
              >
                Admit to Triage Bay
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
