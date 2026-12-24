function AdminAuditLog({ logs }) {
  return (
    <div className="cmd-split-8-4">
      <div className="cmd-card">
        <div className="cmd-card-header">
          <h3>📜 EOC Command Audit Trail</h3>
          <span className="cmd-mono cmd-muted">IMMUTABLE DUTY LOG</span>
        </div>
        <div className="cmd-scroll-box">
          {logs.map((item, idx) => (
            <div key={idx} className="cmd-sub-card">
              <div className="cmd-row-between">
                <div>
                  <span className="cmd-pill pill-sky">{item.action}</span>{' '}
                  <span className="cmd-mono cmd-muted cmd-xs">by {item.officer}</span>
                </div>
                <span className="cmd-mono cmd-muted cmd-xs">{item.time}</span>
              </div>
              <p className="cmd-xs" style={{ marginTop: 6 }}>{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="cmd-card">
        <div className="cmd-card-header">
          <h3>🖥️ Telemetry & Alert Gateways</h3>
        </div>
        <div className="cmd-form-body">
          {[
            { name: 'Dialog / Mobitel Cell Broadcast', meta: 'Throughput: 14,200 msg/sec', status: 'ONLINE' },
            { name: 'Irrigation SCADA Telemetry', meta: 'Poll: 60s • 46/48 Active', status: 'ONLINE' },
            { name: 'Met Dept Doppler Radar Feed', meta: 'Gongala & Trincomalee Radars', status: 'SYNCED' },
            { name: 'Public Portal CDN & Edge Cache', meta: 'Concurrent Citizens: 48,920', status: 'HEALTHY' },
          ].map((srv) => (
            <div key={srv.name} className="cmd-sub-card cmd-row-between">
              <div>
                <div className="cmd-bold cmd-xs">{srv.name}</div>
                <div className="cmd-mono cmd-muted cmd-xs">{srv.meta}</div>
              </div>
              <span className="cmd-pill pill-green">{srv.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminAuditLog;