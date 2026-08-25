import {
  SensorSummary,
  TelemetryRow,
  SystemLog,
  IncidentTicket,
  MapSector,
  ShelterPoint,
  CitizenReport,
  WeatherDay
} from '../types';

export const INITIAL_SENSORS: SensorSummary[] = [
  {
    id: 'TEMP_01',
    name: 'Temperature Sensor',
    value: '28.4°C',
    status: 'normal',
    statusText: 'Normal',
    gpio: 4,
    sparkline: [27.8, 28.0, 28.2, 28.5, 28.3, 28.4, 28.4]
  },
  {
    id: 'HUMID_02',
    name: 'Humidity Sensor',
    value: '86%',
    status: 'critical',
    statusText: 'High Risk',
    gpio: 4,
    sparkline: [65, 70, 76, 80, 83, 85, 86]
  },
  {
    id: 'RAIN_01',
    name: 'Rain Gauge',
    value: 'Heavy Rain',
    status: 'warning',
    statusText: 'Warning (15mm/h)',
    gpio: 34,
    sparkline: [2, 5, 8, 12, 16, 18, 22]
  },
  {
    id: 'WL_NODE_4',
    name: 'Water Level Sensor',
    value: '2.8m',
    status: 'critical',
    statusText: 'CRITICAL (Rising)',
    gpio: '5/18',
    sparkline: [1.2, 1.4, 1.8, 2.1, 2.4, 2.6, 2.8]
  }
];

export const INITIAL_TELEMETRY_ROWS: TelemetryRow[] = [
  {
    id: 'row-1',
    gpio: '4',
    sensor: 'DHT11 Temp/Hum',
    rawVal: '0x2A 0x3C',
    processed: '28.5°C / 60%',
    status: 'ONLINE',
    type: 'digital',
    lastUpdated: '12s ago',
    valueNumeric: 28.5
  },
  {
    id: 'row-2',
    gpio: '34',
    sensor: 'Rain Gauge (ADC)',
    rawVal: '3142',
    processed: 'Heavy (2.4mm/h)',
    status: 'ONLINE',
    type: 'analog',
    lastUpdated: '4s ago',
    valueNumeric: 3142
  },
  {
    id: 'row-3',
    gpio: '5/18',
    sensor: 'HC-SR04 Ultra (Water Level)',
    rawVal: 'TIMEOUT',
    processed: '2.8m Peak Surge',
    status: 'FAULT',
    type: 'digital',
    lastUpdated: '1m ago',
    valueNumeric: 2.8
  },
  {
    id: 'row-4',
    gpio: 'I2C (21/22)',
    sensor: 'OLED Display (SSD1306)',
    rawVal: 'ACK (0x3C)',
    processed: 'Rendered & Active',
    status: 'ONLINE',
    type: 'i2c',
    lastUpdated: '1s ago',
    valueNumeric: 1
  },
  {
    id: 'row-5',
    gpio: 'UART2',
    sensor: 'NEO-6M GPS Module',
    rawVal: '$GPRMC,084210...',
    processed: '26.1445° N, 91.7362° E',
    status: 'WEAK SIG',
    type: 'uart',
    lastUpdated: '8s ago',
    valueNumeric: 12
  },
  {
    id: 'row-6',
    gpio: 'SPI (VSPI)',
    sensor: 'SX1276 LoRa Transceiver',
    rawVal: 'RSSI -85dBm SNR 9.2',
    processed: 'Mesh Tx/Rx OK (915MHz)',
    status: 'ONLINE',
    type: 'spi',
    lastUpdated: '3s ago',
    valueNumeric: 85
  },
  {
    id: 'row-7',
    gpio: '32',
    sensor: 'Soil Moisture Capacitive',
    rawVal: '1840',
    processed: '88% Saturation',
    status: 'ONLINE',
    type: 'analog',
    lastUpdated: '15s ago',
    valueNumeric: 88
  },
  {
    id: 'row-8',
    gpio: '33',
    sensor: 'Turbidity Sensor (Optic)',
    rawVal: '2.1V',
    processed: 'High Silt (420 NTU)',
    status: 'ONLINE',
    type: 'analog',
    lastUpdated: '30s ago',
    valueNumeric: 420
  }
];

export const INITIAL_SYSTEM_LOGS: SystemLog[] = [
  {
    id: 'log-1',
    time: '10:42',
    type: 'critical',
    source: 'GPIO 34 / WL_4',
    message: 'Sensor GPIO 34 detected surge (WL_4). Water reached 2.8m breach line.'
  },
  {
    id: 'log-2',
    time: '10:38',
    type: 'warning',
    source: 'RAIN_01',
    message: 'Rainfall intensity crossed alert threshold (15mm/h).'
  },
  {
    id: 'log-3',
    time: '10:30',
    type: 'normal',
    source: 'SYS_DIAG',
    message: 'System diagnostic complete. LoRa mesh node sync confirmed.'
  },
  {
    id: 'log-4',
    time: '10:15',
    type: 'info',
    source: 'NOAA_SYNC',
    message: 'Monsoon satellite imagery fetched. Cloud deck thickness: 12km.'
  },
  {
    id: 'log-5',
    time: '09:50',
    type: 'warning',
    source: 'BATTERY_04',
    message: 'Solar backup charging degraded due to heavy overcast (22% capacity).'
  }
];

