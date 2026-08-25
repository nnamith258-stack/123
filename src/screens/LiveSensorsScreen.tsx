import React, { useState } from 'react';
import {
  Cpu,
  RefreshCw,
  Download,
  AlertTriangle,
  Zap,
  Radio,
  Sliders,
  CheckCircle2,
  Wrench,
  Search,
  Activity
} from 'lucide-react';
import { TelemetryRow } from '../types';
import { downloadCSV } from '../utils/export';
import { playBeep } from '../utils/audio';

interface LiveSensorsScreenProps {
  telemetryRows: TelemetryRow[];
  onUpdateRow: (id: string, updates: Partial<TelemetryRow>) => void;
}

export const LiveSensorsScreen: React.FC<LiveSensorsScreenProps> = ({
  telemetryRows,
  onUpdateRow
}) => {
  const [selectedNode, setSelectedNode] = useState('ESP32-NODE-ALPHA (Guwahati Catchment)');
  const [pollInterval, setPollInterval] = useState('1s');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPin, setSelectedPin] = useState<string | null>('4');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  const filteredRows = telemetryRows.filter((r) => {
    const matchSearch =
      r.sensor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.gpio.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.processed.toLowerCase().includes(searchQuery.toLowerCase());
    const matchFilter = filterStatus === 'ALL' || r.status === filterStatus;
    return matchSearch && matchFilter;
  });

  const handleSimulatePulse = (row: TelemetryRow) => {
    playBeep(1200, 'triangle', 0.08);
    onUpdateRow(row.id, {
      lastUpdated: 'Just now',
      status: row.status === 'FAULT' ? 'ONLINE' : row.status,
      processed: row.sensor.includes('Water') ? '2.84m (Live Recalibrated)' : row.processed
    });
  };

  const handleToggleFault = (row: TelemetryRow) => {
    playBeep(400, 'sawtooth', 0.2);
    const newStatus = row.status === 'FAULT' ? 'ONLINE' : 'FAULT';
    onUpdateRow(row.id, {
      status: newStatus,
      rawVal: newStatus === 'FAULT' ? 'TIMEOUT_0xFF' : '0x2A 0x3C',
      lastUpdated: 'Just now'
    });
  };

  const handleExportCSV = () => {
    downloadCSV('FloodGuard_ESP32_Telemetry', telemetryRows);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 font-sans">
      {/* Header & Control Strip */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-blue-600 text-white shadow-xs">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                ESP32 Hardware Telemetry
              </h1>
              <p className="text-xs text-slate-500 font-mono mt-0.5">
                Real-time microcontroller I/O registers, bus signals & sensor streams
              </p>
            </div>
          </div>
        </div>

        {/* Action controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={selectedNode}
            onChange={(e) => setSelectedNode(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono text-slate-900 focus:ring-2 focus:ring-blue-500 focus:bg-white"
          >
            <option value="ESP32-NODE-ALPHA (Guwahati Catchment)">
              ESP32-NODE-ALPHA (Guwahati Catchment)
            </option>
            <option value="ESP32-NODE-BETA (North Levee)">
              ESP32-NODE-BETA (North Levee)
            </option>
            <option value="ESP32-NODE-GAMMA (Bridge Sensor 3)">
              ESP32-NODE-GAMMA (Bridge Sensor 3)
            </option>
          </select>

          <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono">
            <span className="text-slate-500">Poll:</span>
            <select
              value={pollInterval}
              onChange={(e) => setPollInterval(e.target.value)}
              className="bg-transparent font-bold text-slate-900 focus:outline-none"
            >
              <option value="1s">1000ms</option>
              <option value="2s">2000ms</option>
              <option value="5s">5000ms</option>
            </select>
          </div>

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-mono rounded-lg shadow-xs transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <div className="flex justify-between items-center text-slate-500 mb-1">
            <span className="text-xs font-mono uppercase font-semibold">Active GPIOs</span>
            <Cpu className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900">8 / 12</div>
          <span className="text-[11px] text-emerald-600 font-medium">Allocated & Monitored</span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <div className="flex justify-between items-center text-slate-500 mb-1">
            <span className="text-xs font-mono uppercase font-semibold">Rail Voltage</span>
            <Zap className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900">3.31 V</div>
          <span className="text-[11px] text-slate-500 font-medium">±0.02V LDO Stable</span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <div className="flex justify-between items-center text-slate-500 mb-1">
            <span className="text-xs font-mono uppercase font-semibold">LoRa RSSI</span>
            <Radio className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900">-68 dBm</div>
          <span className="text-[11px] text-emerald-600 font-medium">SNR: 9.4dB (Strong Mesh)</span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <div className="flex justify-between items-center text-slate-500 mb-1">
            <span className="text-xs font-mono uppercase font-semibold">Packet Loss</span>
            <Activity className="w-4 h-4 text-red-600" />
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900">0.02%</div>
          <span className="text-[11px] text-emerald-600 font-medium">9,410 Packets Received</span>
        </div>
      </div>

      {/* Interactive Microcontroller Pinout Architecture Diagram */}
      <div className="bg-slate-900 rounded-xl border border-slate-800 p-6 shadow-sm text-white font-mono">
        <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase text-blue-300">
              ESP32-WROOM-32 Pinout & Sensor Bus Topology
            </h3>
            <p className="text-[11px] text-slate-400">
              Click any pin or bus lane to inspect electrical characteristics & raw ADC/Hex values
            </p>
          </div>
          <span className="text-xs bg-slate-800 px-2.5 py-1 rounded-md text-cyan-300 font-mono border border-slate-700">
            Node: 0x4A:F2:91
          </span>
        </div>

        {/* Pin Layout Graphic */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 pt-2">
          {[
            { pin: '4', label: 'GPIO 4', desc: 'DHT11 Temp/Hum', val: '28.5°C / 60%', status: 'ONLINE', color: 'emerald' },
            { pin: '34', label: 'GPIO 34', desc: 'Rain Sensor ADC', val: '3142 ADC (18mm/h)', status: 'ONLINE', color: 'amber' },
            { pin: '5/18', label: 'GPIO 5/18', desc: 'HC-SR04 Ultra', val: '2.8m Peak Surge', status: 'FAULT', color: 'red' },
            { pin: 'I2C', label: 'I2C (21/22)', desc: 'SSD1306 OLED', val: '0x3C Display Ack', status: 'ONLINE', color: 'cyan' },
            { pin: 'UART2', label: 'UART2 (16/17)', desc: 'NEO-6M GPS', val: '26.14°N 91.73°E', status: 'WEAK SIG', color: 'yellow' },
            { pin: 'SPI', label: 'VSPI (18/19/23)', desc: 'SX1276 LoRa', val: '915MHz Mesh Tx', status: 'ONLINE', color: 'blue' }
          ].map((item) => {
            const isSelected = selectedPin === item.pin;
            return (
              <button
                key={item.pin}
                onClick={() => setSelectedPin(item.pin)}
                className={`p-3 rounded-lg border text-left transition-all relative overflow-hidden ${
                  isSelected
                    ? 'bg-slate-800 border-blue-400 ring-2 ring-blue-400/30 shadow-md'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-white">{item.label}</span>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      item.status === 'ONLINE'
                        ? 'bg-emerald-400'
                        : item.status === 'FAULT'
                        ? 'bg-red-500 animate-ping'
                        : 'bg-yellow-400'
                    }`}
                  />
                </div>
                <div className="text-[10px] text-slate-400 truncate">{item.desc}</div>
                <div className="text-[11px] text-cyan-300 font-bold mt-2 truncate">{item.val}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Telemetry Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Table Header Filter & Search */}
        <div className="p-4 md:p-5 border-b border-slate-200 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3 bg-slate-50">
          <div className="flex items-center gap-3">
            <h3 className="font-mono text-sm font-bold uppercase text-slate-900">
              Live Register Stream
            </h3>
            <span className="text-xs font-mono bg-blue-50 border border-blue-200 text-blue-700 px-2 py-0.5 rounded-full font-semibold">
              {filteredRows.length} Nodes Active
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 md:w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Filter sensor, GPIO, value..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-mono focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-1 text-xs font-mono">
              {['ALL', 'ONLINE', 'FAULT', 'WEAK SIG'].map((st) => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    filterStatus === st
                      ? 'bg-slate-900 text-white font-bold'
                      : 'text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100/70 text-slate-600 font-mono text-[11px] uppercase border-b border-slate-200">
                <th className="py-3 px-4">GPIO</th>
                <th className="py-3 px-4">Sensor Component</th>
                <th className="py-3 px-4">Raw Register Value</th>
                <th className="py-3 px-4">Processed Telemetry</th>
                <th className="py-3 px-4">Bus Type</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Last Sync</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono text-xs text-slate-900">
              {filteredRows.map((row) => {
                const isFault = row.status === 'FAULT';
                const isWeak = row.status === 'WEAK SIG';

                return (
                  <tr
                    key={row.id}
                    className={`hover:bg-slate-50/80 transition-colors ${
                      isFault ? 'bg-red-50/40' : ''
                    }`}
                  >
                    <td className="py-3 px-4 font-bold text-slate-900">
                      {row.gpio}
                    </td>
                    <td className="py-3 px-4 font-semibold">
                      {row.sensor}
                    </td>
                    <td className="py-3 px-4 text-slate-500">
                      <code>{row.rawVal}</code>
                    </td>
                    <td className="py-3 px-4 font-bold">
                      <span className={isFault ? 'text-red-600' : 'text-slate-900'}>
                        {row.processed}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded text-[10px] bg-slate-100 border border-slate-200 text-slate-700 uppercase font-bold">
                        {row.type}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {isFault ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200 font-bold text-[10px] pulse-red">
                          <AlertTriangle className="w-3 h-3" />
                          FAULT
                        </span>
                      ) : isWeak ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-bold text-[10px]">
                          <AlertTriangle className="w-3 h-3 text-amber-600" />
                          WEAK SIG
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-[10px]">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          ONLINE
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-500 text-[11px]">
                      {row.lastUpdated}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleSimulatePulse(row)}
                          title="Send test pulse / ping register"
                          className="p-1.5 rounded-md bg-slate-100 hover:bg-slate-900 hover:text-white text-slate-700 transition-colors"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleToggleFault(row)}
                          title={isFault ? 'Reset to Online' : 'Simulate Fault'}
                          className={`p-1.5 rounded-md transition-colors ${
                            isFault
                              ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                              : 'bg-red-50 hover:bg-red-600 hover:text-white text-red-600 border border-red-200'
                          }`}
                        >
                          <Wrench className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
