import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import './PublicDashboard.css';

const REGIONS_DATA = {
  matale: {
    title: 'Matale & Upper Mahaweli Basin',
    bannerSeverity: 'SEVERE FLOOD WARNING',
    bannerText: 'Mahaweli River Basin (Matale – Kandy Corridor) — Water levels rising rapidly (+0.42m/hr). Move to higher ground immediately.',
    defaultGaugeId: 'MT-01',
    gauges: [
      {
        id: 'MT-01',
        name: 'Sudu Ganga — Matale Town',
        basin: 'Upper Mahaweli Catchment • Soil Saturation 94%',
        level: 6.84,
        watch: 4.2,
        warning: 5.5,
        danger: 6.5,
        trend: '+0.42 m/hr ↑',
        status: 'severe',
        rain3h: '68.4 mm',
        flow: '1,420 m³/s',
        peak: '7.35m (22:00)',
        x: 335,
        y: 222,
        history: [4.1, 4.3, 4.5, 4.8, 5.1, 5.4, 5.7, 6.0, 6.25, 6.48, 6.66, 6.84],
        forecast: [7.02, 7.18, 7.3, 7.35, 7.28, 7.15, 6.98, 6.8, 6.62, 6.45, 6.3, 6.15],
        rainBars: [8, 12, 14, 18, 22, 26, 24, 21, 19, 16, 14, 10, 8, 6, 5, 4, 3, 2, 2, 1, 1, 0, 0, 0],
      },
      {
        id: 'MT-02',
        name: 'Kalu Ganga — Laggala Bridge',
        basin: 'Knuckles Eastern Slope • High Runoff',
        level: 5.65,
        watch: 4.0,
        warning: 5.2,
        danger: 6.2,
        trend: '+0.28 m/hr ↑',
        status: 'warning',
        rain3h: '54.0 mm',
        flow: '890 m³/s',
        peak: '6.10m (23:00)',
        x: 525,
        y: 120,
        history: [3.4, 3.6, 3.8, 4.0, 4.2, 4.5, 4.7, 4.9, 5.1, 5.3, 5.48, 5.65],
        forecast: [5.8, 5.95, 6.05, 6.1, 6.05, 5.95, 5.82, 5.68, 5.52, 5.38, 5.25, 5.1],
        rainBars: [5, 7, 10, 12, 16, 19, 18, 15, 14, 12, 10, 8, 6, 5, 4, 3, 2, 2, 1, 1, 0, 0, 0, 0],
      },
      {
        id: 'MT-03',
        name: 'Nalanda Oya — Reservoir Spill',
        basin: 'Controlled Spillway Gate #2 Open',
        level: 4.45,
        watch: 4.1,
        warning: 5.0,
        danger: 6.0,
        trend: '+0.11 m/hr ↑',
        status: 'watch',
        rain3h: '32.5 mm',
        flow: '410 m³/s',
        peak: '4.75m (21:30)',
        x: 205,
        y: 125,
        history: [3.2, 3.3, 3.4, 3.5, 3.6, 3.75, 3.9, 4.05, 4.15, 4.25, 4.35, 4.45],
        forecast: [4.55, 4.65, 4.72, 4.75, 4.7, 4.62, 4.54, 4.45, 4.36, 4.28, 4.2, 4.12],
        rainBars: [3, 4, 6, 8, 10, 12, 11, 10, 9, 8, 6, 5, 4, 3, 2, 2, 1, 1, 0, 0, 0, 0, 0, 0],
      },
      {
        id: 'MT-04',
        name: 'Amban Ganga — Elahera Weir',
        basin: 'Downstream Eastern Plain',
        level: 3.1,
        watch: 4.5,
        warning: 5.8,
        danger: 6.8,
        trend: '+0.04 m/hr →',
        status: 'safe',
        rain3h: '18.2 mm',
        flow: '310 m³/s',
        peak: '3.45m (01:00)',
        x: 645,
        y: 395,
        history: [2.7, 2.72, 2.75, 2.78, 2.82, 2.86, 2.9, 2.94, 2.98, 3.02, 3.06, 3.1],
        forecast: [3.16, 3.22, 3.28, 3.35, 3.41, 3.45, 3.42, 3.38, 3.32, 3.26, 3.2, 3.15],
        rainBars: [2, 2, 3, 4, 5, 6, 6, 5, 4, 4, 3, 2, 2, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0],
      },
    ],
    zones: [
      { id: 'Z1', name: 'Matale Lowland Commercial Sector', level: 'severe', d: 'M 270 185 Q 345 165, 410 215 T 370 295 Q 300 285, 270 185 Z', desc: 'Immediate evacuation ordered. Deep water (1.2m–1.8m) on low-lying streets.' },
      { id: 'Z2', name: 'Ukuwela Valley Floodplain', level: 'warning', d: 'M 380 270 Q 470 250, 535 315 T 485 385 Q 405 360, 380 270 Z', desc: 'Water encroaching residential access roads. Prepare for imminent evacuation.' },
      { id: 'Z3', name: 'Aluvihare Foothill Buffer', level: 'watch', d: 'M 185 110 Q 260 95, 295 160 T 225 200 Q 175 170, 185 110 Z', desc: 'Elevated runoff from hill streams. Monitor alerts closely.' },
    ],
    roads: [
      { id: 'R1', name: 'A9 Highway — Sudu Ganga Bridge', status: 'SUBMERGED (0.9m)', x: 368, y: 245, altRoute: 'Use Rattota – Kaikawala Highland Bypass' },
      { id: 'R2', name: 'Matale – Ukuwela Old Road', status: 'LANDSLIDE & WATER', x: 435, y: 315, altRoute: 'Divert via Wariyapola High Road' },
    ],
    shelters: [
      { id: 'S1', name: "St. Thomas' College Main Hall", distance: '1.4 km', elevation: '+42m above river', used: 185, capacity: 250, status: 'Open', facilities: ['Medical Team', 'Clean Water', 'Power'], x: 265, y: 295, routeSteps: ['Head West on King Street away from Sudu Ganga', 'Turn right onto Trincomalee Upper Road (+28m incline)', "Arrive at St. Thomas' College Main Gate (Elevated Campus)"] },
      { id: 'S2', name: 'Christ Church College Auditorium', distance: '2.1 km', elevation: '+55m above river', used: 110, capacity: 200, status: 'Open', facilities: ['Dry Rations', 'Wheelchair Access'], x: 430, y: 165, routeSteps: ['Take Mandandawela Highland Road Northbound', 'Cross Upper Railway Overpass', 'Enter Christ Church College Assembly Complex'] },
      { id: 'S3', name: 'Aluvihare Maha Vidyalaya', distance: '3.6 km', elevation: '+68m above river', used: 225, capacity: 240, status: 'Near Full', facilities: ['Medical Team', 'Infant Care'], x: 165, y: 180, routeSteps: ['Follow A9 North toward Dambulla past Aluvihare Temple', 'Turn left at Rock Temple Highland Access', 'Report to DMC Registration Desk at Main Block'] },
      { id: 'S4', name: 'Rattota Community Relief Center', distance: '4.8 km', elevation: '+85m above river', used: 65, capacity: 180, status: 'Open', facilities: ['Pet Friendly', 'Power', 'Clean Water'], x: 560, y: 245, routeSteps: ['Take Rattota Road Eastbound uphill', 'Follow green DMC evacuation signs to Community Complex'] },
    ],
  },
  kandy: {
    title: 'Kandy District — Peradeniya & Getambe',
    bannerSeverity: 'SEVERE FLOOD WARNING',
    bannerText: 'Mahaweli River at Peradeniya Gauge has exceeded Danger Level (7.40m). Getambe & Katugastota low-lying residents evacuate now.',
    defaultGaugeId: 'KD-01',
    gauges: [
      {
        id: 'KD-01',
        name: 'Mahaweli — Peradeniya Bridge',
        basin: 'Central Mahaweli Gorge • Rapid Inflow',
        level: 7.42,
        watch: 5.0,
        warning: 6.2,
        danger: 7.2,
        trend: '+0.38 m/hr ↑',
        status: 'severe',
        rain3h: '74.0 mm',
        flow: '1,890 m³/s',
        peak: '7.85m (22:30)',
        x: 340,
        y: 235,
        history: [4.8, 5.0, 5.2, 5.5, 5.8, 6.1, 6.4, 6.7, 6.95, 7.12, 7.28, 7.42],
        forecast: [7.58, 7.72, 7.82, 7.85, 7.76, 7.6, 7.4, 7.2, 6.98, 6.75, 6.55, 6.35],
        rainBars: [10, 14, 16, 20, 24, 28, 25, 22, 18, 15, 12, 9, 7, 5, 4, 3, 2, 1, 1, 0, 0, 0, 0, 0],
      },
      {
        id: 'KD-02',
        name: 'Pinga Oya — Katugastota',
        basin: 'Northern Tributary Confluence',
        level: 5.9,
        watch: 4.2,
        warning: 5.4,
        danger: 6.4,
        trend: '+0.22 m/hr ↑',
        status: 'warning',
        rain3h: '58.2 mm',
        flow: '760 m³/s',
        peak: '6.25m (21:45)',
        x: 495,
        y: 150,
        history: [3.8, 4.0, 4.2, 4.4, 4.6, 4.8, 5.0, 5.2, 5.4, 5.6, 5.75, 5.9],
        forecast: [6.05, 6.18, 6.25, 6.22, 6.12, 5.98, 5.8, 5.62, 5.45, 5.3, 5.15, 5.0],
        rainBars: [6, 9, 12, 15, 18, 20, 19, 16, 14, 11, 9, 7, 5, 4, 3, 2, 1, 1, 0, 0, 0, 0, 0, 0],
      },
    ],
    zones: [
      { id: 'KZ1', name: 'Getambe & Gannoruwa Floodplain', level: 'severe', d: 'M 280 195 Q 355 175, 420 225 T 375 305 Q 295 290, 280 195 Z', desc: 'Severe river overflow across Getambe junction and riverside homes.' },
      { id: 'KZ2', name: 'Katugastota Riverside Flats', level: 'warning', d: 'M 435 120 Q 515 110, 555 165 T 495 215 Q 430 195, 435 120 Z', desc: 'High backwater surge from Mahaweli confluence.' },
    ],
    roads: [
      { id: 'KR1', name: 'William Gopallawa Mawatha (Getambe)', status: 'CLOSED — DEEP WATER', x: 355, y: 255, altRoute: 'Use Peradeniya – Kandy Hill Road via Bahirawakanda' },
    ],
    shelters: [
      { id: 'KS1', name: 'Kingswood College Highland Hall', distance: '1.6 km', elevation: '+58m above river', used: 210, capacity: 300, status: 'Open', facilities: ['Medical Team', 'Power', 'Clean Water'], x: 255, y: 285, routeSteps: ['Ascend Randles Hill Road away from Getambe', 'Enter Kingswood College Upper Campus Gate'] },
      { id: 'KS2', name: 'University of Peradeniya Gym Complex', distance: '2.3 km', elevation: '+46m above river', used: 145, capacity: 350, status: 'Open', facilities: ['Medical Team', 'Wheelchair Access', 'Dry Rations'], x: 440, y: 295, routeSteps: ['Take Galaha Road South uphill past Faculty of Arts', 'Follow campus security markers to Gymnasium'] },
    ],
  },
  colombo: {
    title: 'Colombo District — Lower Kelani Basin',
    bannerSeverity: 'FLOOD WARNING (LEVEL 3)',
    bannerText: 'Kelani River at Nagalagam Street & Hanwella rising steadily due to upstream catchment rainfall.',
    defaultGaugeId: 'CB-01',
    gauges: [
      {
        id: 'CB-01',
        name: 'Kelani Ganga — Nagalagam Street',
        basin: 'Lower Kelani Tidal & Floodplain',
        level: 5.85,
        watch: 4.5,
        warning: 5.5,
        danger: 6.5,
        trend: '+0.18 m/hr ↑',
        status: 'warning',
        rain3h: '44.5 mm',
        flow: '1,150 m³/s',
        peak: '6.30m (01:30)',
        x: 345,
        y: 230,
        history: [4.2, 4.35, 4.5, 4.65, 4.8, 4.95, 5.1, 5.25, 5.4, 5.55, 5.7, 5.85],
        forecast: [5.98, 6.1, 6.2, 6.28, 6.3, 6.25, 6.15, 6.02, 5.88, 5.75, 5.6, 5.45],
        rainBars: [5, 6, 8, 11, 14, 15, 14, 12, 10, 9, 8, 7, 6, 5, 4, 3, 2, 2, 1, 1, 0, 0, 0, 0],
      },
      {
        id: 'CB-02',
        name: 'Kelani Ganga — Hanwella Gauge',
        basin: 'Mid-Kelani Channel',
        level: 7.9,
        watch: 6.5,
        warning: 8.0,
        danger: 9.5,
        trend: '+0.15 m/hr ↑',
        status: 'watch',
        rain3h: '49.0 mm',
        flow: '1,080 m³/s',
        peak: '8.35m (23:30)',
        x: 540,
        y: 320,
        history: [6.4, 6.55, 6.7, 6.85, 7.0, 7.15, 7.3, 7.45, 7.6, 7.72, 7.81, 7.9],
        forecast: [8.02, 8.15, 8.26, 8.35, 8.32, 8.22, 8.1, 7.95, 7.8, 7.65, 7.5, 7.35],
        rainBars: [6, 8, 10, 12, 15, 16, 15, 13, 11, 9, 7, 6, 5, 4, 3, 2, 2, 1, 1, 0, 0, 0, 0, 0],
      },
    ],
    zones: [
      { id: 'CZ1', name: 'Kolonnawa & Wellampitiya Canal Basin', level: 'warning', d: 'M 275 190 Q 355 170, 415 225 T 370 300 Q 290 285, 275 190 Z', desc: 'Drainage backflow affecting low-lying lanes. Move vehicles and valuables upstairs.' },
    ],
    roads: [
      { id: 'CR1', name: 'Low-Level Road (Kaduwela – Biyagama)', status: 'PARTIAL WATERLOGGING', x: 430, y: 270, altRoute: 'Use New Kandy Road (A1) or Outer Circular Expressway' },
    ],
    shelters: [
      { id: 'CS1', name: 'Terence N. de Silva Maha Vidyalaya', distance: '1.8 km', elevation: '+18m high ground', used: 95, capacity: 280, status: 'Open', facilities: ['Medical Team', 'Power', 'Clean Water'], x: 260, y: 290, routeSteps: ['Head South via Kolonnawa Main Road toward Dematagoda', 'Turn onto elevated school access lane'] },
      { id: 'CS2', name: 'Kaduwela Divisional Secretariat Hall', distance: '2.4 km', elevation: '+22m high ground', used: 70, capacity: 220, status: 'Open', facilities: ['Dry Rations', 'Wheelchair Access'], x: 470, y: 205, routeSteps: ['Take New Kandy Road Eastbound to Kaduwela Town', 'Proceed to Elevated Municipal Complex'] },
    ],
  },
  ratnapura: {
    title: 'Ratnapura District — Kalu Ganga Basin',
    bannerSeverity: 'SEVERE FLOOD WARNING',
    bannerText: 'Kalu Ganga at Ratnapura (Muagama) has crossed Major Flood Level (9.8m). Immediate evacuation required for river valley settlements.',
    defaultGaugeId: 'RT-01',
    gauges: [
      {
        id: 'RT-01',
        name: 'Kalu Ganga — Muagama Gauge',
        basin: 'Upper Kalu Ganga Bowl • Extreme Rainfall',
        level: 10.15,
        watch: 7.5,
        warning: 8.8,
        danger: 9.8,
        trend: '+0.48 m/hr ↑',
        status: 'severe',
        rain3h: '88.5 mm',
        flow: '1,640 m³/s',
        peak: '10.80m (22:00)',
        x: 340,
        y: 230,
        history: [6.8, 7.1, 7.4, 7.8, 8.2, 8.6, 8.95, 9.25, 9.55, 9.8, 9.98, 10.15],
        forecast: [10.4, 10.62, 10.76, 10.8, 10.68, 10.5, 10.25, 9.95, 9.65, 9.35, 9.05, 8.8],
        rainBars: [12, 16, 20, 25, 30, 34, 31, 27, 22, 18, 14, 10, 8, 6, 4, 3, 2, 1, 1, 0, 0, 0, 0, 0],
      },
    ],
    zones: [
      { id: 'RZ1', name: 'Ratnapura Town & Mudduwa Valley', level: 'severe', d: 'M 260 180 Q 350 155, 425 220 T 375 310 Q 285 295, 260 180 Z', desc: 'Major inundation across town center. Boat rescue teams deployed.' },
    ],
    roads: [
      { id: 'RR1', name: 'A4 Highway — Ratnapura Town Stretch', status: 'IMPASSABLE (1.4m)', x: 360, y: 255, altRoute: 'Use New Town Highland Bypass Road' },
    ],
    shelters: [
      { id: 'RS1', name: 'Seevali Central College (New Town)', distance: '2.0 km', elevation: '+64m highland', used: 260, capacity: 320, status: 'Open', facilities: ['Medical Team', 'Boat Staging', 'Power'], x: 250, y: 285, routeSteps: ['Take New Town Uphill Avenue away from Old Bazaar', 'Report to Seevali Central College Auditorium'] },
    ],
  },
};

const CHECKLIST_DATA = [
  {
    phase: 'Before Flood (Prepare)',
    colorClass: 'badge-amber',
    items: [
      { id: 'c1', text: 'Pack waterproof Go-Bag (IDs, medical prescriptions, torch, power bank, cash).' },
      { id: 'c2', text: 'Store at least 3 days of bottled drinking water & non-perishable dry rations.' },
      { id: 'c3', text: 'Move vehicles, electronics, and chemicals to upper floors or high ground.' },
      { id: 'c4', text: 'Clear roof gutters and storm drains around your property perimeter.' },
    ],
  },
  {
    phase: 'During Flood (Act Now)',
    colorClass: 'badge-red',
    items: [
      { id: 'c5', text: 'Switch off main electricity breaker and close LP gas cylinder valves before leaving.' },
      { id: 'c6', text: 'Evacuate immediately when Level 3/4 warnings issue — do not wait for water to enter.' },
      { id: 'c7', text: 'NEVER walk, swim, or drive through moving floodwater (15cm can knock you down).' },
      { id: 'c8', text: 'Keep away from downed power lines, flooded transformers, and riverbanks.' },
    ],
  },
  {
    phase: 'After Flood (Recover)',
    colorClass: 'badge-green',
    items: [
      { id: 'c9', text: 'Wait for official DMC clearance before returning home; inspect structural cracks.' },
      { id: 'c10', text: 'Have a licensed electrician inspect wet wiring before restoring main power.' },
      { id: 'c11', text: 'Boil all tap/well water until public health authorities confirm safe supply.' },
      { id: 'c12', text: 'Document property damage with timestamped photos for relief & insurance claims.' },
    ],
  },
];

const INITIAL_BULLETINS = [
  {
    id: 'B-104',
    source: 'Department of Irrigation — Hydrology Division',
    verified: true,
    severity: 'SEVERE',
    time: '12 mins ago',
    title: 'Red Flood Warning Issued for Sudu Ganga & Upper Mahaweli Basin',
    body: 'Continuous intense rainfall (>68mm in 3 hours) in the Knuckles and Matale catchments has pushed Sudu Ganga above the 6.50m Danger Mark. Spillway gates at Polgolla Barrage are operating under flood protocol.',
  },
  {
    id: 'B-103',
    source: 'Disaster Management Center (DMC) — Matale',
    verified: true,
    severity: 'WARNING',
    time: '28 mins ago',
    title: 'A9 Highway Traffic Diversion at Sudu Ganga Bridge',
    body: 'Water overflow has submerged the low approach to Sudu Ganga Bridge. Police and Road Development Authority have diverted all traffic via the Rattota – Kaikawala Highland Bypass.',
  },
  {
    id: 'B-102',
    source: 'National Building Research Organisation (NBRO)',
    verified: true,
    severity: 'WATCH',
    time: '51 mins ago',
    title: 'Level 2 Landslide Amber Alert for Steep Slopes in Ukuwela & Rattota',
    body: 'Cumulative 24-hour rainfall has exceeded 125mm. Residents living near cut slopes or embankments should watch for muddy water springs or ground cracks.',
  },
];

const getSeverityMeta = (status) => {
  switch (status) {
    case 'severe':
      return { fill: '#DC2626', stroke: '#991B1B', label: 'LEVEL 4 • SEVERE', color: 'severe' };
    case 'warning':
      return { fill: '#EA580C', stroke: '#9A3412', label: 'LEVEL 3 • WARNING', color: 'warning' };
    case 'watch':
      return { fill: '#D97706', stroke: '#92400E', label: 'LEVEL 2 • WATCH', color: 'watch' };
    default:
      return { fill: '#059669', stroke: '#065F46', label: 'LEVEL 1 • NORMAL', color: 'safe' };
  }
};

function PublicDashboard() {
  const { theme, toggleTheme } = useTheme();
  const [regionKey, setRegionKey] = useState('matale');
  const [selectedGaugeId, setSelectedGaugeId] = useState('MT-01');
  const [bannerExpanded, setBannerExpanded] = useState(true);
  const [activeTab, setActiveTab] = useState('shelters');
  const [mapZoom, setMapZoom] = useState(1);
  const [layers, setLayers] = useState({ zones: true, shelters: true, roads: true, radar: false });
  const [completedChecklist, setCompletedChecklist] = useState(['c1', 'c2', 'c5']);
  const [bulletins, setBulletins] = useState(INITIAL_BULLETINS);
  const [featureOverride, setFeatureOverride] = useState(null);
  const [chartTip, setChartTip] = useState(null);
  const [liveTime, setLiveTime] = useState('');
  const [toast, setToast] = useState(null);

  // Modals
  const [showSubModal, setShowSubModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [selectedShelter, setSelectedShelter] = useState(null);

  // Forms
  const [subForm, setSubForm] = useState({
    district: 'Matale District (Mahaweli Upper)',
    threshold: 'Warning (Level 3+)',
    phone: '',
    email: '',
  });
  const [reportForm, setReportForm] = useState({
    type: 'Road Submerged / Impassable',
    location: '',
    notes: '',
  });

  const region = REGIONS_DATA[regionKey] || REGIONS_DATA.matale;
  const gauge = region.gauges.find((g) => g.id === selectedGaugeId) || region.gauges[0];
  const meta = getSeverityMeta(gauge.status);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      setLiveTime(`Live: ${hh}:${mm} +0530`);
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleRegionChange = (key) => {
    if (!REGIONS_DATA[key]) {
      showToast('Detailed live telemetry for this district is coming soon.');
      return;
    }
    setRegionKey(key);
    setSelectedGaugeId(REGIONS_DATA[key].defaultGaugeId);
    setFeatureOverride(null);
    showToast(`Switched telemetry view to ${REGIONS_DATA[key].title}`);
  };

  const toggleLayer = (name) => {
    setLayers((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const toggleChecklistItem = (id) => {
    setCompletedChecklist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    setShowSubModal(false);
    showToast(`Alerts active for ${subForm.email || subForm.phone} (${subForm.district})`, 'success');
    setSubForm({ ...subForm, phone: '', email: '' });
  };

  const handleReportSubmit = (e) => {
    e.preventDefault();
    const newEntry = {
      id: `C-${Math.floor(100 + Math.random() * 900)}`,
      source: 'Verified Citizen Geolocation Report',
      verified: false,
      severity: 'WARNING',
      time: 'Just now',
      title: `${reportForm.type} — ${reportForm.location}`,
      body: reportForm.notes,
    };
    setBulletins((prev) => [newEntry, ...prev]);
    setShowReportModal(false);
    setActiveTab('bulletins');
    setReportForm({ type: 'Road Submerged / Impassable', location: '', notes: '' });
    showToast('Field report published to live feed & routed to DMC duty officer', 'success');
  };

  // Forecast chart math
  const allLevels = [...gauge.history, ...gauge.forecast];
  const maxVal = Math.max(gauge.danger + 1.2, ...allLevels);
  const padL = 36, padR = 14, padT = 14, padB = 26;
  const chartW = 520 - padL - padR;
  const chartH = 190 - padT - padB;
  const getX = (i) => padL + (i / 23) * chartW;
  const getY = (v) => padT + chartH - (v / maxVal) * chartH;
  const histPoints = gauge.history.map((v, i) => `${getX(i).toFixed(1)},${getY(v).toFixed(1)}`).join(' ');
  const forePoints = [gauge.history[11], ...gauge.forecast]
    .map((v, idx) => `${getX(11 + idx).toFixed(1)},${getY(v).toFixed(1)}`)
    .join(' ');

  const dangerDelta = gauge.level - gauge.danger;
  const fillPct = Math.min(Math.max((gauge.level / (gauge.danger * 1.25)) * 100, 10), 100);
  const totalChecklistItems = CHECKLIST_DATA.reduce((sum, col) => sum + col.items.length, 0);

  return (
    <div className="hg-page">
      {/* 1. TOP EMERGENCY BANNER */}
      {bannerExpanded ? (
        <div className={`hg-banner ${region.bannerSeverity.includes('SEVERE') ? 'hg-banner-severe' : 'hg-banner-warn'}`}>
          <div className="hg-container hg-banner-inner">
            <div className="hg-banner-left">
              <span className="hg-banner-pill">
                <span className="hg-ping-dot" />
                {region.bannerSeverity}
              </span>
              <p>{region.bannerText}</p>
            </div>
            <div className="hg-banner-actions">
              <span className="hg-timestamp">{liveTime}</span>
              <button
                className="hg-btn-white-red"
                onClick={() => {
                  setActiveTab('shelters');
                  document.getElementById('safety-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                View Evacuation Routes
              </button>
              <button className="hg-icon-btn" onClick={() => setBannerExpanded(false)} title="Minimize">
                ▲
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="hg-banner-mini">
          <div className="hg-container hg-banner-mini-inner">
            <span>ACTIVE {region.bannerSeverity}: {region.title} — Evacuation Advisories Active</span>
            <button onClick={() => setBannerExpanded(true)}>Expand Alert</button>
          </div>
        </div>
      )}

      {/* 2. HEADER & NAVIGATION */}
      <header className="hg-header">
        <div className="hg-container hg-header-inner">
          <div className="brand-header">
            <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
              <path
                d="M2 5C5 5 5 2 8 2C11 2 11 5 14 5C17 5 17 2 20 2C23 2 23 5 26 5M2 10C5 10 5 7 8 7C11 7 11 10 14 10C17 10 17 7 20 7C23 7 23 10 26 10M2 15C5 15 5 12 8 12C11 12 11 15 14 15C17 15 17 12 20 12C23 12 23 15 26 15"
                stroke="#2b6cb0"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
            <span className="brand-name">GangaAlert</span>
          </div>

          <div className="hg-header-controls">
            <select
              className="hg-select"
              value={regionKey}
              onChange={(e) => handleRegionChange(e.target.value)}
            >
              <option value="matale">Matale District</option>
              <option value="kandy">Kandy District</option>
              <option value="colombo">Colombo District</option>
              <option value="ratnapura">Ratnapura District</option>
            </select>

            <button
              type="button"
              className="hg-btn-outline"
              onClick={toggleTheme}
              aria-label="Toggle Light or Dark Mode"
            >
              {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
            </button>

            <button className="hg-btn-outline" onClick={() => setShowReportModal(true)}>
              Report Incident
            </button>
            <button className="hg-btn-dark" onClick={() => setShowSubModal(true)}>
              Get Alerts
            </button>
            <a href="tel:117" className="hg-hotline">117</a>
            <Link to="/profile" className="hg-btn-outline">Profile</Link>
            <Link to="/login" className="hg-btn-outline">Login</Link>
          </div>
        </div>
      </header>

      {/* 3. MAIN SPLIT DASHBOARD */}
      <main className="hg-container hg-main">
        <section className="hg-grid-split">
          {/* LEFT: INTERACTIVE MAP */}
          <div className="hg-card hg-map-card">
            <div className="hg-card-header">
              <div>
                <h1 className="hg-map-title">{region.title}</h1>
                <p className="hg-muted-sm">{region.gauges.length} Active Gauges • Select any pin, zone, or shelter</p>
              </div>
              <div className="hg-layer-toggles">
                <button className={layers.zones ? 'hg-layer-btn active' : 'hg-layer-btn'} onClick={() => toggleLayer('zones')}>Flood Zones</button>
                <button className={layers.shelters ? 'hg-layer-btn active-green' : 'hg-layer-btn'} onClick={() => toggleLayer('shelters')}>Shelters</button>
                <button className={layers.roads ? 'hg-layer-btn active-amber' : 'hg-layer-btn'} onClick={() => toggleLayer('roads')}>Road Closures</button>
                <button className={layers.radar ? 'hg-layer-btn active-blue' : 'hg-layer-btn'} onClick={() => toggleLayer('radar')}>Rain Radar</button>
              </div>
            </div>

            <div className="hg-map-canvas">
              <div className="hg-zoom-controls">
                <button onClick={() => setMapZoom((z) => Math.min(z * 1.15, 1.85))}>+</button>
                <button onClick={() => setMapZoom((z) => Math.max(z * 0.87, 0.75))}>−</button>
                <button onClick={() => setMapZoom(1)}>⟲</button>
              </div>

              <div className="hg-feature-card">
                <span className={`hg-badge hg-badge-${featureOverride?.color || meta.color}`}>
                  {featureOverride?.badge || meta.label}
                </span>
                <h2>{featureOverride?.title || `${gauge.name} (${gauge.id})`}</h2>
                <p>{featureOverride?.subtitle || `Water Level: ${gauge.level.toFixed(2)}m (Danger: ${gauge.danger.toFixed(2)}m)`}</p>
                <div className="hg-feature-footer">
                  <span>{featureOverride?.meta || `Flow: ${gauge.flow} • Rain: ${gauge.rain3h}`}</span>
                  <button
                    onClick={() => {
                      setActiveTab('shelters');
                      document.getElementById('safety-section')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Nearest Shelter →
                  </button>
                </div>
              </div>

              <svg viewBox="0 0 800 520" className="hg-svg-map">
                <g transform={`translate(${(400 * (1 - mapZoom)).toFixed(1)}, ${(260 * (1 - mapZoom)).toFixed(1)}) scale(${mapZoom.toFixed(2)})`}>
                  {/* Roads */}
                  <g stroke="#94A3B8" strokeWidth="3" fill="none" strokeDasharray="6 4">
                    <path d="M 380 20 L 365 160 L 395 290 L 350 495" />
                    <path d="M 70 250 L 280 235 L 510 265 L 740 220" />
                  </g>

                  {/* Flood Zones */}
                  {layers.zones && region.zones.map((z) => {
                    const zm = getSeverityMeta(z.level);
                    return (
                      <path
                        key={z.id}
                        d={z.d}
                        fill={zm.fill}
                        fillOpacity="0.22"
                        stroke={zm.stroke}
                        strokeWidth="2"
                        strokeDasharray="6 3"
                        className="hg-clickable"
                        onClick={() =>
                          setFeatureOverride({
                            badge: `${zm.label} ZONE`,
                            title: z.name,
                            subtitle: z.desc,
                            meta: 'Check Evacuation Shelters below',
                            color: zm.color,
                          })
                        }
                      />
                    );
                  })}

                  {/* Rivers */}
                  <g fill="none" strokeLinecap="round">
                    <path d="M 120 40 C 180 120, 260 140, 330 220 C 390 290, 470 280, 560 360 C 620 415, 690 440, 760 485" stroke="#38BDF8" strokeWidth="26" opacity="0.3" />
                    <path d="M 120 40 C 180 120, 260 140, 330 220 C 390 290, 470 280, 560 360 C 620 415, 690 440, 760 485" stroke="#0369A1" strokeWidth="11" />
                    <path d="M 520 35 C 495 110, 440 165, 345 232" stroke="#0284C7" strokeWidth="6" />
                    <path d="M 150 430 C 230 385, 310 340, 395 282" stroke="#0284C7" strokeWidth="5.5" />
                  </g>

                  {/* Radar Overlay */}
                  {layers.radar && (
                    <g>
                      <circle cx="350" cy="225" r="200" fill="#DC2626" fillOpacity="0.16" stroke="#DC2626" strokeDasharray="5 5" />
                      <text x="275" y="135" fill="#991B1B" fontSize="11" fontWeight="700">HEAVY CELL: 72 mm/hr</text>
                    </g>
                  )}

                  {/* Road Closures */}
                  {layers.roads && region.roads.map((r) => (
                    <g
                      key={r.id}
                      transform={`translate(${r.x}, ${r.y})`}
                      className="hg-clickable"
                      onClick={() =>
                        setFeatureOverride({
                          badge: 'ROAD CLOSED',
                          title: r.name,
                          subtitle: r.status,
                          meta: `Detour: ${r.altRoute}`,
                          color: 'severe',
                        })
                      }
                    >
                      <rect x="-12" y="-12" width="24" height="24" rx="6" fill="#DC2626" stroke="#fff" strokeWidth="2" />
                      <text x="0" y="4" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">✕</text>
                    </g>
                  ))}

                  {/* Shelters */}
                  {layers.shelters && region.shelters.map((s) => (
                    <g key={s.id} transform={`translate(${s.x}, ${s.y})`} className="hg-clickable" onClick={() => setSelectedShelter(s)}>
                      <circle r="14" fill="#047857" stroke="#fff" strokeWidth="2.5" />
                      <text x="0" y="4" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">H</text>
                    </g>
                  ))}

                  {/* Gauge Pins */}
                  {region.gauges.map((g) => {
                    const gm = getSeverityMeta(g.status);
                    const isSelected = g.id === selectedGaugeId;
                    return (
                      <g
                        key={g.id}
                        transform={`translate(${g.x}, ${g.y})`}
                        className="hg-clickable"
                        onClick={() => {
                          setSelectedGaugeId(g.id);
                          setFeatureOverride(null);
                        }}
                      >
                        {isSelected && <circle r="24" fill="none" stroke="var(--hg-text)" strokeWidth="3" strokeDasharray="4 2" />}
                        <circle r="16" fill={gm.fill} stroke="#fff" strokeWidth="3" />
                        <text x="0" y="4" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">{g.level.toFixed(1)}m</text>
                      </g>
                    );
                  })}
                </g>
              </svg>
            </div>
          </div>

          {/* RIGHT: TELEMETRY, CHART & GAUGES LIST */}
          <div className="hg-sidebar">
            {/* Severity Card */}
            <div className={`hg-card hg-telemetry-card hg-border-${meta.color}`}>
              <div className="hg-row-between">
                <div>
                  <span className={`hg-badge hg-badge-${meta.color}`}>{meta.label}</span>
                  <h2 className="hg-station-title">{gauge.name}</h2>
                  <p className="hg-muted-sm">{gauge.basin}</p>
                </div>
                <div className="hg-trend-box">
                  <small>Rate of Rise</small>
                  <strong>{gauge.trend}</strong>
                </div>
              </div>

              <div className="hg-level-row">
                <div>
                  <span className="hg-level-big">{gauge.level.toFixed(2)}m</span>
                  <span className={`hg-delta ${dangerDelta >= 0 ? 'hg-delta-red' : ''}`}>
                    {dangerDelta >= 0 ? `+${dangerDelta.toFixed(2)}m ABOVE DANGER` : `${Math.abs(dangerDelta).toFixed(2)}m below danger`}
                  </span>
                </div>
                <div className="hg-text-right">
                  <small>Danger Mark</small>
                  <strong>{gauge.danger.toFixed(2)}m</strong>
                </div>
              </div>

              <div className="hg-progress-track">
                <div className={`hg-progress-fill hg-bg-${meta.color}`} style={{ width: `${fillPct}%` }} />
              </div>

              <div className="hg-metrics-grid">
                <div><small>3-Hr Rainfall</small><strong>{gauge.rain3h}</strong></div>
                <div><small>Discharge Rate</small><strong>{gauge.flow}</strong></div>
                <div><small>Peak Forecast</small><strong>{gauge.peak}</strong></div>
              </div>
            </div>

            {/* 24-Hour Chart */}
            <div className="hg-card hg-chart-card">
              <h3>24-Hour Water Level & Rainfall Projection</h3>
              <p className="hg-muted-sm">Past 12h observed + 12h forecast model</p>
              <div className="hg-chart-wrap">
                <svg viewBox="0 0 520 190" className="hg-chart-svg">
                  {gauge.rainBars.map((r, i) => {
                    const barH = Math.min((r / 40) * (chartH * 0.65), chartH * 0.65);
                    return <rect key={i} x={getX(i) - 5} y={padT + chartH - barH} width="10" height={barH} rx="2" fill="rgba(56, 189, 248, 0.35)" />;
                  })}
                  <line x1={padL} y1={getY(gauge.danger)} x2={padL + chartW} y2={getY(gauge.danger)} stroke="#DC2626" strokeDasharray="5 3" strokeWidth="1.5" />
                  <polyline fill="none" stroke="#2563EB" strokeWidth="2.8" points={histPoints} />
                  <polyline fill="none" stroke="#DC2626" strokeWidth="2.8" strokeDasharray="6 4" points={forePoints} />
                  {allLevels.map((v, i) => (
                    <circle
                      key={i}
                      cx={getX(i)}
                      cy={getY(v)}
                      r="3.5"
                      fill={i >= 12 ? '#DC2626' : '#2563EB'}
                      stroke="#fff"
                      strokeWidth="1.5"
                      onMouseEnter={() =>
                        setChartTip({
                          label: i - 11 === 0 ? 'NOW' : `${i - 11 > 0 ? '+' : ''}${i - 11}h`,
                          level: `${v.toFixed(2)}m`,
                          rain: `${gauge.rainBars[i]}mm`,
                        })
                      }
                      onMouseLeave={() => setChartTip(null)}
                    />
                  ))}
                  <text x={getX(0)} y={182} fontSize="10" fill="var(--hg-muted)">-12h</text>
                  <text x={getX(11)} y={182} fontSize="10" fontWeight="700" fill="var(--hg-text)">Now</text>
                  <text x={getX(23)} y={182} textAnchor="end" fontSize="10" fill="var(--hg-muted)">+12h</text>
                </svg>
                {chartTip && (
                  <div className="hg-chart-tip">
                    <strong>{chartTip.label}</strong> • Level: {chartTip.level} • Rain: {chartTip.rain}
                  </div>
                )}
              </div>
            </div>

            {/* Gauges List */}
            <div className="hg-card hg-list-card">
              <div className="hg-list-header">Regional Telemetry Stations</div>
              {region.gauges.map((g) => (
                <button
                  key={g.id}
                  className={`hg-gauge-row ${g.id === selectedGaugeId ? 'selected' : ''}`}
                  onClick={() => {
                    setSelectedGaugeId(g.id);
                    setFeatureOverride(null);
                  }}
                >
                  <div>
                    <strong>{g.id} • {g.name}</strong>
                    <small>{g.trend} • Danger: {g.danger.toFixed(1)}m</small>
                  </div>
                  <div className="hg-gauge-right">
                    <span className="hg-mono">{g.level.toFixed(2)}m</span>
                    <span className={`hg-badge hg-badge-${getSeverityMeta(g.status).color}`}>{g.status}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 4. BOTTOM PUBLIC SAFETY SECTION */}
        <section id="safety-section" className="hg-card hg-safety-card">
          <div className="hg-tabs">
            <button className={activeTab === 'shelters' ? 'hg-tab active' : 'hg-tab'} onClick={() => setActiveTab('shelters')}>
              Evacuation Shelters ({region.shelters.length} Open)
            </button>
            <button className={activeTab === 'checklist' ? 'hg-tab active' : 'hg-tab'} onClick={() => setActiveTab('checklist')}>
              Safety Checklist ({completedChecklist.length}/{totalChecklistItems})
            </button>
            <button className={activeTab === 'bulletins' ? 'hg-tab active' : 'hg-tab'} onClick={() => setActiveTab('bulletins')}>
              Official Bulletins ({bulletins.length})
            </button>
          </div>

          <div className="hg-tab-body">
            {activeTab === 'shelters' && (
              <div className="hg-shelters-grid">
                {region.shelters.map((s) => {
                  const pct = Math.round((s.used / s.capacity) * 100);
                  return (
                    <div key={s.id} className="hg-shelter-box">
                      <div className="hg-row-between">
                        <span className={`hg-badge ${pct >= 85 ? 'hg-badge-watch' : 'hg-badge-safe'}`}>{s.status}</span>
                        <span className="hg-mono">{s.distance}</span>
                      </div>
                      <h4>{s.name}</h4>
                      <p className="hg-elevation">{s.elevation}</p>
                      <div className="hg-progress-track">
                        <div className="hg-progress-fill hg-bg-safe" style={{ width: `${pct}%` }} />
                      </div>
                      <small>{s.used} / {s.capacity} occupied ({pct}%)</small>
                      <button className="hg-btn-green" onClick={() => setSelectedShelter(s)}>Get Safe Route</button>
                    </div>
                  );
                })}
              </div>
            )}

            {activeTab === 'checklist' && (
              <div className="hg-checklist-grid">
                {CHECKLIST_DATA.map((col) => (
                  <div key={col.phase} className="hg-check-col">
                    <h4>{col.phase}</h4>
                    {col.items.map((item) => {
                      const checked = completedChecklist.includes(item.id);
                      return (
                        <label key={item.id} className={`hg-check-item ${checked ? 'done' : ''}`}>
                          <input type="checkbox" checked={checked} onChange={() => toggleChecklistItem(item.id)} />
                          <span>{item.text}</span>
                        </label>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'bulletins' && (
              <div className="hg-bulletins-list">
                {bulletins.map((b) => (
                  <article key={b.id} className="hg-bulletin">
                    <div className="hg-row-between">
                      <div>
                        <span className={`hg-badge hg-badge-${b.severity === 'SEVERE' ? 'severe' : b.severity === 'WARNING' ? 'warning' : 'watch'}`}>{b.severity}</span>
                        <strong className="hg-bulletin-src"> {b.source}</strong>
                      </div>
                      <small>{b.time}</small>
                    </div>
                    <h4>{b.title}</h4>
                    <p>{b.body}</p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* SUBSCRIBE MODAL */}
      {showSubModal && (
        <div className="hg-modal-overlay">
          <div className="hg-modal">
            <div className="hg-modal-header">
              <h3>Subscribe to Early Flood Alerts</h3>
              <button onClick={() => setShowSubModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSubscribe} className="hg-modal-body">
              <label>District</label>
              <select value={subForm.district} onChange={(e) => setSubForm({ ...subForm, district: e.target.value })}>
                <option>Matale District (Mahaweli Upper)</option>
                <option>Kandy District (Peradeniya)</option>
                <option>Colombo District (Kelani Basin)</option>
                <option>Ratnapura District (Kalu Ganga)</option>
                <option>Kegalle District (Kalu Ganga)</option>
                <option>Nuwara Eliya District</option>
                <option>Galle District</option>
                <option>Matara District</option>
                <option>Hambantota District</option>
                <option>Gampaha District (Kelani Ganga)</option>
                <option>Kalutara District (Kalu Ganga)</option>
                <option>Anuradhapura District</option>
                <option>Polonnaruwa District</option>
                <option>Badulla District</option>
                <option>Monaragala District</option>
                <option>Trincomalee District</option>
                <option>Batticaloa District</option>
                <option>Ampara District</option>
                <option>Kurunegala District</option>
                <option>Puttalam District</option>
                <option>Jaffna District</option>
                <option>Vavuniya District</option>
                <option>Mannar District</option>
                <option>Kilinochchi District</option>
                <option>Mullaitivu District</option>
              </select>
              <label>Email</label>
              <input
                type="email"
                placeholder="name@example.lk"
                value={subForm.email}
                onChange={(e) => setSubForm({ ...subForm, email: e.target.value })}
              />
              <button type="submit" className="hg-btn-dark">Activate Instant Alerts</button>
            </form>
          </div>
        </div>
      )}

      {/* CITIZEN REPORT MODAL */}
      {showReportModal && (
        <div className="hg-modal-overlay">
          <div className="hg-modal">
            <div className="hg-modal-header amber">
              <h3>Report Flood Water or Blocked Road</h3>
              <button onClick={() => setShowReportModal(false)}>✕</button>
            </div>
            <form onSubmit={handleReportSubmit} className="hg-modal-body">
              <label>Incident Type</label>
              <select value={reportForm.type} onChange={(e) => setReportForm({ ...reportForm, type: e.target.value })}>
                <option>Road Submerged / Impassable</option>
                <option>Rapidly Rising Water in Residential Area</option>
                <option>Landslide / Embankment Slip</option>
                <option>Bridge Structural Hazard</option>
              </select>
              <label>Exact Location</label>
              <input
                type="text"
                required
                placeholder="e.g., A9 Highway near Aluvihare Junction"
                value={reportForm.location}
                onChange={(e) => setReportForm({ ...reportForm, location: e.target.value })}
              />
              <label>Water Depth & Details</label>
              <textarea
                rows="3"
                required
                placeholder="Describe water depth..."
                value={reportForm.notes}
                onChange={(e) => setReportForm({ ...reportForm, notes: e.target.value })}
              />
              <button type="submit" className="hg-btn-green">Broadcast Field Report</button>
            </form>
          </div>
        </div>
      )}

      {/* SHELTER DIRECTIONS MODAL */}
      {selectedShelter && (
        <div className="hg-modal-overlay">
          <div className="hg-modal">
            <div className="hg-modal-header green">
              <h3>Safe High-Ground Route</h3>
              <button onClick={() => setSelectedShelter(null)}>✕</button>
            </div>
            <div className="hg-modal-body">
              <h4>{selectedShelter.name}</h4>
              <p className="hg-muted-sm">{selectedShelter.distance} • {selectedShelter.elevation}</p>
              <ol className="hg-route-steps">
                {selectedShelter.routeSteps.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
              <button className="hg-btn-green" onClick={() => setSelectedShelter(null)}>Done</button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST */}
      {toast && <div className={`hg-toast hg-toast-${toast.type}`}>{toast.message}</div>}
    </div>
  );
}

export default PublicDashboard;