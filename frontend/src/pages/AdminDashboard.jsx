import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '');

export default function AdminDashboard() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sortBy, setSortBy] = useState('dateDesc');
  const [deletingId, setDeletingId] = useState('');
  const navigate = useNavigate();

  const fetchEnquiries = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch(`${API_BASE_URL}/api/contact`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      if (!res.ok) {
        throw new Error(`Failed to load enquiries (Status ${res.status})`);
      }

      const data = await res.json();
      const list = Array.isArray(data) ? data : data.enquiries || data.data || [];
      setEnquiries(list);
    } catch (err) {
      setError(err.message || 'Error fetching enquiries');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEnquiries();
  }, [fetchEnquiries]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login', { replace: true });
    window.location.reload();
  };

  const handleDelete = async (id) => {
    if (!id) return;
    setDeletingId(id);
    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch(`${API_BASE_URL}/api/contact/${id}`, {
        method: 'DELETE',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      if (!res.ok) {
        throw new Error('Failed to delete enquiry');
      }

      setEnquiries((prev) => prev.filter((item) => (item._id || item.id) !== id));
    } catch (err) {
      setError(err.message || 'Delete failed');
    } finally {
      setDeletingId('');
    }
  };

  const sortedEnquiries = useMemo(() => {
    const copy = [...enquiries];
    copy.sort((a, b) => {
      const dateA = new Date(a.createdAt || a.date || 0).getTime();
      const dateB = new Date(b.createdAt || b.date || 0).getTime();
      if (sortBy === 'dateAsc') return dateA - dateB;
      if (sortBy === 'nameAsc') {
        return (a.fullName || a.name || '').localeCompare(b.fullName || b.name || '');
      }
      return dateB - dateA;
    });
    return copy;
  }, [enquiries, sortBy]);

  const formatDate = (item) => {
    const raw = item.createdAt || item.date;
    if (!raw) return '—';
    const d = new Date(raw);
    if (Number.isNaN(d.getTime())) return String(raw);
    return d.toLocaleDateString('en-GB');
  };

  return (
    <section className="rv-dash-page">
      <style>{`
        .rv-dash-page,
        .rv-dash-page * {
          box-sizing: border-box;
        }
        .rv-dash-page {
          flex: 1 0 auto;
          min-height: 75vh;
          width: 100%;
          margin: 0;
          background-color: #050811;
          background-image:
            radial-gradient(ellipse 80% 45% at 50% -8%, rgba(99, 102, 241, 0.22), transparent 65%),
            linear-gradient(rgba(148, 163, 184, 0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 163, 184, 0.035) 1px, transparent 1px);
          background-size: 100% 100%, 48px 48px, 48px 48px;
          color: #f8fafc;
          padding: 40px 16px 48px;
        }
        .rv-dash-container {
          max-width: 1160px;
          margin: 0 auto;
        }
        .rv-dash-top {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 26px;
        }
        @media (min-width: 640px) {
          .rv-dash-page {
            padding: 52px 24px 56px;
          }
          .rv-dash-top {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
        }
        .rv-dash-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #c7d2fe;
          margin-bottom: 8px;
        }
        .rv-dash-dot {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: #818cf8;
        }
        .rv-dash-title {
          margin: 0 0 4px;
          font-family: var(--heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(26px, 3.4vw, 34px);
          font-weight: 800;
          letter-spacing: -0.025em;
          color: #ffffff;
        }
        .rv-dash-sub {
          margin: 0;
          font-size: 14px;
          color: #94a3b8;
        }
        .rv-dash-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
        }
        .rv-dash-select {
          padding: 9px 12px;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 600;
          background: rgba(15, 23, 42, 0.88);
          color: #f8fafc;
          border: 1px solid rgba(148, 163, 184, 0.22);
          outline: none;
          cursor: pointer;
          transition: border-color 0.2s ease;
        }
        .rv-dash-select:focus {
          border-color: #818cf8;
        }
        .rv-dash-btn {
          padding: 9px 14px;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          border: none;
          transition: transform 0.2s ease, filter 0.2s ease, border-color 0.2s ease;
        }
        .rv-btn-refresh {
          background: rgba(15, 23, 42, 0.88);
          color: #f8fafc;
          border: 1px solid rgba(148, 163, 184, 0.22);
        }
        .rv-btn-refresh:hover {
          border-color: rgba(129, 140, 248, 0.5);
          transform: translateY(-1px);
        }
        .rv-btn-logout {
          background: linear-gradient(135deg, #dc2626, #e11d48);
          color: #ffffff;
          box-shadow: 0 8px 18px -6px rgba(225, 29, 72, 0.45);
        }
        .rv-btn-logout:hover {
          filter: brightness(1.06);
          transform: translateY(-1px);
        }
        .rv-dash-error {
          padding: 12px 16px;
          border-radius: 10px;
          margin-bottom: 18px;
          font-size: 13px;
          background-color: rgba(244, 63, 94, 0.14);
          border: 1px solid rgba(251, 113, 133, 0.4);
          color: #fecdd3;
        }
        .rv-table-wrap {
          width: 100%;
          overflow-x: auto;
          border-radius: 18px;
          background: linear-gradient(165deg, rgba(17, 24, 46, 0.9) 0%, rgba(9, 13, 26, 0.97) 100%);
          border: 1px solid rgba(148, 163, 184, 0.16);
          box-shadow: 0 18px 40px -14px rgba(0, 0, 0, 0.72);
        }
        .rv-table {
          width: 100%;
          min-width: 760px;
          border-collapse: collapse;
          text-align: left;
        }
        .rv-table th,
        .rv-table td {
          padding: 15px 18px;
          font-size: 13.5px;
          border-bottom: 1px solid rgba(148, 163, 184, 0.12);
          vertical-align: top;
        }
        .rv-table th {
          background: rgba(7, 11, 22, 0.78);
          color: #a5b4fc;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .rv-table tbody tr:last-child td {
          border-bottom: none;
        }
        .rv-table tbody tr:hover td {
          background: rgba(99, 102, 241, 0.05);
        }
        .rv-table td {
          color: #e2e8f0;
        }
        .rv-del-btn {
          padding: 6px 12px;
          border-radius: 8px;
          border: 1px solid rgba(251, 113, 133, 0.35);
          background-color: rgba(185, 28, 28, 0.88);
          color: #ffffff;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: filter 0.2s ease, transform 0.2s ease;
        }
        .rv-del-btn:hover:not(:disabled) {
          filter: brightness(1.08);
          transform: translateY(-1px);
        }
        .rv-del-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .rv-empty-msg {
          padding: 32px;
          text-align: center;
          font-size: 14px;
          color: #94a3b8;
        }
      `}</style>

      <div className="rv-dash-container">
        <div className="rv-dash-top">
          <div>
            <div className="rv-dash-eyebrow">
              <span className="rv-dash-dot" />
              <span>RV Tech Studio</span>
            </div>
            <h1 className="rv-dash-title">Admin Dashboard</h1>
            <p className="rv-dash-sub">Manage client enquiries and project requests.</p>
          </div>

          <div className="rv-dash-actions">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rv-dash-select"
              aria-label="Sort enquiries"
            >
              <option value="dateDesc">Newest First</option>
              <option value="dateAsc">Oldest First</option>
              <option value="nameAsc">Client Name (A-Z)</option>
            </select>

            <button
              type="button"
              onClick={fetchEnquiries}
              className="rv-dash-btn rv-btn-refresh"
            >
              Refresh
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="rv-dash-btn rv-btn-logout"
            >
              Logout
            </button>
          </div>
        </div>

        {error && <div className="rv-dash-error">{error}</div>}

        <div className="rv-table-wrap">
          {loading ? (
            <div className="rv-empty-msg">Loading enquiries...</div>
          ) : sortedEnquiries.length === 0 ? (
            <div className="rv-empty-msg">No enquiries found.</div>
          ) : (
            <table className="rv-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Client Name</th>
                  <th>Contact Details</th>
                  <th>Service &amp; Budget</th>
                  <th>Description</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {sortedEnquiries.map((item) => {
                  const id = item._id || item.id;
                  const name = item.fullName || item.name || '—';
                  const email = item.email || '—';
                  const phone = item.phone || '—';
                  const service = item.serviceRequired || item.service || '—';
                  const budget = item.estimatedBudget || item.budget || '—';
                  const desc = item.projectDescription || item.message || '—';

                  return (
                    <tr key={id || `${name}-${email}`}>
                      <td>{formatDate(item)}</td>
                      <td>
                        <strong>{name}</strong>
                      </td>
                      <td>
                        <div>{email}</div>
                        <div style={{ color: '#818cf8', marginTop: '2px' }}>{phone}</div>
                      </td>
                      <td>
                        <div>{service}</div>
                        <div style={{ color: '#94a3b8', marginTop: '2px' }}>{budget}</div>
                      </td>
                      <td style={{ maxWidth: '280px' }}>{desc}</td>
                      <td>
                        <button
                          type="button"
                          onClick={() => handleDelete(id)}
                          disabled={deletingId === id}
                          className="rv-del-btn"
                        >
                          {deletingId === id ? 'Deleting...' : 'Delete'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </section>
  );
}