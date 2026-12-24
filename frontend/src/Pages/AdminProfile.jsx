import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

function AdminProfile({ onSaveToast }) {
  const { theme, setTheme } = useTheme();
  const [profile, setProfile] = useState({
    fullName: 'Cmdr. R. Wickramasinghe',
    officerId: 'EOC-04',
    role: 'Senior Duty Officer — National Flood Command',
    district: 'Matale & Upper Mahaweli Basin',
    email: 'r.wickramasinghe@dmc.gov.lk',
    phone: '+94 77 445 8821',
    shiftStatus: 'On Duty (Active)',
    smsAlerts: true,
    sirenAuth: true,
  });

  const handleSave = (e) => {
    e.preventDefault();
    onSaveToast('Admin profile & operational preferences saved!', 'success');
  };

  return (
    <div className="cmd-split-5-7">
      {/* Left Identity Card */}
      <div className="cmd-card cmd-profile-hero">
        <div className="cmd-avatar-lg">RW</div>
        <h2 style={{ marginTop: 12 }}>{profile.fullName}</h2>
        <p className="cmd-mono text-sky">{profile.officerId} • {profile.shiftStatus}</p>
        <p className="cmd-muted cmd-xs" style={{ marginTop: 4 }}>{profile.role}</p>

        <div className="cmd-profile-stats">
          <div>
            <strong>14</strong>
            <span>Alerts Issued</span>
          </div>
          <div>
            <strong>28</strong>
            <span>Reports Verified</span>
          </div>
          <div>
            <strong>99.8%</strong>
            <span>Uptime Ack</span>
          </div>
        </div>

        <div className="cmd-theme-switcher-box">
          <label className="cmd-label">Interface Theme</label>
          <div className="cmd-channel-row">
            <button
              type="button"
              className={`cmd-chip ${theme === 'dark' ? 'active' : ''}`}
              onClick={() => setTheme('dark')}
            >
              🌙 Dark Command Mode
            </button>
            <button
              type="button"
              className={`cmd-chip ${theme === 'light' ? 'active' : ''}`}
              onClick={() => setTheme('light')}
            >
              ☀️ Light Day Mode
            </button>
          </div>
        </div>
      </div>

      {/* Right Settings Form */}
      <div className="cmd-card">
        <div className="cmd-card-header">
          <h3>👤 Duty Officer Profile & Authorization Settings</h3>
        </div>
        <form className="cmd-form-body" onSubmit={handleSave}>
          <div className="cmd-grid-2">
            <div>
              <label className="cmd-label">Full Name</label>
              <input
                className="cmd-input"
                value={profile.fullName}
                onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
              />
            </div>
            <div>
              <label className="cmd-label">Officer Badge ID</label>
              <input className="cmd-input" value={profile.officerId} disabled />
            </div>
          </div>

          <div className="cmd-grid-2">
            <div>
              <label className="cmd-label">Official Email</label>
              <input
                type="email"
                className="cmd-input"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              />
            </div>
            <div>
              <label className="cmd-label">Emergency Phone</label>
              <input
                type="tel"
                className="cmd-input"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              />
            </div>
          </div>

          <div className="cmd-grid-2">
            <div>
              <label className="cmd-label">Assigned Basin / Command Zone</label>
              <select
                className="cmd-input"
                value={profile.district}
                onChange={(e) => setProfile({ ...profile, district: e.target.value })}
              >
                <option>Matale & Upper Mahaweli Basin</option>
                <option>Kandy — Peradeniya Corridor</option>
                <option>Colombo — Lower Kelani Basin</option>
                <option>Ratnapura — Kalu Ganga Valley</option>
              </select>
            </div>
            <div>
              <label className="cmd-label">Shift Status</label>
              <select
                className="cmd-input"
                value={profile.shiftStatus}
                onChange={(e) => setProfile({ ...profile, shiftStatus: e.target.value })}
              >
                <option>On Duty (Active)</option>
                <option>Standby / On Call</option>
                <option>Off Duty</option>
              </select>
            </div>
          </div>

          <div className="cmd-sub-card">
            <label className="cmd-check-row">
              <input
                type="checkbox"
                checked={profile.smsAlerts}
                onChange={(e) => setProfile({ ...profile, smsAlerts: e.target.checked })}
              />
              <span>Receive priority SMS/Email escalations when any gauge crosses Danger Mark</span>
            </label>
            <label className="cmd-check-row">
              <input
                type="checkbox"
                checked={profile.sirenAuth}
                onChange={(e) => setProfile({ ...profile, sirenAuth: e.target.checked })}
              />
              <span>Enable two-step authorization for Level 4 River Siren activation</span>
            </label>
          </div>

          <button type="submit" className="cmd-btn cmd-btn-sky">
            Save Profile Settings
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminProfile;