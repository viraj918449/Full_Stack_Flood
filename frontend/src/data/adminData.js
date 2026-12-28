export const INITIAL_ALERTS = [
  {
    id: 'ALT-904',
    district: 'Matale (Mahaweli Upper)',
    severity: 'Critical Evacuation',
    channels: ['SMS', 'Cell Broadcast', 'Portal Banner', 'Sirens'],
    message: 'Sudu Ganga exceeded 6.50m Danger Mark. Immediate evacuation for Matale low-lying wards.',
    issued: '19:15 +05:30',
    active: true,
  },
  {
    id: 'ALT-903',
    district: 'Ratnapura (Kalu Ganga Valley)',
    severity: 'Critical Evacuation',
    channels: ['SMS', 'Cell Broadcast', 'Portal Banner'],
    message: 'Kalu Ganga at Muagama reached 10.15m. Move to Seevali Central College highland shelter.',
    issued: '18:48 +05:30',
    active: true,
  },
  {
    id: 'ALT-902',
    district: 'Kandy (Peradeniya / Getambe)',
    severity: 'Warning',
    channels: ['SMS', 'Portal Banner'],
    message: 'Mahaweli River rising (+0.38m/hr) at Peradeniya. Getambe & Katugastota residents prepare to evacuate.',
    issued: '18:20 +05:30',
    active: true,
  },
];

export const INITIAL_GAUGES = [
  { id: 'MT-01', river: 'Sudu Ganga — Matale Town', district: 'Matale', level: 6.84, rate: 0.42, watch: 4.2, warning: 5.5, danger: 6.5, battery: 96, signal: '-64 dBm', maintenance: false },
  { id: 'MT-02', river: 'Hulu Ganga — Bambarella', district: 'Matale', level: 4.85, rate: 0.24, watch: 3.8, warning: 4.6, danger: 5.6, battery: 91, signal: '-71 dBm', maintenance: false },
  { id: 'KD-01', river: 'Mahaweli — Peradeniya', district: 'Kandy', level: 7.42, rate: 0.38, watch: 5.0, warning: 6.2, danger: 7.2, battery: 98, signal: '-60 dBm', maintenance: false },
  { id: 'KD-02', river: 'Pinga Oya — Katugastota', district: 'Kandy', level: 5.9, rate: 0.22, watch: 4.2, warning: 5.4, danger: 6.4, battery: 88, signal: '-69 dBm', maintenance: false },
  { id: 'CB-01', river: 'Kelani — Nagalagam Street', district: 'Colombo', level: 5.85, rate: 0.18, watch: 4.5, warning: 5.5, danger: 6.5, battery: 99, signal: '-55 dBm', maintenance: false },
  { id: 'CB-02', river: 'Kelani — Hanwella Bridge', district: 'Colombo', level: 7.9, rate: 0.15, watch: 6.5, warning: 8.0, danger: 9.5, battery: 84, signal: '-68 dBm', maintenance: false },
  { id: 'RT-01', river: 'Kalu Ganga — Ratnapura Town', district: 'Ratnapura', level: 10.15, rate: 0.48, watch: 7.5, warning: 8.8, danger: 9.8, battery: 94, signal: '-66 dBm', maintenance: false },
  { id: 'RT-02', river: 'Kalu Ganga — Ellagawa', district: 'Ratnapura', level: 8.2, rate: 0.12, watch: 8.5, warning: 10.0, danger: 11.2, battery: 41, signal: 'MAINT', maintenance: true },
];

export const INITIAL_REPORTS = [
  { id: 'REP-412', type: 'Submerged Arterial Road', location: 'A9 Highway — Sudu Ganga Bridge Approach', district: 'Matale', time: '4 mins ago', credibility: 94, photoTag: 'IMG_20261213_1938.jpg • GPS Verified', description: 'Water depth ~0.9m across both lanes. Small vehicles stalled; heavy trucks turning back.', status: 'Pending' },
  { id: 'REP-411', type: 'Trapped Residents / Medical', location: 'Getambe Riverside Lane, House #42', district: 'Kandy', time: '11 mins ago', credibility: 91, photoTag: 'Audio + GPS Pin • Caller Verified', description: 'Elderly couple on upper floor surrounded by fast-flowing backwater (1.2m). Boat extraction requested.', status: 'Pending' },
  { id: 'REP-410', type: 'Embankment Landslide Slip', location: 'Ukuwela – Rattota Highland Road (Km 4)', district: 'Matale', time: '19 mins ago', credibility: 87, photoTag: 'IMG_20261213_1922.jpg • GPS Verified', description: 'Mud and boulders blocking single lane with muddy water seepage from upper slope.', status: 'Pending' },
  { id: 'REP-409', type: 'Overflowing Storm Canal', location: 'Wellampitiya Main Junction', district: 'Colombo', time: '26 mins ago', credibility: 82, photoTag: 'GPS Pin • 3 Corroborating Reports', description: 'Canal backflow flooding junction up to 0.45m; traffic moving slowly.', status: 'Pending' },
];

export const INITIAL_SHELTERS = [
  { id: 'SH-01', name: "St. Thomas' College Main Hall", district: 'Matale', occupied: 185, capacity: 250, status: 'Open', supplies: { Water: false, Medical: false, Food: false, Boats: true } },
  { id: 'SH-02', name: 'Aluvihare Maha Vidyalaya', district: 'Matale', occupied: 225, capacity: 240, status: 'Near Full', supplies: { Water: true, Medical: false, Food: true, Boats: false } },
  { id: 'SH-03', name: 'Kingswood College Highland Hall', district: 'Kandy', occupied: 210, capacity: 300, status: 'Open', supplies: { Water: false, Medical: true, Food: false, Boats: false } },
  { id: 'SH-04', name: 'University of Peradeniya Gym', district: 'Kandy', occupied: 145, capacity: 350, status: 'Open', supplies: { Water: false, Medical: false, Food: false, Boats: false } },
  { id: 'SH-05', name: 'Terence N. de Silva Vidyalaya', district: 'Colombo', occupied: 150, capacity: 250, status: 'Open', supplies: { Water: false, Medical: false, Food: true, Boats: false } },
  { id: 'SH-06', name: 'Seevali Central College (New Town)', district: 'Ratnapura', occupied: 260, capacity: 320, status: 'Near Full', supplies: { Water: true, Medical: true, Food: false, Boats: true } },
];

export const INITIAL_GIS_POLYGONS = [
  { id: 'POLY-1', name: 'Matale Lowland Sector', level: 'Critical', d: 'M 280 185 Q 360 165, 430 220 T 385 305 Q 305 290, 280 185 Z' },
  { id: 'POLY-2', name: 'Ukuwela Valley Floodplain', level: 'Warning', d: 'M 410 275 Q 505 255, 570 325 T 515 395 Q 430 370, 410 275 Z' },
  { id: 'POLY-3', name: 'Aluvihare Foothill Buffer', level: 'Watch', d: 'M 180 110 Q 260 95, 300 165 T 225 205 Q 170 175, 180 110 Z' },
];

export const INITIAL_GIS_MARKERS = [
  { id: 'MK-1', type: 'road', label: 'A9 Sudu Ganga Bridge Closed', x: 382, y: 245 },
  { id: 'MK-2', type: 'boat', label: 'Navy SAR Boat Unit #02', x: 335, y: 215 },
];

export const INITIAL_AUDIT_LOGS = [
  { time: '19:35:12 +05:30', officer: 'EOC-04', action: 'TELEMETRY THRESHOLD ALERT', detail: 'Sudu Ganga (MT-01) crossed 6.80m (+0.30m over Danger Mark). Automatic Siren arming prompt triggered.' },
  { time: '19:15:04 +05:30', officer: 'EOC-04', action: 'BROADCAST DISPATCHED', detail: 'Issued Critical Evacuation alert ALT-904 to Matale (Mahaweli Upper) via SMS, Cell Broadcast & Sirens.' },
  { time: '18:52:40 +05:30', officer: 'EOC-02', action: 'SHELTER SUPPLY FLAG', detail: 'Flagged Water & Boat staging requirement at Seevali Central College (Ratnapura).' },
  { time: '18:48:19 +05:30', officer: 'EOC-02', action: 'BROADCAST DISPATCHED', detail: 'Issued Critical Evacuation alert ALT-903 to Ratnapura (Kalu Ganga Valley).' },
  { time: '18:30:00 +05:30', officer: 'SYS-AUTO', action: 'SENSOR MAINTENANCE', detail: 'Station RT-02 (Ellagawa) placed into calibration mode due to low battery voltage (41%).' },
  { time: '18:20:11 +05:30', officer: 'EOC-04', action: 'BROADCAST DISPATCHED', detail: 'Issued Flood Warning ALT-902 for Kandy (Peradeniya / Getambe).' },
];

export const INITIAL_USERS = [
  {
    id: 'USR-001',
    name: 'Cmdr. R. Wickramasinghe',
    email: 'r.wickramasinghe@dmc.gov.lk',
    role: 'Admin',
    district: 'Matale',
    status: 'Active',
    lastLogin: '2 mins ago',
  },
  {
    id: 'USR-002',
    name: 'N. Perera',
    email: 'n.perera@dmc.gov.lk',
    role: 'Duty Officer',
    district: 'Kandy',
    status: 'Active',
    lastLogin: '14 mins ago',
  },
  {
    id: 'USR-003',
    name: 'S. Jayawardena',
    email: 's.jayawardena@irrigation.gov.lk',
    role: 'Duty Officer',
    district: 'Ratnapura',
    status: 'Active',
    lastLogin: '1 hr ago',
  },
  {
    id: 'USR-004',
    name: 'K. Bandara',
    email: 'k.bandara@gangaalert.lk',
    role: 'Field Warden',
    district: 'Matale',
    status: 'Active',
    lastLogin: '3 hrs ago',
  },
  {
    id: 'USR-005',
    name: 'D. Silva',
    email: 'd.silva@gmail.com',
    role: 'Citizen',
    district: 'Colombo',
    status: 'Suspended',
    lastLogin: '2 days ago',
  },
  {
    id: 'USR-006',
    name: 'A. Fernando',
    email: 'a.fernando@gmail.com',
    role: 'Citizen',
    district: 'Kandy',
    status: 'Pending',
    lastLogin: 'Never',
  },
];

export const computeGaugeStatus = (g) => {
  if (g.maintenance) return 'Maintenance';
  if (g.level >= g.danger) return 'Critical';
  if (g.level >= g.warning) return 'Warning';
  if (g.level >= g.watch) return 'Watch';
  return 'Normal';
};