export const INITIAL_INCIDENTS: IncidentTicket[] = [
  {
    id: 'INC-094',
    title: 'Sector 7 Evacuation',
    priority: 'Critical',
    status: 'PENDING DISPATCH',
    affectedCount: 42,
    waterLevel: '3.2m',
    waterTrend: 'Rising',
    location: 'Sector 7 Riverfront East / Ward 14',
    coordinates: [29.7604, -95.3698],
    assignedUnit: 'Water Rescue Team Alpha',
    allocatedResources: ['2 Boats', '1 Medic', '1 Drone Unit'],
    briefingNotes: 'Rapid water ingress near primary levee bend. 14 elderly citizens require immediate lift.',
    timestamp: '8 mins ago'
  },
  {
    id: 'INC-093',
    title: 'Bridge Road Blocked',
    priority: 'High',
    status: 'IN PROGRESS',
    affectedCount: 18,
    waterLevel: '1.4m',
    waterTrend: 'Rising',
    location: 'North Causeway Span 3',
    coordinates: [29.7650, -95.3580],
    assignedUnit: 'Eng-Unit 4',
    allocatedResources: ['1 Heavy Tow', 'Traffic Detour Flares'],
    briefingNotes: 'Debris caught under bridge supports causing localized back-flooding over roadways.',
    timestamp: '24 mins ago'
  },
  {
    id: 'INC-092',
    title: 'Riverbank Breach Node 2',
    priority: 'Serious',
    status: 'EN ROUTE',
    affectedCount: 65,
    waterLevel: '2.6m',
    waterTrend: 'Stable',
    location: 'Brahmaputra Embankment Km 42',
    coordinates: [29.7520, -95.3810],
    assignedUnit: 'NDRF Quick Response 2',
    allocatedResources: ['4 Sandbag Deployers', '2 Heavy Pumps'],
    briefingNotes: 'Reinforcing secondary dyke. Sandbag supply truck en route from regional depot.',
    timestamp: '45 mins ago'
  },
  {
    id: 'INC-091',
    title: 'Community Clinic Power Outage',
    priority: 'Moderate',
    status: 'RESOLVED',
    affectedCount: 12,
    waterLevel: '0.8m',
    waterTrend: 'Falling',
    location: 'South District Health Clinic',
    coordinates: [29.7410, -95.3620],
    assignedUnit: 'Utility Crew Bravo',
    allocatedResources: ['1 Generator Truck'],
    briefingNotes: 'Backup generator switched on, cold storage vaccine units protected.',
    timestamp: '2 hours ago'
  }
];

export const MAP_SECTORS: MapSector[] = [
  {
    id: 'sector-7g',
    name: 'Sector 7G Node',
    riskLevel: 'High Risk',
    waterLevel: '3.2m',
    waterStatus: 'Critical (Rising)',
    coordinates: {
      lat: 29.7604,
      lng: -95.3698,
      elevation: 14
    },
    nearestShelter: {
      name: 'Central High School',
      distance: '1.2 mi away',
      capacity: 500,
      occupancy: 420
    },
    polygonPoints: '420,180 580,140 640,290 470,360'
  },
  {
    id: 'sector-4',
    name: 'Sector 4 River Basin',
    riskLevel: 'High Risk',
    waterLevel: '2.8m',
    waterStatus: 'Critical (Rising)',
    coordinates: {
      lat: 29.7712,
      lng: -95.3854,
      elevation: 11
    },
    nearestShelter: {
      name: 'Municipal Sports Complex',
      distance: '0.8 mi away',
      capacity: 800,
      occupancy: 310
    },
    polygonPoints: '260,110 390,90 430,220 300,240'
  },
  {
    id: 'sector-2',
    name: 'Sector 2 Lowlands',
    riskLevel: 'Warning',
    waterLevel: '1.7m',
    waterStatus: 'Elevated (Slow Rise)',
    coordinates: {
      lat: 29.7431,
      lng: -95.3521,
      elevation: 22
    },
    nearestShelter: {
      name: 'East District Community Hall',
      distance: '1.9 mi away',
      capacity: 350,
      occupancy: 180
    },
    polygonPoints: '560,340 710,310 760,450 600,480'
  },
  {
    id: 'sector-9',
    name: 'Sector 9 High Ridge',
    riskLevel: 'Safe',
    waterLevel: '0.4m',
    waterStatus: 'Normal Baseline',
    coordinates: {
      lat: 29.7890,
      lng: -95.3310,
      elevation: 48
    },
    nearestShelter: {
      name: 'Ridgeview Academy',
      distance: '0.5 mi away',
      capacity: 600,
      occupancy: 75
    },
    polygonPoints: '120,320 250,290 280,410 150,440'
  }
];

