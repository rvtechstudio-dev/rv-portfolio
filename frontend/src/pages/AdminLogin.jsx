import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '');
const ENV_ADMIN_USER = import.meta.env.VITE_ADMIN_USER || 'admin';
const ENV_ADMIN_PASS = import.meta.env.VITE_ADMIN_PASS || 'admin123';

export default function AdminLogin() {
  const [credentials, setCredentials] = useState({
    username: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const username = credentials.username.trim();
    const password = credentials.password;

    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success !== false) {
        localStorage.setItem('adminToken', data.token || 'rv-admin-authenticated');
        navigate('/admin/dashboard', { replace: true });
        return;
      }

      if (res.status === 401 || res.status === 403 || res.status === 400) {
        throw new Error(data.message || 'Invalid username or password.');
      }

      // Local dev fallback if backend /api/admin/login route isn't added yet (e.g., 404)
      if (username === ENV_ADMIN_USER && password === ENV_ADMIN_PASS) {
        localStorage.setItem('adminToken', 'rv-admin-authenticated');
        navigate('/admin/dashboard', { replace: true });
      } else {
        throw new Error(data.message || 'Invalid username or password.');
      }
    } catch (err) {
      const isNetworkError = err.message === 'Failed to fetch' || err.name === 'TypeError';
      if (isNetworkError && username === ENV_ADMIN_USER && password === ENV_ADMIN_PASS) {
        localStorage.setItem('adminToken', 'rv-admin-authenticated');
        navigate('/admin/dashboard', { replace: true });
      } else {
        setError(err.message || 'Login failed. Please check credentials.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rv-login-page">
      <style>{`
        .rv-login-page,
        .rv-login-page * {
          box-sizing: border-box;
        }
        .rv-login-page {
          flex: 1 0 auto;
          min-height: calc(100vh - 68px);
          width: 100%;
          background-color: #050811;
          background-image:
            radial-gradient(ellipse 80% 45% at 50% -8%, rgba(99, 102, 241, 0.22), transparent 65%),
            linear-gradient(rgba(148, 163, 184, 0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 163, 184, 0.035) 1px, transparent 1px);
          background-size: 100% 100%, 48px 48px, 48px 48px;
          color: #f8fafc;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: clamp(44px, 6vw, 72px) 16px;
        }
        .rv-login-card {
          width: 100%;
          max-width: 430px;
          background: linear-gradient(165deg, rgba(17, 24, 46, 0.92) 0%, rgba(9, 13, 26, 0.98) 100%);
          border: 1px solid rgba(148, 163, 184, 0.16);
          border-radius: 18px;
          padding: 28px 22px;
          box-shadow: 0 18px 42px -14px rgba(0, 0, 0, 0.72);
        }
        @media (min-width: 640px) {
          .rv-login-card {
            padding: 36px 32px;
          }
        }
        .rv-login-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #c7d2fe;
          margin-bottom: 12px;
        }
        .rv-login-dot {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: #818cf8;
        }
        .rv-login-icon {
          width: 48px;
          height: 48px;
          margin: 0 auto 14px;
          border-radius: 12px;
          background: rgba(99, 102, 241, 0.14);
          border: 1px solid rgba(129, 140, 248, 0.32);
          color: #c7d2fe;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 19px;
        }
        .rv-login-header {
          text-align: center;
          margin-bottom: 24px;
        }
        .rv-login-header h1 {
          margin: 0 0 6px;
          font-family: var(--heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 25px;
          font-weight: 800;
          letter-spacing: -0.025em;
          color: #ffffff;
        }
        .rv-login-header p {
          margin: 0;
          font-size: 13.5px;
          line-height: 1.55;
          color: #94a3b8;
        }
        .rv-login-field {
          margin-bottom: 16px;
        }
        .rv-login-label {
          display: block;
          font-size: 12.5px;
          font-weight: 600;
          color: #e2e8f0;
          margin-bottom: 7px;
        }
        .rv-login-input {
          width: 100%;
          background: rgba(7, 11, 22, 0.88);
          color: #f8fafc;
          border: 1px solid rgba(148, 163, 184, 0.22);
          border-radius: 10px;
          padding: 11px 14px;
          font-size: 14px;
          font-family: inherit;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .rv-login-input:focus {
          border-color: #818cf8;
          box-shadow: 0 0 0 3px rgba(129, 140, 248, 0.16);
        }
        .rv-login-error {
          background-color: rgba(244, 63, 94, 0.14);
          color: #fecdd3;
          border: 1px solid rgba(251, 113, 133, 0.4);
          border-radius: 10px;
          padding: 11px 14px;
          font-size: 13px;
          margin-bottom: 16px;
        }
        .rv-login-btn {
          width: 100%;
          margin-top: 6px;
          padding: 12px 16px;
          border: none;
          border-radius: 10px;
          background: linear-gradient(135deg, #4f46e5, #6366f1);
          color: #ffffff;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 10px 24px -6px rgba(79, 70, 229, 0.45);
          transition: transform 0.2s ease, filter 0.2s ease, opacity 0.2s ease;
        }
        .rv-login-btn:hover:not(:disabled) {
          filter: brightness(1.06);
          transform: translateY(-2px);
        }
        .rv-login-btn:disabled {
          opacity: 0.55;
          cursor: not-allowed;
        }
      `}</style>

      <div className="rv-login-card">
        <div className="rv-login-header">
          <div className="rv-login-eyebrow">
            <span className="rv-login-dot" />
            <span>RV Tech Studio</span>
          </div>
          <div className="rv-login-icon">🔒</div>
          <h1>Admin Portal</h1>
          <p>Sign in to manage RV Tech Studio enquiries</p>
        </div>

        {error && <div className="rv-login-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="rv-login-field">
            <label htmlFor="admin-username" className="rv-login-label">
              Username
            </label>
            <input
              id="admin-username"
              type="text"
              name="username"
              value={credentials.username}
              onChange={handleChange}
              required
              autoComplete="username"
              placeholder="admin"
              className="rv-login-input"
            />
          </div>

          <div className="rv-login-field">
            <label htmlFor="admin-password" className="rv-login-label">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
              placeholder="••••••••"
              className="rv-login-input"
            />
          </div>

          <button type="submit" disabled={loading} className="rv-login-btn">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </section>
  );
}