import { useState } from 'react';

function AdminGisMap({ polygons, markers, onCyclePolygon, onAddMarker, onResetMarkers }) {
  const [tool, setTool] = useState('inspect');
  const [coords, setCoords] = useState('7.4675° N, 80.6234° E (WGS84)');

  const colorMap = {
    Critical: { fill: '#EF4444', stroke: '#F87171', pill: 'pill-red' },
    Warning: { fill: '#F59E0B', stroke: '#FBBF24', pill: 'pill-amber' },
    Watch: { fill: '#EAB308', stroke: '#FDE047', pill: 'pill-yellow' },
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    const lat = (7.55 - relY * 0.25).toFixed(4);
    const lon = (80.52 + relX * 0.28).toFixed(4);
    setCoords(`${lat}° N, ${lon}° E (WGS84)`);
  };

  const handleCanvasClick = (e) => {
    if (tool === 'inspect') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 840);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 520);
    onAddMarker(tool, x, y);
  };

  return (
    <div className="cmd-card">
      <div className="cmd-card-header">
        <div>
          <h3>🗺️ Tactical GIS & Hazard Layer Command Map</h3>
          <p className="cmd-muted">Select a tool and click the map to deploy markers or cycle polygon severity</p>
        </div>
        <div className="cmd-toolbar">
          <button className={`cmd-chip ${tool === 'inspect' ? 'active' : ''}`} onClick={() => setTool('inspect')}>
            Inspect / Cycle Zone
          </button>
          <button className={`cmd-chip ${tool === 'road' ? 'active' : ''}`} onClick={() => setTool('road')}>
            + Road Closure
          </button>
          <button className={`cmd-chip ${tool === 'boat' ? 'active' : ''}`} onClick={() => setTool('boat')}>
            + Rescue Boat
          </button>
          <button className="cmd-btn-xs" onClick={onResetMarkers}>Reset Pins</button>
        </div>
      </div>

      <div className="cmd-gis-grid">
        <div className="cmd-gis-canvas">
          <div className="cmd-gis-overlay cmd-mono">
            <div className="text-sky">MODE: {tool.toUpperCase()}</div>
            <div>CURSOR: {coords}</div>
          </div>
          <svg viewBox="0 0 840 520" className="cmd-svg-full" onMouseMove={handleMouseMove} onClick={handleCanvasClick}>
            <g stroke="#334155" strokeWidth="1" fill="none" opacity="0.45">
              <path d="M 30 80 Q 220 30, 410 100 T 800 70" />
              <path d="M 20 220 Q 250 170, 460 230 T 820 200" />
              <path d="M 50 400 Q 300 350, 520 420 T 810 370" />
            </g>
            <g stroke="#64748B" strokeWidth="3" strokeDasharray="6 4" fill="none">
              <path d="M 390 15 L 375 180 L 405 310 L 365 505" />
              <path d="M 60 265 L 310 245 L 550 275 L 790 230" />
            </g>
            {polygons.map((p) => (
              <path
                key={p.id}
                d={p.d}
                fill={colorMap[p.level].fill}
                fillOpacity="0.25"
                stroke={colorMap[p.level].stroke}
                strokeWidth="2"
                strokeDasharray="6 3"
                className="cmd-clickable"
                onClick={(e) => {
                  e.stopPropagation();
                  onCyclePolygon(p.id);
                }}
              />
            ))}
            <g fill="none" strokeLinecap="round">
              <path d="M 110 35 C 185 115, 275 145, 355 230 C 425 305, 510 295, 610 385 C 680 445, 745 470, 815 500" stroke="#0EA5E9" strokeWidth="22" opacity="0.2" />
              <path d="M 110 35 C 185 115, 275 145, 355 230 C 425 305, 510 295, 610 385 C 680 445, 745 470, 815 500" stroke="#0284C7" strokeWidth="9" />
            </g>
            {markers.map((m) => (
              <g key={m.id} transform={`translate(${m.x}, ${m.y})`}>
                <circle r="11" fill={m.type === 'road' ? '#DC2626' : '#0284C7'} stroke="#fff" strokeWidth="2" />
                <text y="3.5" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800">
                  {m.type === 'road' ? 'X' : 'SAR'}
                </text>
                <rect x="-64" y="14" width="128" height="17" rx="4" fill="#111827" stroke="#334155" />
                <text y="26" textAnchor="middle" fill="#F8FAFC" fontSize="9">{m.label}</text>
              </g>
            ))}
          </svg>
        </div>

        <aside className="cmd-gis-side">
          <h4>Flood Polygon Zones</h4>
          {polygons.map((p) => (
            <button key={p.id} className="cmd-list-btn" onClick={() => onCyclePolygon(p.id)}>
              <span>{p.name}</span>
              <span className={`cmd-pill ${colorMap[p.level].pill}`}>{p.level}</span>
            </button>
          ))}
          <h4 style={{ marginTop: 16 }}>Active Tactical Pins ({markers.length})</h4>
          {markers.map((m) => (
            <div key={m.id} className="cmd-list-btn">
              <span>{m.label}</span>
              <span className="cmd-mono text-sky">{m.type.toUpperCase()}</span>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}

export default AdminGisMap;