import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import './UserProfile.css';

function UserProfile() {
  const { theme, toggleTheme } = useTheme();
  const [savedToast, setSavedToast] = useState(null);

  const [profile, setProfile] = useState({
    fullName: 'K. Bandara',
    email: 'k.bandara@gmail.com',
    phone: '+94 77 123 4567',
    district: 'Matale',
    division: 'Matale Four Gravets',
    emergencyContact: '+94 71 987 6543',
    alertSms: true,
    alertEmail: true,
    alertLevel: 'Warning (Level 3+)',
  });

  const [passwords, setPasswords] = useState({
    current: '',
    next: '',
    confirm: '',
  });

  const showToast = (msg, type = 'success') => {
    setSavedToast({ msg, type });
    setTimeout(() => setSavedToast(null), 3500);
  };

  const handleProfileSave = (e) => {
    e.preventDefault();
    showToast('Profile and alert preferences saved successfully!');
  };

  const handlePasswordSave = (e) => {
    e.preventDefault();
    if (passwords.next !== passwords.confirm) {
      showToast('New passwords do not match!', 'error');
      return;
    }
    setPasswords({ current: '', next: '', confirm: '' });
    showToast('Password updated successfully!');
  };

  const initials = profile.fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="up-page">
      {/* HEADER */}
      <header className="up-header">
        <div className="up-header-inner">
          <Link to="/public-dashboard" className="up-brand">
            <svg width="26" height="18" viewBox="0 0 28 20" fill="none">
              <path
                d="M2 5C5 5 5 2 8 2C11 2 11 5 14 5C17 5 17 2 20 2C23 2 23 5 26 5M2 10C5 10 5 7 8 7C11 7 11 10 14 10C17 10 17 7 20 7C23 7 23 10 26 10M2 15C5 15 5 12 8 12C11 12 11 15 14 15C17 15 17 12 20 12C23 12 23 15 26 15"
                stroke="#2b6cb0"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
            <span>GangaAlert</span>
          </Link>

          <div className="up-header-actions">
            <button type="button" className="up-btn-outline" onClick={toggleTheme}>
              {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
            </button>
            <Link to="/public-dashboard" className="up-btn-outline">
              ← Back to Dashboard
            </Link>
            <Link to="/login" className="up-btn-danger">
              Sign Out
            </Link>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="up-main">
        {/* LEFT SUMMARY CARD */}
        <aside className="up-card up-summary">
          <div className="up-avatar">{initials}</div>
          <h2 className="up-name">{profile.fullName}</h2>
          <p className="up-muted">{profile.email}</p>
          <span className="up-role-badge">Citizen Member</span>

          <div className="up-summary-stats">
            <div className="up-stat">
              <span>Primary District</span>
              <strong>{profile.district}</strong>
            </div>
            <div className="up-stat">
              <span>Alert Threshold</span>
              <strong>{profile.alertLevel}</strong>
            </div>
            <div className="up-stat">
              <span>Reports Submitted</span>
              <strong>3 Verified</strong>
            </div>
          </div>
        </aside>

        {/* RIGHT FORMS */}
        <section className="up-forms">
          {/* PERSONAL DETAILS */}
          <form className="up-card" onSubmit={handleProfileSave}>
            <div className="up-card-head">
              <h3>Personal Information & Location</h3>
              <p className="up-muted">Used to send accurate river basin flood warnings to your area</p>
            </div>

            <div className="up-grid-2">
              <div className="up-field">
                <label>Full Name</label>
                <input
                  type="text"
                  required
                  value={profile.fullName}
                  onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                />
              </div>
              <div className="up-field">
                <label>Email Address</label>
                <input
                  type="email"
                  required
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                />
              </div>
              <div className="up-field">
                <label>Mobile Number (SMS Alerts)</label>
                <input
                  type="text"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                />
              </div>
              <div className="up-field">
                <label>Emergency Contact</label>
                <input
                  type="text"
                  value={profile.emergencyContact}
                  onChange={(e) => setProfile({ ...profile, emergencyContact: e.target.value })}
                />
              </div>
              <div className="up-field">
                <label>Home District</label>
                <select
                  value={profile.district}
                  onChange={(e) => setProfile({ ...profile, district: e.target.value })}
                >
                  <option value="Matale">Matale District</option>
                  <option value="Kandy">Kandy District</option>
                  <option value="Colombo">Colombo District</option>
                  <option value="Ratnapura">Ratnapura District</option>
                </select>
              </div>
              <div className="up-field">
                <label>DS Division / Town</label>
                <input
                  type="text"
                  value={profile.division}
                  onChange={(e) => setProfile({ ...profile, division: e.target.value })}
                />
              </div>
            </div>

            <div className="up-divider" />

            <h4>Alert Preferences</h4>
            <div className="up-pref-row">
              <label className="up-check">
                <input
                  type="checkbox"
                  checked={profile.alertSms}
                  onChange={(e) => setProfile({ ...profile, alertSms: e.target.checked })}
                />
                <span>Receive SMS flood alerts</span>
              </label>
              <label className="up-check">
                <input
                  type="checkbox"
                  checked={profile.alertEmail}
                  onChange={(e) => setProfile({ ...profile, alertEmail: e.target.checked })}
                />
                <span>Receive Email bulletins</span>
              </label>
            </div>

            <div className="up-field" style={{ maxWidth: 280, marginTop: 12 }}>
              <label>Minimum Alert Level</label>
              <select
                value={profile.alertLevel}
                onChange={(e) => setProfile({ ...profile, alertLevel: e.target.value })}
              >
                <option value="Watch (Level 2+)">Watch (Level 2+)</option>
                <option value="Warning (Level 3+)">Warning (Level 3+)</option>
                <option value="Severe (Level 4 Only)">Severe (Level 4 Only)</option>
              </select>
            </div>

            <div className="up-actions">
              <button type="submit" className="up-btn-primary">
                Save Profile Changes
              </button>
            </div>
          </form>

          {/* SECURITY / PASSWORD */}
          <form className="up-card" onSubmit={handlePasswordSave}>
            <div className="up-card-head">
              <h3>Security & Password</h3>
              <p className="up-muted">Keep your GangaAlert account secure</p>
            </div>

            <div className="up-grid-3">
              <div className="up-field">
                <label>Current Password</label>
                <input
                  type="password"
                  required
                  value={passwords.current}
                  onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                />
              </div>
              <div className="up-field">
                <label>New Password</label>
                <input
                  type="password"
                  required
                  value={passwords.next}
                  onChange={(e) => setPasswords({ ...passwords, next: e.target.value })}
                />
              </div>
              <div className="up-field">
                <label>Confirm New Password</label>
                <input
                  type="password"
                  required
                  value={passwords.confirm}
                  onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                />
              </div>
            </div>

            <div className="up-actions">
              <button type="submit" className="up-btn-primary">
                Update Password
              </button>
            </div>
          </form>
        </section>
      </main>

      {savedToast && (
        <div className={`up-toast ${savedToast.type === 'error' ? 'up-toast-err' : ''}`}>
          {savedToast.msg}
        </div>
      )}
    </div>
  );
}

export default UserProfile;