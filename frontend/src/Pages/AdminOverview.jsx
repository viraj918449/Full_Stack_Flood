import { useState } from 'react';
import { computeGaugeStatus } from '../data/adminData';

function AdminOverview({
  districtFilter,
  alerts,
  gauges,
  reports,
  shelters,
  onOpenBroadcastConfirm,
  onEscalateAlert,
  onToggleAlertActive,
  onAdjustGauge,
  onToggleGaugeMaint,
  onOpenThresholdModal,
  onModerateReport,
  onAdjustShelterOcc,
  onUpdateShelterStatus,
  onToggleShelterSupply,
}) {
  const [composer, setComposer] = useState({
    district: 'Matale (Mahaweli Upper)',
    severity: 'Critical Evacuation',
    channels: ['SMS', 'Cell Broadcast', 'Portal Banner'],
    message:
      "Sudu Ganga has breached 6.80m Danger Level in Matale. Immediate evacuation ordered for low-lying riverside wards to St. Thomas' College.",
  });
  const [gaugeSearch, setGaugeSearch] = useState('');
  const [gaugeStatusFilter, setGaugeStatusFilter] = useState('ALL');

  const toggleChannel = (ch) => {
    setComposer((prev) => ({
      ...prev,
      channels: prev.channels.includes(ch)
        ? prev.channels.filter((item) => item !== ch)
        : [...prev.channels, ch],
    }));
  };

  // KPI metrics
  const activeAlerts = alerts.filter((a) => a.active);
  const criticalCount = activeAlerts.filter((a) => a.severity === 'Critical Evacuation').length;
  const maintCount = gauges.filter((g) => g.maintenance).length;
  const onlineTotal = 48 - maintCount;
  const totalOcc = shelters.reduce((sum, s) => sum + s.occupied, 0);
  const totalCap = shelters.reduce((sum, s) => sum + s.capacity, 0);
  const capPct = Math.round((totalOcc / totalCap) * 100);
  const pendingCount = reports.filter((r) => r.status === 'Pending').length;

  // Filtered lists
  const filteredAlerts = alerts.filter(
    (a) => districtFilter === 'ALL' || a.district.includes(districtFilter)
  );
  const filteredGauges = gauges.filter((g) => {
    const st = computeGaugeStatus(g);
    const matchDistrict = districtFilter === 'ALL' || g.district === districtFilter;
    const matchQ =
      g.id.toLowerCase().includes(gaugeSearch.toLowerCase()) ||
      g.river.toLowerCase().includes(gaugeSearch.toLowerCase()) ||
      g.district.toLowerCase().includes(gaugeSearch.toLowerCase());
    const matchStatus = gaugeStatusFilter === 'ALL' || st === gaugeStatusFilter;
    return matchDistrict && matchQ && matchStatus;
  });
  const filteredReports = reports.filter(
    (r) => districtFilter === 'ALL' || r.district === districtFilter
  );
  const filteredShelters = shelters.filter(
    (s) => districtFilter === 'ALL' || s.district === districtFilter
  );

  const previewBannerClass =
    composer.severity === 'Critical Evacuation'
      ? 'sev-critical-bg'
      : composer.severity === 'Warning'
      ? 'sev-warning-bg'
      : composer.severity === 'Watch'
      ? 'sev-watch-bg'
      : 'sev-advisory-bg';

  return (
    <div className="cmd-content-stack">
      {/* KPI SUMMARY STRIP */}
      <section className="cmd-kpi-grid">
        <div className="cmd-card cmd-kpi-card">
          <div className="cmd-kpi-top">
            <div>
              <span className="cmd-kpi-label">Active Critical Alerts</span>
              <div className="cmd-kpi-val-row">
                <span className="cmd-kpi-val text-red">{criticalCount}</span>
                <span className="cmd-pill pill-red">{activeAlerts.length} Total Active</span>
              </div>
            </div>
            <div className="cmd-kpi-icon icon-red">🚨</div>
          </div>
          <p className="cmd-kpi-foot">Red Level: Matale, Ratnapura</p>
        </div>

        <div className="cmd-card cmd-kpi-card">
          <div className="cmd-kpi-top">
            <div>
              <span className="cmd-kpi-label">Telemetry Sensors Online</span>
              <div className="cmd-kpi-val-row">
                <span className="cmd-kpi-val text-green">
                  {onlineTotal}<small className="cmd-muted">/48</small>
                </span>
                <span className="cmd-pill pill-green">42ms avg</span>
              </div>
            </div>
            <div className="cmd-kpi-icon icon-green">📡</div>
          </div>
          <p className="cmd-kpi-foot">{maintCount} node(s) in maintenance</p>
        </div>

        <div className="cmd-card cmd-kpi-card">
          <div className="cmd-kpi-top">
            <div>
              <span className="cmd-kpi-label">Total Evacuees Sheltered</span>
              <div className="cmd-kpi-val-row">
                <span className="cmd-kpi-val text-sky">{totalOcc.toLocaleString()}</span>
                <span className="cmd-pill pill-sky">{capPct}% Cap</span>
              </div>
            </div>
            <div className="cmd-kpi-icon icon-sky">👥</div>
          </div>
          <div className="cmd-progress-track">
            <div className="cmd-progress-fill fill-sky" style={{ width: `${Math.min(capPct, 100)}%` }} />
          </div>
        </div>

        <div className="cmd-card cmd-kpi-card">
          <div className="cmd-kpi-top">
            <div>
              <span className="cmd-kpi-label">Pending Field Reports</span>
              <div className="cmd-kpi-val-row">
                <span className="cmd-kpi-val text-amber">{pendingCount}</span>
                <span className="cmd-pill pill-amber">Unverified</span>
              </div>
            </div>
            <div className="cmd-kpi-icon icon-amber">⚠️</div>
          </div>
          <p className="cmd-kpi-foot">Awaiting EOC triage & GIS pin</p>
        </div>
      </section>

      {/* ALERT COMPOSER & ACTIVE ALERTS */}
      <section className="cmd-split-5-7">
        <div className="cmd-card">
          <div className="cmd-card-header">
            <h3>📢 Emergency Alert Broadcast Composer</h3>
            <span className="cmd-mono cmd-muted">CAP v1.2</span>
          </div>
          <form
            className="cmd-form-body"
            onSubmit={(e) => {
              e.preventDefault();
              onOpenBroadcastConfirm(composer);
            }}
          >
            <div className="cmd-grid-2">
              <div>
                <label className="cmd-label">Target District / Basin</label>
                <select
                  className="cmd-input"
                  value={composer.district}
                  onChange={(e) => setComposer({ ...composer, district: e.target.value })}
                >
                  <option>Matale (Mahaweli Upper)</option>
                  <option>Kandy (Peradeniya / Getambe)</option>
                  <option>Colombo (Lower Kelani Basin)</option>
                  <option>Ratnapura (Kalu Ganga Valley)</option>
                  <option>All 4 Districts (National)</option>
                </select>
              </div>
              <div>
                <label className="cmd-label">Severity Classification</label>
                <select
                  className="cmd-input"
                  value={composer.severity}
                  onChange={(e) => setComposer({ ...composer, severity: e.target.value })}
                >
                  <option value="Critical Evacuation">Level 4 — Critical Evacuation</option>
                  <option value="Warning">Level 3 — Flood Warning</option>
                  <option value="Watch">Level 2 — Flood Watch</option>
                  <option value="Advisory">Level 1 — General Advisory</option>
                </select>
              </div>
            </div>

            <div>
              <label className="cmd-label">Dissemination Channels</label>
              <div className="cmd-channel-row">
                {['SMS', 'Cell Broadcast', 'Portal Banner', 'Sirens'].map((ch) => (
                  <button
                    type="button"
                    key={ch}
                    className={`cmd-chip ${composer.channels.includes(ch) ? 'active' : ''}`}
                    onClick={() => toggleChannel(ch)}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="cmd-row-between">
                <label className="cmd-label">Official Bulletin Message</label>
                <span className="cmd-mono cmd-muted">{composer.message.length}/240</span>
              </div>
              <textarea
                className="cmd-input"
                rows="3"
                maxLength={240}
                required
                value={composer.message}
                onChange={(e) => setComposer({ ...composer, message: e.target.value })}
              />
            </div>

            <div className="cmd-preview-box">
              <div className="cmd-row-between cmd-mono cmd-muted">
                <span>LIVE PREVIEW</span>
                <span>{composer.channels.join(' • ') || 'No channel'}</span>
              </div>
              <div className={`cmd-preview-banner ${previewBannerClass}`}>
                <span className="cmd-preview-tag">{composer.severity.toUpperCase()}</span>
                <span>{composer.message}</span>
              </div>
            </div>

            <button type="submit" className="cmd-btn cmd-btn-red cmd-btn-full">
              Review & Dispatch Emergency Alert
            </button>
          </form>
        </div>

        <div className="cmd-card">
          <div className="cmd-card-header">
            <h3>🔔 Active Public Alerts & Sirens</h3>
            <span className="cmd-mono text-green">● AUTO-SYNC</span>
          </div>
          <div className="cmd-table-wrap">
            <table className="cmd-table">
              <thead>
                <tr>
                  <th>Alert / District</th>
                  <th>Severity</th>
                  <th>Message & Channels</th>
                  <th>Issued</th>
                  <th className="text-right">Controls</th>
                </tr>
              </thead>
              <tbody>
                {filteredAlerts.map((a) => (
                  <tr key={a.id} className={!a.active ? 'row-dimmed' : ''}>
                    <td>
                      <strong className="cmd-mono">{a.id}</strong>
                      <div className="cmd-muted">{a.district}</div>
                    </td>
                    <td>
                      <span className={`cmd-pill ${a.severity === 'Critical Evacuation' ? 'pill-red' : 'pill-amber'}`}>
                        {a.severity}
                      </span>
                      <div className="cmd-mono cmd-xs">{a.active ? '● LIVE' : '○ STAND DOWN'}</div>
                    </td>
                    <td>
                      <div>{a.message}</div>
                      <div className="cmd-tag-row">
                        {a.channels.map((ch) => (
                          <span key={ch} className="cmd-mini-tag">{ch}</span>
                        ))}
                      </div>
                    </td>
                    <td className="cmd-mono cmd-muted">{a.issued}</td>
                    <td className="text-right cmd-nowrap">
                      {a.active && a.severity !== 'Critical Evacuation' && (
                        <button className="cmd-btn-xs btn-xs-red" onClick={() => onEscalateAlert(a.id)}>
                          Escalate ↑
                        </button>
                      )}
                      <button className="cmd-btn-xs" onClick={() => onToggleAlertActive(a.id)}>
                        {a.active ? 'Deactivate' : 'Re-Arm'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* RIVER GAUGE TELEMETRY TABLE */}
      <section className="cmd-card">
        <div className="cmd-card-header">
          <div>
            <h3>📈 River Gauge Telemetry & Threshold Override</h3>
            <p className="cmd-muted">Live hydro-station stream • Adjust readings or calibrate stage marks</p>
          </div>
          <div className="cmd-toolbar">
            <input
              type="text"
              className="cmd-input cmd-input-sm"
              placeholder="Search station or river..."
              value={gaugeSearch}
              onChange={(e) => setGaugeSearch(e.target.value)}
            />
            <select
              className="cmd-input cmd-input-sm"
              value={gaugeStatusFilter}
              onChange={(e) => setGaugeStatusFilter(e.target.value)}
            >
              <option value="ALL">All Statuses</option>
              <option value="Critical">Critical Only</option>
              <option value="Warning">Warning Only</option>
              <option value="Watch">Watch Only</option>
              <option value="Normal">Normal Only</option>
              <option value="Maintenance">Maintenance</option>
            </select>
          </div>
        </div>
        <div className="cmd-table-wrap">
          <table className="cmd-table">
            <thead>
              <tr>
                <th>Station / River</th>
                <th>District</th>
                <th>Water Level (m)</th>
                <th>Rate of Rise</th>
                <th>Thresholds (W/Wn/D)</th>
                <th>Battery / Sig</th>
                <th>Status</th>
                <th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredGauges.map((g) => {
                const st = computeGaugeStatus(g);
                const pillClass =
                  st === 'Critical' ? 'pill-red' : st === 'Warning' ? 'pill-amber' : st === 'Watch' ? 'pill-yellow' : st === 'Normal' ? 'pill-green' : 'pill-slate';
                return (
                  <tr key={g.id}>
                    <td>
                      <span className="cmd-mono text-sky">{g.id}</span>
                      <div className="cmd-bold">{g.river}</div>
                    </td>
                    <td>{g.district}</td>
                    <td>
                      <div className="cmd-stepper">
                        <button onClick={() => onAdjustGauge(g.id, -0.1)}>-</button>
                        <span className="cmd-mono cmd-bold">{g.level.toFixed(2)}m</span>
                        <button onClick={() => onAdjustGauge(g.id, 0.1)}>+</button>
                      </div>
                    </td>
                    <td className={`cmd-mono ${g.rate >= 0.3 ? 'text-red cmd-bold' : ''}`}>+{g.rate.toFixed(2)} m/hr</td>
                    <td className="cmd-mono cmd-xs">
                      <span className="text-amber">{g.watch.toFixed(1)}</span> / {g.warning.toFixed(1)} / <span className="text-red">{g.danger.toFixed(1)}m</span>
                    </td>
                    <td className="cmd-mono cmd-xs">
                      <div className={g.battery < 50 ? 'text-amber' : 'text-green'}>BAT: {g.battery}%</div>
                      <div className="cmd-muted">SIG: {g.signal}</div>
                    </td>
                    <td><span className={`cmd-pill ${pillClass}`}>{st}</span></td>
                    <td className="text-right cmd-nowrap">
                      <button className="cmd-btn-xs btn-xs-sky" onClick={() => onOpenThresholdModal(g)}>Calibrate</button>
                      <button className="cmd-btn-xs" onClick={() => onToggleGaugeMaint(g.id)}>
                        {g.maintenance ? 'Resume' : 'Maint'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* BOTTOM SPLIT: REPORTS QUEUE & SHELTER CONTROL */}
      <section className="cmd-grid-2">
        <div className="cmd-card">
          <div className="cmd-card-header">
            <h3>🛡️ Citizen Field Reports Queue</h3>
            <span className="cmd-pill pill-amber">{pendingCount} Pending</span>
          </div>
          <div className="cmd-scroll-box">
            {filteredReports.map((r) => (
              <div key={r.id} className="cmd-sub-card">
                <div className="cmd-row-between">
                  <div>
                    <span className="cmd-mono text-sky">{r.id}</span> <strong>{r.type}</strong>
                    <span className="cmd-mini-tag">{r.district}</span>
                  </div>
                  <span className="cmd-pill pill-slate">{r.status}</span>
                </div>
                <div className="cmd-bold cmd-xs">{r.location}</div>
                <p className="cmd-muted cmd-xs">{r.description}</p>
                <div className="cmd-row-between cmd-xs">
                  <span className="cmd-mono cmd-muted">{r.photoTag} • {r.time}</span>
                  {r.status === 'Pending' && (
                    <div className="cmd-btn-group">
                      <button className="cmd-btn-xs btn-xs-green" onClick={() => onModerateReport(r.id, 'Verified')}>Verify</button>
                      <button className="cmd-btn-xs btn-xs-sky" onClick={() => onModerateReport(r.id, 'Rescue Dispatched')}>Dispatch SAR</button>
                      <button className="cmd-btn-xs" onClick={() => onModerateReport(r.id, 'Dismissed')}>Dismiss</button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="cmd-card">
          <div className="cmd-card-header">
            <h3>⛺ Evacuation Shelter Control</h3>
            <span className="cmd-mono cmd-muted">DMC WARDEN SYNC</span>
          </div>
          <div className="cmd-scroll-box">
            {filteredShelters.map((s) => {
              const pct = Math.min(Math.round((s.occupied / s.capacity) * 100), 100);
              const barCls = pct >= 95 ? 'fill-red' : pct >= 80 ? 'fill-amber' : 'fill-green';
              return (
                <div key={s.id} className="cmd-sub-card">
                  <div className="cmd-row-between">
                    <div>
                      <span className="cmd-mono cmd-muted">{s.id}</span> <strong>{s.name}</strong>
                      <div className="cmd-mono cmd-muted cmd-xs">{s.district} • {s.occupied}/{s.capacity} ({pct}%)</div>
                    </div>
                    <select
                      className="cmd-input cmd-input-sm"
                      value={s.status}
                      onChange={(e) => onUpdateShelterStatus(s.id, e.target.value)}
                    >
                      <option>Open</option>
                      <option>Near Full</option>
                      <option>Full</option>
                      <option>Standby</option>
                    </select>
                  </div>
                  <div className="cmd-row-gap">
                    <div className="cmd-progress-track cmd-flex-1">
                      <div className={`cmd-progress-fill ${barCls}`} style={{ width: `${pct}%` }} />
                    </div>
                    <button className="cmd-btn-xs" onClick={() => onAdjustShelterOcc(s.id, -10)}>-10</button>
                    <button className="cmd-btn-xs" onClick={() => onAdjustShelterOcc(s.id, 10)}>+10</button>
                  </div>
                  <div className="cmd-tag-row">
                    {Object.keys(s.supplies).map((sup) => (
                      <button
                        key={sup}
                        className={`cmd-chip-sm ${s.supplies[sup] ? 'urgent' : ''}`}
                        onClick={() => onToggleShelterSupply(s.id, sup)}
                      >
                        {s.supplies[sup] ? '⚠ ' : ''}{sup}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export default AdminOverview;