import React, { useState, useEffect } from 'react';
import { ScreenId, SensorSummary, TelemetryRow, SystemLog, IncidentTicket, CitizenReport } from './types';
import {
  INITIAL_SENSORS,
  INITIAL_TELEMETRY_ROWS,
  INITIAL_SYSTEM_LOGS,
  INITIAL_INCIDENTS,
  INITIAL_CITIZEN_REPORTS
} from './data/mockData';
import { TopNavBar } from './components/TopNavBar';
import { SideNavBar } from './components/SideNavBar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { SosModal } from './components/SosModal';
import { TriggerAlarmModal } from './components/TriggerAlarmModal';
import { ReportFloodModal } from './components/ReportFloodModal';
import { NotificationsDrawer } from './components/NotificationsDrawer';

// Screen Components
import { DashboardOverviewScreen } from './screens/DashboardOverviewScreen';
import { LiveSensorsScreen } from './screens/LiveSensorsScreen';
import { FloodMapScreen } from './screens/FloodMapScreen';
import { WeatherRadarScreen } from './screens/WeatherRadarScreen';
import { AnalyticsScreen } from './screens/AnalyticsScreen';
import { EmergencyScreen } from './screens/EmergencyScreen';
import { CitizenReportsScreen } from './screens/CitizenReportsScreen';
import { VolunteersScreen } from './screens/VolunteersScreen';
import { EvacuationTriageScreen } from './screens/EvacuationTriageScreen';
import { ReportsSettingsScreen } from './screens/ReportsSettingsScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('overview');
  const [sensors, setSensors] = useState<SensorSummary[]>(INITIAL_SENSORS);
  const [telemetryRows, setTelemetryRows] = useState<TelemetryRow[]>(INITIAL_TELEMETRY_ROWS);
  const [systemLogs, setSystemLogs] = useState<SystemLog[]>(INITIAL_SYSTEM_LOGS);
  const [incidents, setIncidents] = useState<IncidentTicket[]>(INITIAL_INCIDENTS);
  const [citizenReports, setCitizenReports] = useState<CitizenReport[]>(INITIAL_CITIZEN_REPORTS);

  // Modals state
  const [isSosOpen, setIsSosOpen] = useState(false);
  const [isAlarmOpen, setIsAlarmOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  // Real-time subtle telemetry background pulse
  useEffect(() => {
    const interval = setInterval(() => {
      // Small live variance in temperature or rain
      setSensors((prev) =>
        prev.map((s) => {
          if (s.id === 'TEMP_01') {
            const val = (28.2 + Math.random() * 0.4).toFixed(1);
            return { ...s, value: `${val}°C` };
          }
          if (s.id === 'WL_NODE_4') {
            const val = (2.8 + Math.random() * 0.08).toFixed(2);
            return { ...s, value: `${val}m` };
          }
          return s;
        })
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleManualSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      const newLog: SystemLog = {
        id: `log-${Date.now()}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'info',
        source: 'MANUAL_POLL',
        message: 'Manual packet sync completed. 8/8 ESP32 hardware registers refreshed.'
      };
      setSystemLogs([newLog, ...systemLogs]);
    }, 800);
  };

  const handleUpdateTelemetryRow = (id: string, updates: Partial<TelemetryRow>) => {
    setTelemetryRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, ...updates } : row))
    );
  };

  const handleUpdateIncident = (id: string, updates: Partial<IncidentTicket>) => {
    setIncidents((prev) =>
      prev.map((inc) => (inc.id === id ? { ...inc, ...updates } : inc))
    );
  };

  const handleAddCitizenReport = (report: CitizenReport) => {
    setCitizenReports([report, ...citizenReports]);
    const newLog: SystemLog = {
      id: `log-${Date.now()}`,
      time: 'Just now',
      type: 'warning',
      source: 'CITIZEN_DESK',
      message: `New field report submitted from ${report.location}: ${report.waterDepthCm}cm depth (${report.urgency}).`
    };
    setSystemLogs([newLog, ...systemLogs]);
  };

  const handleUpvoteReport = (id: string) => {
    setCitizenReports((prev) =>
      prev.map((r) => (r.id === id ? { ...r, upvotes: r.upvotes + 1 } : r))
    );
  };

  const handleVerifyReport = (id: string) => {
    setCitizenReports((prev) =>
      prev.map((r) => (r.id === id ? { ...r, verified: true, status: 'Verified' } : r))
    );
  };

  const handleConfirmSos = (details: { sector: string; alertLevel: string; broadcastSms: boolean }) => {
    const newIncident: IncidentTicket = {
      id: `INC-${Math.floor(100 + Math.random() * 800)}`,
      title: `Emergency SOS Alert (${details.sector})`,
      priority: 'Critical',
      status: 'IN PROGRESS',
      affectedCount: 150,
      waterLevel: '3.4m',
      waterTrend: 'Rising',
      location: details.sector,
      coordinates: [26.1445, 91.7362],
      assignedUnit: 'NDRF Quick Response 1',
      allocatedResources: ['3 Inflatables', '2 Medics', 'Cell Broadcast'],
      briefingNotes: 'Immediate evacuation required. High siren broadcast active.',
      timestamp: 'Just now'
    };
    setIncidents([newIncident, ...incidents]);

    const newLog: SystemLog = {
      id: `log-${Date.now()}`,
      time: 'Just now',
      type: 'critical',
      source: 'SOS_COMMAND',
      message: `SYSTEM-WIDE SOS BROADCAST SENT TO ${details.sector}. Sirens & cell alert sirens engaged.`
    };
    setSystemLogs([newLog, ...systemLogs]);
  };

  const renderActiveScreen = () => {
    switch (currentScreen) {
      case 'overview':
        return (
          <DashboardOverviewScreen
            sensors={sensors}
            logs={systemLogs}
            onNavigate={setCurrentScreen}
            onOpenSos={() => setIsSosOpen(true)}
            onOpenReportModal={() => setIsReportOpen(true)}
          />
        );
      case 'sensors':
        return (
          <LiveSensorsScreen
            telemetryRows={telemetryRows}
            onUpdateRow={handleUpdateTelemetryRow}
          />
        );
      case 'map':
        return (
          <FloodMapScreen
            onNavigate={setCurrentScreen}
            onOpenSos={() => setIsSosOpen(true)}
          />
        );
      case 'weather':
        return <WeatherRadarScreen />;
      case 'analytics':
        return <AnalyticsScreen />;
      case 'emergency':
        return (
          <EmergencyScreen
            incidents={incidents}
            onUpdateIncident={handleUpdateIncident}
            onOpenSos={() => setIsSosOpen(true)}
          />
        );
      case 'citizen':
        return (
          <CitizenReportsScreen
            reports={citizenReports}
            onUpvote={handleUpvoteReport}
            onOpenReportModal={() => setIsReportOpen(true)}
            onVerifyReport={handleVerifyReport}
          />
        );
      case 'volunteers':
        return <VolunteersScreen />;
      case 'evacuation':
      case 'triage':
        return <EvacuationTriageScreen />;
      case 'reports':
      case 'settings':
        return <ReportsSettingsScreen />;
      default:
        return (
          <DashboardOverviewScreen
            sensors={sensors}
            logs={systemLogs}
            onNavigate={setCurrentScreen}
            onOpenSos={() => setIsSosOpen(true)}
            onOpenReportModal={() => setIsReportOpen(true)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col antialiased">
      {/* Fixed Top Bar */}
      <TopNavBar
        currentScreen={currentScreen}
        onNavigate={setCurrentScreen}
        onOpenSos={() => setIsSosOpen(true)}
        onOpenReportModal={() => setIsReportOpen(true)}
        isSyncing={isSyncing}
        onManualSync={handleManualSync}
        unreadCount={systemLogs.filter((l) => l.type === 'critical').length}
        onToggleNotifications={() => setIsNotificationsOpen(!isNotificationsOpen)}
      />

      {/* Main Layout Container */}
      <div className="flex flex-1 pt-16">
        {/* Left Sidebar Navigation (Desktop) */}
        <SideNavBar
          currentScreen={currentScreen}
          onNavigate={setCurrentScreen}
          onTriggerAlarm={() => setIsAlarmOpen(true)}
        />

        {/* Dynamic Screen Content Body */}
        <main className="flex-1 md:pl-64 p-4 md:p-8 pb-24 md:pb-12 overflow-x-hidden">
          {renderActiveScreen()}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav
        currentScreen={currentScreen}
        onNavigate={setCurrentScreen}
        onOpenSos={() => setIsSosOpen(true)}
      />

      {/* Interactive Global Modals */}
      <SosModal
        isOpen={isSosOpen}
        onClose={() => setIsSosOpen(false)}
        onConfirmSos={handleConfirmSos}
      />

      <TriggerAlarmModal
        isOpen={isAlarmOpen}
        onClose={() => setIsAlarmOpen(false)}
      />

      <ReportFloodModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        onSubmitReport={handleAddCitizenReport}
      />

      <NotificationsDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        logs={systemLogs}
        onClearLogs={() => setSystemLogs([])}
      />
    </div>
  );
}
