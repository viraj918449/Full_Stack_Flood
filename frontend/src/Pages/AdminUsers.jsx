import { useState } from 'react';

const ROLES = ['Admin', 'Duty Officer', 'Field Warden', 'Citizen'];
const DISTRICTS = ['Matale', 'Kandy', 'Colombo', 'Ratnapura', 'All Districts'];

function AdminUsers({
  users = [],
  onAddUser = () => {},
  onChangeRole = () => {},
  onToggleStatus = () => {},
  onDeleteUser = () => {},
  onResetPassword = () => {},
}) {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [showAddModal, setShowAddModal] = useState(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    role: 'Duty Officer',
    district: 'Matale',
  });

  // Summary counts
  const totalUsers = users.length;
  const adminCount = users.filter((u) => u.role === 'Admin' || u.role === 'Duty Officer').length;
  const activeCount = users.filter((u) => u.status === 'Active').length;
  const suspendedCount = users.filter((u) => u.status === 'Suspended').length;

  const filteredUsers = users.filter((u) => {
    const q = search.toLowerCase();
    const matchSearch =
      (u.name || '').toLowerCase().includes(q) ||
      (u.email || '').toLowerCase().includes(q) ||
      (u.id || '').toLowerCase().includes(q) ||
      (u.district || '').toLowerCase().includes(q);
    const matchRole = roleFilter === 'ALL' || u.role === roleFilter;
    const matchStatus = statusFilter === 'ALL' || u.status === statusFilter;
    return matchSearch && matchRole && matchStatus;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    onAddUser({
      name: form.name.trim(),
      email: form.email.trim(),
      role: form.role,
      district: form.district,
    });
    setForm({ name: '', email: '', role: 'Duty Officer', district: 'Matale' });
    setShowAddModal(false);
  };

  const statusPillClass = (status) => {
    if (status === 'Active') return 'pill-green';
    if (status === 'Suspended') return 'pill-red';
    return 'pill-amber';
  };

  return (
    <div className="cmd-content-stack">
      {/* KPI SUMMARY */}
      <section className="cmd-kpi-grid">
        <div className="cmd-card cmd-kpi-card">
          <div className="cmd-kpi-top">
            <div>
              <span className="cmd-kpi-label">Total Accounts</span>
              <div className="cmd-kpi-val-row">
                <span className="cmd-kpi-val text-sky">{totalUsers}</span>
              </div>
            </div>
            <div className="cmd-kpi-icon">👥</div>
          </div>
          <p className="cmd-kpi-foot">Registered staff & citizens</p>
        </div>

        <div className="cmd-card cmd-kpi-card">
          <div className="cmd-kpi-top">
            <div>
              <span className="cmd-kpi-label">Admins & Duty Officers</span>
              <div className="cmd-kpi-val-row">
                <span className="cmd-kpi-val text-amber">{adminCount}</span>
              </div>
            </div>
            <div className="cmd-kpi-icon">🛡️</div>
          </div>
          <p className="cmd-kpi-foot">Elevated EOC privileges</p>
        </div>

        <div className="cmd-card cmd-kpi-card">
          <div className="cmd-kpi-top">
            <div>
              <span className="cmd-kpi-label">Active Accounts</span>
              <div className="cmd-kpi-val-row">
                <span className="cmd-kpi-val text-green">{activeCount}</span>
              </div>
            </div>
            <div className="cmd-kpi-icon">✅</div>
          </div>
          <p className="cmd-kpi-foot">Permitted to sign in</p>
        </div>

        <div className="cmd-card cmd-kpi-card">
          <div className="cmd-kpi-top">
            <div>
              <span className="cmd-kpi-label">Suspended</span>
              <div className="cmd-kpi-val-row">
                <span className="cmd-kpi-val text-red">{suspendedCount}</span>
              </div>
            </div>
            <div className="cmd-kpi-icon">⛔</div>
          </div>
          <p className="cmd-kpi-foot">Blocked from portal access</p>
        </div>
      </section>

      {/* USERS TABLE CARD */}
      <section className="cmd-card">
        <div className="cmd-card-header">
          <div>
            <h3>👥 User & Admin Access Control</h3>
            <p className="cmd-muted">Manage roles, suspend accounts, or provision new EOC administrators</p>
          </div>

          <div className="cmd-toolbar">
            <input
              type="text"
              className="cmd-input cmd-input-sm"
              placeholder="Search name, email or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="cmd-input cmd-input-sm"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="ALL">All Roles</option>
              {ROLES.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
            <select
              className="cmd-input cmd-input-sm"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="ALL">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
              <option value="Suspended">Suspended</option>
            </select>
            <button
              type="button"
              className="cmd-btn cmd-btn-sky"
              onClick={() => setShowAddModal(true)}
            >
              + Add User / Admin
            </button>
          </div>
        </div>

        <div className="cmd-table-wrap">
          <table className="cmd-table">
            <thead>
              <tr>
                <th>ID / User</th>
                <th>Role (Editable)</th>
                <th>Assigned District</th>
                <th>Status</th>
                <th>Last Login</th>
                <th className="text-right">Controls</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="cmd-muted" style={{ textAlign: 'center', padding: 24 }}>
                    No users match the current search or filters.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u) => {
                  const isPrimaryAdmin = u.id === 'USR-001';
                  return (
                    <tr key={u.id} className={u.status === 'Suspended' ? 'row-dimmed' : ''}>
                      <td>
                        <div className="cmd-bold">
                          {u.name}{' '}
                          <span className="cmd-mono cmd-muted cmd-xs">{u.id}</span>
                        </div>
                        <div className="cmd-muted cmd-xs">{u.email}</div>
                      </td>
                      <td>
                        <select
                          className="cmd-input cmd-input-sm"
                          value={u.role}
                          disabled={isPrimaryAdmin}
                          onChange={(e) => onChangeRole(u.id, e.target.value)}
                          title={isPrimaryAdmin ? 'Primary admin role is locked' : 'Change user role'}
                        >
                          {ROLES.map((r) => (
                            <option key={r} value={r}>{r}</option>
                          ))}
                        </select>
                      </td>
                      <td>{u.district}</td>
                      <td>
                        <span className={`cmd-pill ${statusPillClass(u.status)}`}>
                          {u.status}
                        </span>
                      </td>
                      <td className="cmd-mono cmd-muted cmd-xs">{u.lastLogin}</td>
                      <td className="text-right cmd-nowrap">
                        <button
                          type="button"
                          className="cmd-btn-xs btn-xs-sky"
                          onClick={() => onResetPassword(u)}
                        >
                          Reset PW
                        </button>
                        {!isPrimaryAdmin && (
                          <>
                            <button
                              type="button"
                              className={`cmd-btn-xs ${u.status === 'Suspended' ? 'btn-xs-green' : 'btn-xs-red'}`}
                              onClick={() => onToggleStatus(u.id)}
                            >
                              {u.status === 'Suspended' ? 'Reactivate' : 'Suspend'}
                            </button>
                            <button
                              type="button"
                              className="cmd-btn-xs"
                              onClick={() => onDeleteUser(u.id)}
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ADD USER / ADMIN MODAL */}
      {showAddModal && (
        <div className="cmd-modal-overlay">
          <div className="cmd-modal">
            <div className="cmd-modal-head">
              <h3>Add New User or Admin</h3>
              <button type="button" onClick={() => setShowAddModal(false)}>✕</button>
            </div>
            <form className="cmd-form-body" onSubmit={handleSubmit}>
              <div>
                <label className="cmd-label">Full Name</label>
                <input
                  className="cmd-input"
                  placeholder="e.g. Eng. M. Rajapaksha"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div>
                <label className="cmd-label">Email Address</label>
                <input
                  type="email"
                  className="cmd-input"
                  placeholder="e.g. m.rajapaksha@dmc.gov.lk"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="cmd-grid-2">
                <div>
                  <label className="cmd-label">Role</label>
                  <select
                    className="cmd-input"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                  >
                    {ROLES.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="cmd-label">Assigned District</label>
                  <select
                    className="cmd-input"
                    value={form.district}
                    onChange={(e) => setForm({ ...form, district: e.target.value })}
                  >
                    {DISTRICTS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="cmd-row-end">
                <button
                  type="button"
                  className="cmd-btn cmd-btn-outline"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="cmd-btn cmd-btn-sky">
                  Create Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminUsers;