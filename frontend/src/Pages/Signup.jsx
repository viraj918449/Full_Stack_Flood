import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import registerHeroImg from '../assets/Signup.jpeg';
import './Signup.css';

function Signup() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    riverBasin: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      await api.post('/auth/signup', {
        name: formData.fullName,
        email: formData.email,
        riverBasin: formData.riverBasin,
        password: formData.password,
      });
      setSuccess('Account request submitted! An administrator will review it before you can sign in.');
      setTimeout(() => navigate('/login'), 2500);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="register-container">
      {/* Left Hero Panel */}
      <div
        className="register-left"
        style={{ backgroundImage: `url(${registerHeroImg})` }}
      >
        <div className="register-overlay" />

        <div className="brand-header">
          <div className="logo-badge">
            <svg width="24" height="18" viewBox="0 0 28 20" fill="none">
              <path
                d="M2 5C5 5 5 2 8 2C11 2 11 5 14 5C17 5 17 2 20 2C23 2 23 5 26 5M2 10C5 10 5 7 8 7C11 7 11 10 14 10C17 10 17 7 20 7C23 7 23 10 26 10M2 15C5 15 5 12 8 12C11 12 11 15 14 15C17 15 17 12 20 12C23 12 23 15 26 15"
                stroke="#2b6cb0"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span className="brand-name">GangaAlert</span>
        </div>

        <div className="hero-content">
          <h1>Help communities stay ahead of floods.</h1>
          <p>
            Monitor river levels, verify local reports and warn downstream
            villages.
          </p>
        </div>
      </div>

      {/* Right Registration Form Panel */}
      <div className="register-right">
        <div className="form-wrapper">
          <h2 className="register-title">SIGN UP</h2>

          <div className="subtitle-block">
            <h3>Create your account</h3>
            <p>An administrator will review your request before you can sign in.</p>
          </div>

          {error && <p className="msg-error">{error}</p>}
          {success && <p className="msg-success">{success}</p>}

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="Enter Your Full Name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="example@gmail.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="riverBasin">River basin</label>
              <select
                id="riverBasin"
                name="riverBasin"
                value={formData.riverBasin}
                onChange={handleChange}
                required
              >
                <option value="">Select basin</option>
                <option value="Kelani River">Kelani River</option>
                <option value="Kalu River">Kalu River</option>
                <option value="Gin River">Gin River</option>
                <option value="Nilwala River">Nilwala River</option>
                <option value="Mahaweli River">Mahaweli River</option>
              </select>
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="Repeat Your Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            <p className="signin-text">
              Already have an account ?{' '}
              <Link to="/login" className="signin-link">
                Sign In
              </Link>
            </p>

            <div className="btn-wrapper">
              <button type="submit" className="register-btn">
                Request Access
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;