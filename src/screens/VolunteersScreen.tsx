import React, { useState } from 'react';
import {
  Users,
  Shield,
  Phone,
  Package,
  CheckCircle,
  Plus,
  MapPin,
  Clock
} from 'lucide-react';

interface Volunteer {
  id: string;
  name: string;
  role: 'Boat Operator' | 'Paramedic' | 'Community Warden' | 'HAM Radio Operator' | 'Food Logistics';
  status: 'Deployed' | 'On Standby' | 'En Route';
  assignedSector: string;
  phone: string;
  suppliesAssigned: string[];
}

export const VolunteersScreen: React.FC = () => {
  const [volunteers, setVolunteers] = useState<Volunteer[]>([
    {
      id: 'VOL-101',
      name: 'Ratul Sarma',
      role: 'Boat Operator',
      status: 'Deployed',
      assignedSector: 'Sector 7 (East Ghat)',
      phone: '+91 98640 11234',
      suppliesAssigned: ['4 Lifejackets', '1 Inflatable Zodiac']
    },
    {
      id: 'VOL-102',
      name: 'Dr. Nilakshi Goswami',
      role: 'Paramedic',
      status: 'Deployed',
      assignedSector: 'Central High School Shelter',
      phone: '+91 94350 44589',
      suppliesAssigned: ['Trauma Med-Kit', 'Portable Oxygen']
    },
    {
      id: 'VOL-103',
      name: 'Tanveer Ahmed',
      role: 'HAM Radio Operator',
      status: 'On Standby',
      assignedSector: 'Sector 9 High Ridge Relay',
      phone: '+91 88760 99871',
      suppliesAssigned: ['VHF/UHF Base Station', 'Solar Battery']
    },
    {
      id: 'VOL-104',
      name: 'Monojit Das',
      role: 'Food Logistics',
      status: 'En Route',
      assignedSector: 'Municipal Sports Complex',
      phone: '+91 97060 22345',
      suppliesAssigned: ['400 Rations', 'Water Purification Tabs']
    }
  ]);

  const [newVolName, setNewVolName] = useState('');
  const [newVolRole, setNewVolRole] = useState<Volunteer['role']>('Community Warden');
  const [newVolSector, setNewVolSector] = useState('Sector 4 River Basin');

  const handleAddVolunteer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVolName) return;

    const newVol: Volunteer = {
      id: `VOL-${Math.floor(105 + Math.random() * 50)}`,
      name: newVolName,
      role: newVolRole,
      status: 'On Standby',
      assignedSector: newVolSector,
      phone: '+91 98000 ' + Math.floor(10000 + Math.random() * 90000),
      suppliesAssigned: ['Flashlight', 'First Aid Pouch']
    };

    setVolunteers([newVol, ...volunteers]);
    setNewVolName('');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 font-sans">
      {/* Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-blue-600 text-white shadow-xs">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              Volunteer Mobilization & Relief Logistics
            </h1>
            <p className="text-xs text-slate-500 font-mono mt-0.5">
              Civic brigade dispatch, emergency radio operators & shelter workforce
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1.5 bg-slate-50 text-slate-800 font-bold rounded-lg border border-slate-200">
            Total Mobilized: {volunteers.length} Personnel
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Volunteer Registry (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {volunteers.map((vol) => (
              <div
                key={vol.id}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-slate-400">
                        {vol.id}
                      </span>
                      <h3 className="font-bold text-base text-slate-900">{vol.name}</h3>
                    </div>
                    <span
                      className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full ${
                        vol.status === 'Deployed'
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : vol.status === 'En Route'
                          ? 'bg-blue-50 text-blue-800 border border-blue-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {vol.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="text-xs font-mono text-blue-600 font-semibold mb-2">
                    {vol.role}
                  </div>

                  <div className="space-y-1 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-red-500" />
                      <span>{vol.assignedSector}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-slate-700" />
                      <span className="font-mono">{vol.phone}</span>
                    </div>
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-100">
                    <span className="text-[10px] font-mono text-slate-500 block uppercase">
                      Supplies Allocated:
                    </span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {vol.suppliesAssigned.map((sup, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-mono bg-slate-50 border border-slate-200 text-slate-700 px-2 py-0.5 rounded"
                        >
                          {sup}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Registration Form (4 Cols) */}
        <div className="lg:col-span-4">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-mono text-sm font-bold uppercase text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
              <Plus className="w-4 h-4 text-blue-600" />
              <span>Register Emergency Responder</span>
            </h3>

            <form onSubmit={handleAddVolunteer} className="space-y-4">
              <div>
                <label className="text-xs font-mono text-slate-500 uppercase block mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ankur Kalita"
                  value={newVolName}
                  onChange={(e) => setNewVolName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-slate-500 uppercase block mb-1">
                  Designated Role
                </label>
                <select
                  value={newVolRole}
                  onChange={(e) => setNewVolRole(e.target.value as Volunteer['role'])}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-mono text-slate-900 focus:ring-2 focus:ring-blue-500 focus:bg-white"
                >
                  <option value="Boat Operator">Boat Operator</option>
                  <option value="Paramedic">Paramedic</option>
                  <option value="Community Warden">Community Warden</option>
                  <option value="HAM Radio Operator">HAM Radio Operator</option>
                  <option value="Food Logistics">Food Logistics</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-mono text-slate-500 uppercase block mb-1">
                  Assigned Sector
                </label>
                <select
                  value={newVolSector}
                  onChange={(e) => setNewVolSector(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-mono text-slate-900 focus:ring-2 focus:ring-blue-500 focus:bg-white"
                >
                  <option value="Sector 7 (East Ghat)">Sector 7 (East Ghat)</option>
                  <option value="Sector 4 River Basin">Sector 4 River Basin</option>
                  <option value="Central High School Shelter">Central High School Shelter</option>
                  <option value="Municipal Sports Complex">Municipal Sports Complex</option>
                  <option value="Sector 9 High Ridge Relay">Sector 9 High Ridge Relay</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs font-bold rounded-lg shadow-sm transition-all"
              >
                Enroll & Issue Credential
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