export const SHELTER_POINTS: ShelterPoint[] = [
  {
    id: 'shelter-1',
    name: 'Central High School Shelter',
    type: 'Shelter',
    status: 'Crowded',
    capacity: 500,
    occupancy: 420,
    x: 35,
    y: 42,
    address: '104 Riverview Rd, Sector 7',
    suppliesStatus: 'Restocking Needed'
  },
  {
    id: 'shelter-2',
    name: 'Municipal Sports Complex',
    type: 'Shelter',
    status: 'Open',
    capacity: 800,
    occupancy: 310,
    x: 62,
    y: 28,
    address: '45 Stadium Blvd, North Sector',
    suppliesStatus: 'Adequate'
  },
  {
    id: 'hospital-1',
    name: 'City General Emergency Hospital',
    type: 'Hospital',
    status: 'Open',
    capacity: 250,
    occupancy: 210,
    x: 74,
    y: 58,
    address: '12 Medical Square',
    suppliesStatus: 'Adequate'
  },
  {
    id: 'hospital-2',
    name: 'RSUP St. Jude Trauma Unit',
    type: 'Hospital',
    status: 'Open',
    capacity: 180,
    occupancy: 165,
    x: 22,
    y: 65,
    address: '88 West Park Ave',
    suppliesStatus: 'Critical'
  },
  {
    id: 'road-1',
    name: 'North Causeway Span 3 (Submerged)',
    type: 'Blocked Road',
    status: 'Impassable',
    capacity: 0,
    occupancy: 0,
    x: 48,
    y: 35,
    address: 'Highway 31 km 14',
    suppliesStatus: 'Critical'
  },
  {
    id: 'road-2',
    name: 'Underpass at 5th Avenue (1.8m water)',
    type: 'Blocked Road',
    status: 'Impassable',
    capacity: 0,
    occupancy: 0,
    x: 58,
    y: 72,
    address: '5th Ave & Industrial Way',
    suppliesStatus: 'Critical'
  }
];

export const FORECAST_DAYS: WeatherDay[] = [
  {
    day: 'TODAY',
    date: '25 Aug',
    tempHigh: 28,
    tempLow: 24,
    riskLevel: 'Critical',
    condition: 'Heavy Monsoon Storm',
    icon: 'thunderstorm',
    rainProbability: 95,
    precipitationMm: 165
  },
  {
    day: 'MON',
    date: '26 Aug',
    tempHigh: 26,
    tempLow: 23,
    riskLevel: 'High',
    condition: 'Continuous Torrential Rain',
    icon: 'rainy',
    rainProbability: 88,
    precipitationMm: 110
  },
  {
    day: 'TUE',
    date: '27 Aug',
    tempHigh: 27,
    tempLow: 23,
    riskLevel: 'Elevated',
    condition: 'Intermittent Heavy Showers',
    icon: 'rainy',
    rainProbability: 75,
    precipitationMm: 65
  },
  {
    day: 'WED',
    date: '28 Aug',
    tempHigh: 29,
    tempLow: 24,
    riskLevel: 'Low',
    condition: 'Scattered Showers',
    icon: 'partly_cloudy_day',
    rainProbability: 40,
    precipitationMm: 18
  },
  {
    day: 'THU',
    date: '29 Aug',
    tempHigh: 30,
    tempLow: 25,
    riskLevel: 'Low',
    condition: 'Cloudy with Light Drizzle',
    icon: 'cloud',
    rainProbability: 25,
    precipitationMm: 6
  },
  {
    day: 'FRI',
    date: '30 Aug',
    tempHigh: 32,
    tempLow: 26,
    riskLevel: 'None',
    condition: 'Clear and Humid',
    icon: 'sunny',
    rainProbability: 10,
    precipitationMm: 0
  },
  {
    day: 'SAT',
    date: '31 Aug',
    tempHigh: 33,
    tempLow: 27,
    riskLevel: 'None',
    condition: 'Sunny / Receding Waters',
    icon: 'sunny',
    rainProbability: 5,
    precipitationMm: 0
  }
];

export const INITIAL_CITIZEN_REPORTS: CitizenReport[] = [
  {
    id: 'CR-402',
    reporterName: 'Ananya Sharma',
    location: 'Sector 7, Near Kali Mandir Ghat',
    timestamp: '14 mins ago',
    waterDepthCm: 110,
    urgency: 'Urgent',
    description: 'Ground floors inundated up to chest level. 4 families on the terrace need boat pickup before dark.',
    verified: true,
    upvotes: 38,
    status: 'Verified'
  },
  {
    id: 'CR-401',
    reporterName: 'Rahul Deka',
    location: 'Ulubari Flyover Approach',
    timestamp: '32 mins ago',
    waterDepthCm: 75,
    urgency: 'Medium',
    description: 'Two auto-rickshaws stalled, drain lid dislodged creating hazardous underwater vortex.',
    verified: true,
    upvotes: 24,
    status: 'Investigating'
  },
  {
    id: 'CR-400',
    reporterName: 'Bikramjit Baruah',
    location: 'Beltola Tiniali Market Road',
    timestamp: '1 hour ago',
    waterDepthCm: 45,
    urgency: 'Low',
    description: 'Water receding slowly after pump activation, road mud slick caution advised.',
    verified: false,
    upvotes: 12,
    status: 'Investigating'
  }
];
