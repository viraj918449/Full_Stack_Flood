import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import heroImg from '../assets/Login.jpeg';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    }
  };

  return (
    <div className="login-container">
      {/* Left Hero Panel */}
      <div
        className="login-left"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="login-overlay" />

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

        <div className="hero-content">
          <h1>Warn people before the flood wave arrives</h1>
          <p>
            Officers monitor river stations, review community reports and send
            alerts to downstream villages.
          </p>
        </div>
      </div>

      {/* Right Login Form Panel */}
      <div className="login-right">
        <div className="form-wrapper">
          <h2 className="login-title">LOGIN</h2>

          {error && <p className="error-msg">{error}</p>}

          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="name@example.lk"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <div className="password-field">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <button type="submit" className="login-btn">
              Login
            </button>
          </form>

          <p className="public-link-text">
            Don't have an account?
            <Link to="/signup" className="public-link">
              Sign up here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;