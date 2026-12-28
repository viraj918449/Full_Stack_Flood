import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import {
  INITIAL_ALERTS,
  INITIAL_GAUGES,
  INITIAL_REPORTS,
  INITIAL_SHELTERS,
  INITIAL_GIS_POLYGONS,
  INITIAL_GIS_MARKERS,
  INITIAL_AUDIT_LOGS,
  INITIAL_USERS,
} from '../data/adminData';
import AdminOverview from './AdminOverview';
import AdminGisMap from './AdminGisMap';
import AdminAuditLog from './AdminAuditLog';
import AdminProfile from './AdminProfile';
import AdminUsers from './AdminUsers';
import './AdminDashboard.css';

function AdminDashboard() {
  const { theme, toggleTheme } = useTheme();
  const [activeView, setActiveView] = useState('overview');
  const [districtFilter, setDistrictFilter] = useState('ALL');
  const [clock, setClock] = useState('');

  const [alerts, setAlerts] = useState(INITIAL_ALERTS);
  const [gauges, setGauges] = useState(INITIAL_GAUGES);
  const [reports, setReports] = useState(INITIAL_REPORTS);
  const [shelters, setShelters] = useState(INITIAL_SHELTERS);
  const [polygons, setPolygons] = useState(INITIAL_GIS_POLYGONS);
  const [markers, setMarkers] = useState(INITIAL_GIS_MARKERS);
  const [logs, setLogs] = useState(INITIAL_AUDIT_LOGS);
  const [users, setUsers] = useState(INITIAL_USERS);

  const [toast, setToast] = useState(null);
  const [pendingBroadcast, setPendingBroadcast] = useState(null);
  const [editingGauge, setEditingGauge] = useState(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setClock(now.toLocaleTimeString('en-GB', { timeZone: 'Asia/Colombo' }) + ' +05:30');
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const addLog = (action, detail) => {
    setLogs((prev) => [{ time: clock, officer: 'EOC-04', action, detail }, ...prev]);
  };

  const confirmBroadcast = () => {
    if (!pendingBroadcast) return;
    const newId = `ALT-${Math.floor(905 + Math.random() * 90)}`;
    setAlerts((prev) => [
      { id: newId, ...pendingBroadcast, issued: clock.slice(0, 12), active: true },
      ...prev,
    ]);
    addLog(
      'EMERGENCY ALERT BROADCAST',
      `Dispatched ${newId} [${pendingBroadcast.severity}] to ${pendingBroadcast.district}.`
    );
    setPendingBroadcast(null);
    showToast(`Alert ${newId} transmitted live!`, 'critical');
  };

  const saveGaugeCalibration = (e) => {
    e.preventDefault();
    setGauges((prev) => prev.map((g) => (g.id === editingGauge.id ? editingGauge : g)));
    addLog(
      'THRESHOLD CALIBRATED',
      `Updated ${editingGauge.id}: Level=${editingGauge.level}m, Danger=${editingGauge.danger}m.`
    );
    setEditingGauge(null);
    showToast(`Calibration saved for ${editingGauge.id}`, 'success');
  };

  return (
    <div className="cmd-shell" data-theme={theme}>
      {/* LEFT SIDEBAR */}
      <aside className="cmd-sidebar">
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

          <nav className="cmd-nav">
            <button
              className={`cmd-nav-item ${activeView === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveView('overview')}
            >
              <span>📊 Command Overview</span>
            </button>
            <button
              className={`cmd-nav-item ${activeView === 'gis' ? 'active' : ''}`}
              onClick={() => setActiveView('gis')}
            >
              <span>🗺️ Map & GIS Control</span>
              <span className="cmd-mini-tag">LIVE</span>
            </button>
            <button
              className={`cmd-nav-item ${activeView === 'users' ? 'active' : ''}`}
              onClick={() => setActiveView('users')}
            >
              <span>👥 User & Admin Control</span>
              <span className="cmd-mini-tag">{users.length}</span>
            </button>
            <button
              className={`cmd-nav-item ${activeView === 'audit' ? 'active' : ''}`}
              onClick={() => setActiveView('audit')}
            >
              <span>📜 Audit Log & Health</span>
              <span className="cmd-mini-tag">{logs.length}</span>
            </button>
            <button
              className={`cmd-nav-item ${activeView === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveView('profile')}
            >
              <span>👤 Admin Profile</span>
            </button>
          </nav>
        </div>

        <div className="cmd-sidebar-foot">
          <div className="cmd-sys-box cmd-mono cmd-xs">
            <div className="cmd-row-between">
              <span>SAT-LINK / GSM</span>
              <span className="text-green">99.8%</span>
            </div>
            <div className="cmd-row-between">
              <span>DMC API Gateway</span>
              <span className="text-sky">18ms</span>
            </div>
          </div>
          <Link to="/public-dashboard" className="cmd-btn cmd-btn-full cmd-btn-outline">
            Open Public Portal ↗
          </Link>
        </div>
      </aside>

      {/* MAIN AREA */}
      <div className="cmd-main">
        <header className="cmd-topbar">
          <div className="cmd-toolbar">
            <span className="cmd-clock cmd-mono">🕒 {clock}</span>
            <select
              className="cmd-input cmd-input-sm"
              value={districtFilter}
              onChange={(e) => setDistrictFilter(e.target.value)}
            >
              <option value="ALL">All Districts (National)</option>
              <option value="Matale">Matale District</option>
              <option value="Kandy">Kandy District</option>
              <option value="Colombo">Colombo District</option>
              <option value="Ratnapura">Ratnapura District</option>
            </select>
          </div>

          <div className="cmd-toolbar">
            <button className="cmd-btn cmd-btn-outline" onClick={toggleTheme}>
              {theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>
            <button
              className="cmd-avatar-btn"
              onClick={() => setActiveView('profile')}
              title="Open Admin Profile"
            >
              <div className="cmd-avatar-sm">RW</div>
              <div className="cmd-avatar-meta">
                <strong>Cmdr. R. Wickramasinghe</strong>
                <span className="cmd-mono text-sky">EOC-04</span>
              </div>
            </button>
          </div>
        </header>

        <main className="cmd-workspace">
          {activeView === 'overview' && (
            <AdminOverview
              districtFilter={districtFilter}
              alerts={alerts}
              gauges={gauges}
              reports={reports}
              shelters={shelters}
              onOpenBroadcastConfirm={(payload) => setPendingBroadcast(payload)}
              onEscalateAlert={(id) => {
                setAlerts((prev) =>
                  prev.map((a) =>
                    a.id === id
                      ? {
                          ...a,
                          severity: 'Critical Evacuation',
                          channels: [...new Set([...a.channels, 'Sirens'])],
                        }
                      : a
                  )
                );
                addLog('ALERT ESCALATED', `Escalated ${id} to Level 4 Critical Evacuation.`);
                showToast(`Alert ${id} escalated to CRITICAL`, 'critical');
              }}
              onToggleAlertActive={(id) => {
                setAlerts((prev) =>
                  prev.map((a) => (a.id === id ? { ...a, active: !a.active } : a))
                );
                addLog('ALERT STATUS', `Toggled active status for ${id}.`);
              }}
              onAdjustGauge={(id, delta) => {
                setGauges((prev) =>
                  prev.map((g) =>
                    g.id === id
                      ? { ...g, level: Math.max(0, +(g.level + delta).toFixed(2)) }
                      : g
                  )
                );
                addLog(
                  'TELEMETRY OVERRIDE',
                  `Adjusted ${id} by ${delta > 0 ? '+' : ''}${delta}m.`
                );
              }}
              onToggleGaugeMaint={(id) => {
                setGauges((prev) =>
                  prev.map((g) =>
                    g.id === id ? { ...g, maintenance: !g.maintenance } : g
                  )
                );
                addLog('SENSOR MODE', `Toggled maintenance mode for ${id}.`);
              }}
              onOpenThresholdModal={(g) => setEditingGauge({ ...g })}
              onModerateReport={(id, status) => {
                if (status === 'Dismissed') {
                  setReports((prev) => prev.filter((r) => r.id !== id));
                } else {
                  setReports((prev) =>
                    prev.map((r) => (r.id === id ? { ...r, status } : r))
                  );
                }
                addLog(`REPORT ${status.toUpperCase()}`, `Field report ${id} marked as ${status}.`);
                showToast(`Report ${id}: ${status}`, 'success');
              }}
              onAdjustShelterOcc={(id, delta) => {
                setShelters((prev) =>
                  prev.map((s) =>
                    s.id === id
                      ? { ...s, occupied: Math.min(Math.max(0, s.occupied + delta), s.capacity) }
                      : s
                  )
                );
              }}
              onUpdateShelterStatus={(id, status) => {
                setShelters((prev) =>
                  prev.map((s) => (s.id === id ? { ...s, status } : s))
                );
                addLog('SHELTER STATUS', `Shelter ${id} set to ${status}.`);
              }}
              onToggleShelterSupply={(id, sup) => {
                setShelters((prev) =>
                  prev.map((s) =>
                    s.id === id
                      ? { ...s, supplies: { ...s.supplies, [sup]: !s.supplies[sup] } }
                      : s
                  )
                );
              }}
            />
          )}

          {activeView === 'gis' && (
            <AdminGisMap
              polygons={polygons}
              markers={markers}
              onCyclePolygon={(id) => {
                const order = ['Watch', 'Warning', 'Critical'];
                setPolygons((prev) =>
                  prev.map((p) =>
                    p.id === id
                      ? { ...p, level: order[(order.indexOf(p.level) + 1) % 3] }
                      : p
                  )
                );
                addLog('GIS POLYGON UPDATE', `Cycled severity for ${id}.`);
              }}
              onAddMarker={(type, x, y) => {
                const id = `MK-${Math.floor(10 + Math.random() * 89)}`;
                setMarkers((prev) => [
                  ...prev,
                  {
                    id,
                    type,
                    label: `${type === 'road' ? 'Road Closure' : 'SAR Boat'} (${x},${y})`,
                    x,
                    y,
                  },
                ]);
                addLog('GIS PIN', `Placed ${type} marker at (${x}, ${y}).`);
                showToast('Tactical marker placed on live GIS map', 'success');
              }}
              onResetMarkers={() => setMarkers(INITIAL_GIS_MARKERS)}
            />
          )}

          {activeView === 'users' && (
            <AdminUsers
              users={users}
              onAddUser={(newUser) => {
                const id = `USR-${String(users.length + 1).padStart(3, '0')}`;
                setUsers((prev) => [
                  { id, ...newUser, status: 'Active', lastLogin: 'Just added' },
                  ...prev,
                ]);
                addLog(
                  'USER CREATED',
                  `Provisioned ${id} (${newUser.name}) with role ${newUser.role}.`
                );
                showToast(`Account created for ${newUser.name}`, 'success');
              }}
              onChangeRole={(id, newRole) => {
                setUsers((prev) =>
                  prev.map((u) => (u.id === id ? { ...u, role: newRole } : u))
                );
                addLog('ROLE CHANGED', `Updated user ${id} role to ${newRole}.`);
                showToast(`Updated ${id} role to ${newRole}`, 'info');
              }}
              onToggleStatus={(id) => {
                setUsers((prev) =>
                  prev.map((u) =>
                    u.id === id
                      ? { ...u, status: u.status === 'Suspended' ? 'Active' : 'Suspended' }
                      : u
                  )
                );
                addLog('USER STATUS CHANGED', `Toggled access status for ${id}.`);
                showToast(`Updated status for ${id}`, 'info');
              }}
              onDeleteUser={(id) => {
                setUsers((prev) => prev.filter((u) => u.id !== id));
                addLog('USER DELETED', `Removed account ${id} from system.`);
                showToast(`Account ${id} deleted`, 'critical');
              }}
              onResetPassword={(user) => {
                addLog('PASSWORD RESET', `Triggered password reset email for ${user.email}.`);
                showToast(`Reset link sent to ${user.email}`, 'success');
              }}
            />
          )}

          {activeView === 'audit' && <AdminAuditLog logs={logs} />}
          {activeView === 'profile' && <AdminProfile onSaveToast={showToast} />}
        </main>
      </div>

      {/* BROADCAST CONFIRM MODAL */}
      {pendingBroadcast && (
        <div className="cmd-modal-overlay">
          <div className="cmd-modal">
            <div className="cmd-modal-head head-red">
              <h3>🚨 Authorize Emergency Broadcast</h3>
              <button onClick={() => setPendingBroadcast(null)}>✕</button>
            </div>
            <div className="cmd-form-body">
              <div className="cmd-sub-card cmd-xs">
                <div>
                  <strong>Zone:</strong> {pendingBroadcast.district}
                </div>
                <div>
                  <strong>Severity:</strong> {pendingBroadcast.severity}
                </div>
                <div>
                  <strong>Channels:</strong> {pendingBroadcast.channels.join(', ')}
                </div>
              </div>
              <div className="cmd-row-end">
                <button
                  className="cmd-btn cmd-btn-outline"
                  onClick={() => setPendingBroadcast(null)}
                >
                  Cancel
                </button>
                <button className="cmd-btn cmd-btn-red" onClick={confirmBroadcast}>
                  Confirm & Transmit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CALIBRATION MODAL */}
      {editingGauge && (
        <div className="cmd-modal-overlay">
          <div className="cmd-modal">
            <div className="cmd-modal-head">
              <h3>Calibrate {editingGauge.id}</h3>
              <button onClick={() => setEditingGauge(null)}>✕</button>
            </div>
            <form className="cmd-form-body" onSubmit={saveGaugeCalibration}>
              <div className="cmd-grid-2">
                <div>
                  <label className="cmd-label">Water Level (m)</label>
                  <input
                    type="number"
                    step="0.01"
                    className="cmd-input"
                    value={editingGauge.level}
                    onChange={(e) =>
                      setEditingGauge({ ...editingGauge, level: parseFloat(e.target.value) })
                    }
                  />
                </div>
                <div>
                  <label className="cmd-label">Danger Mark (m)</label>
                  <input
                    type="number"
                    step="0.1"
                    className="cmd-input"
                    value={editingGauge.danger}
                    onChange={(e) =>
                      setEditingGauge({ ...editingGauge, danger: parseFloat(e.target.value) })
                    }
                  />
                </div>
              </div>
              <div className="cmd-row-end">
                <button
                  type="button"
                  className="cmd-btn cmd-btn-outline"
                  onClick={() => setEditingGauge(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="cmd-btn cmd-btn-sky">
                  Apply Calibration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toast && <div className={`cmd-toast toast-${toast.type}`}>{toast.message}</div>}
    </div>
  );
}

export default AdminDashboard;