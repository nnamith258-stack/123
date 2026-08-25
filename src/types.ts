export type ScreenId =
  | 'overview'
  | 'sensors'
  | 'map'
  | 'weather'
  | 'analytics'
  | 'emergency'
  | 'citizen'
  | 'volunteers'
  | 'evacuation'
  | 'triage'
  | 'reports'
  | 'settings';

export interface SensorSummary {
  id: string;
  name: string;
  value: string | number;
  unit?: string;
  status: 'normal' | 'warning' | 'critical';
  statusText: string;
  gpio?: number | string;
  sparkline: number[];
}

export interface TelemetryRow {
  id: string;
  gpio: string;
  sensor: string;
  rawVal: string;
  processed: string;
  status: 'ONLINE' | 'FAULT' | 'WEAK SIG' | 'CALIBRATING';
  type: 'analog' | 'digital' | 'i2c' | 'uart' | 'spi';
  lastUpdated: string;
  valueNumeric: number;
}

export interface SystemLog {
  id: string;
  time: string;
  type: 'critical' | 'warning' | 'normal' | 'info';
  message: string;
  source: string;
}

export interface IncidentTicket {
  id: string;
  title: string;
  priority: 'Critical' | 'High' | 'Serious' | 'Moderate' | 'Resolved';
  status: 'PENDING DISPATCH' | 'IN PROGRESS' | 'EN ROUTE' | 'RESOLVED';
  affectedCount: number;
  waterLevel: string;
  waterTrend: 'Rising' | 'Stable' | 'Falling';
  location: string;
  coordinates: [number, number];
  assignedUnit?: string;
  allocatedResources: string[];
  briefingNotes?: string;
  timestamp: string;
}

export interface MapSector {
  id: string;
  name: string;
  riskLevel: 'Safe' | 'Warning' | 'High Risk';
  waterLevel: string;
  waterStatus: string;
  coordinates: {
    lat: number;
    lng: number;
    elevation: number;
  };
  nearestShelter: {
    name: string;
    distance: string;
    capacity: number;
    occupancy: number;
  };
  polygonPoints: string;
}

export interface ShelterPoint {
  id: string;
  name: string;
  type: 'Shelter' | 'Hospital' | 'Blocked Road' | 'Relief Camp';
  status: 'Open' | 'Crowded' | 'Full' | 'Impassable';
  capacity: number;
  occupancy: number;
  x: number; // percentage on map
  y: number; // percentage on map
  address: string;
  suppliesStatus: 'Adequate' | 'Restocking Needed' | 'Critical';
}

export interface CitizenReport {
  id: string;
  reporterName: string;
  location: string;
  timestamp: string;
  waterDepthCm: number;
  urgency: 'Low' | 'Medium' | 'Urgent' | 'Life Threatening';
  description: string;
  photoUrl?: string;
  verified: boolean;
  upvotes: number;
  status: 'Investigating' | 'Verified' | 'Resolved';
}

export interface WeatherDay {
  day: string;
  date: string;
  tempHigh: number;
  tempLow: number;
  riskLevel: 'Critical' | 'High' | 'Elevated' | 'Low' | 'None';
  condition: string;
  icon: 'thunderstorm' | 'rainy' | 'partly_cloudy_day' | 'cloud' | 'sunny';
  rainProbability: number;
  precipitationMm: number;
}
