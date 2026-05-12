import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ReportCard from '../components/Reports/ReportCard';
import { api } from '../services/api';

export default function HomePage() {
  const [recent, setRecent]   = useState([]);
  const [stats, setStats]     = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [all, newR, resolved] = await Promise.all([
          api.reports.list({ limit: 3 }),
          api.reports.list({ status: 'new', limit: 1 }),
          api.reports.list({ status: 'resolved', limit: 1 })
        ]);
        setRecent(all.reports);
        setStats({ total: all.total, open: newR.total, resolved: resolved.total });
      } catch {
        // Silent fail — home page still works without stats
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="page">
      <div className="container">
        {/* Hero */}
        <section className="hero">
          <div className="hero__icon">📍</div>
          <h1 className="hero__title">Fix<em>It</em></h1>
          <p className="hero__sub">Report local infrastructure issues in seconds. Powered by AI.</p>
        </section>

        {/* Quick actions */}
        <div className="quick-grid">
          <Link to="/report" className="quick-card quick-card--primary">
            <span className="quick-card__icon">🚧</span>
            <div>
              <div className="quick-card__title">Report an Issue</div>
              <div className="quick-card__desc">Takes under 60 seconds</div>
            </div>
            <span className="quick-card__arrow">→</span>
          </Link>

          <Link to="/reports" className="quick-card">
            <span className="quick-card__icon">📋</span>
            <div className="quick-card__title">Browse Reports</div>
            <div className="quick-card__desc">See all submissions</div>
          </Link>

          <Link to="/dashboard" className="quick-card">
            <span className="quick-card__icon">🗺️</span>
            <div className="quick-card__title">Live Map</div>
            <div className="quick-card__desc">View on a map</div>
          </Link>
        </div>

        {/* Stats */}
        {stats && (
          <div className="stat-row" style={{ marginBottom: '1.5rem' }}>
            <div className="stat">
              <div className="stat__val" style={{ color: 'var(--primary)' }}>{stats.total}</div>
              <div className="stat__lbl">Total</div>
            </div>
            <div className="stat">
              <div className="stat__val" style={{ color: 'var(--warning)' }}>{stats.open}</div>
              <div className="stat__lbl">Open</div>
            </div>
            <div className="stat">
              <div className="stat__val" style={{ color: 'var(--success)' }}>{stats.resolved}</div>
              <div className="stat__lbl">Resolved</div>
            </div>
          </div>
        )}

        {/* Recent reports */}
        <div className="section-head">
          <h2 className="section-title">Recent Reports</h2>
          <Link to="/reports" className="section-link">View all</Link>
        </div>

        {loading ? (
          <div className="center-box"><span className="spinner" /></div>
        ) : recent.length === 0 ? (
          <div className="alert alert--info">
            No reports yet. Be the first to report an issue!
          </div>
        ) : (
          <div className="report-list">
            {recent.map(r => <ReportCard key={r._id} report={r} />)}
          </div>
        )}
      </div>
    </div>
  );
}
