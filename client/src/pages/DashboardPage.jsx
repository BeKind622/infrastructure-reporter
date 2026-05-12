import { useEffect, useState, useCallback, useRef } from 'react';
import ReportMap from '../components/Map/ReportMap';
import ReportCard from '../components/Reports/ReportCard';
import { api } from '../services/api';
import { ISSUE_TYPES, STATUSES } from '../utils/constants';
import { SearchIcon } from '../components/UI/Icons';

export default function DashboardPage() {
  const [reports, setReports]     = useState([]);
  const [loading, setLoading]     = useState(true);
  const [status, setStatus]       = useState('');
  const [issueType, setIssueType] = useState('');
  const [search, setSearch]       = useState('');
  const [searchInput, setSearchInput] = useState('');
  const debounceRef               = useRef(null);

  const fetchReports = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.reports.list({ status, issueType, search, limit: 200 });
      setReports(data.reports);
    } catch {
      // keep existing
    } finally {
      setLoading(false);
    }
  }, [status, issueType, search]);

  useEffect(() => { fetchReports(); }, [fetchReports]);

  function handleSearchInput(e) {
    const val = e.target.value;
    setSearchInput(val);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => setSearch(val.trim()), 400);
  }

  function clearSearch() {
    setSearchInput('');
    setSearch('');
  }

  const total    = reports.length;
  const openCount = reports.filter(r => r.status === 'new').length;
  const resolved  = reports.filter(r => r.status === 'resolved').length;

  return (
    <div className="page--fill">
      <div className="dashboard">
        <div className="dashboard__map">
          {loading ? (
            <div className="center-box" style={{ height: '100%' }}>
              <span className="spinner" />
            </div>
          ) : (
            <ReportMap mode="dashboard" reports={reports} />
          )}
        </div>

        <div className="dashboard__panel">
          {/* Stats */}
          <div className="stat-row">
            <div className="stat">
              <div className="stat__val" style={{ color: 'var(--primary)' }}>{total}</div>
              <div className="stat__lbl">Total</div>
            </div>
            <div className="stat">
              <div className="stat__val" style={{ color: 'var(--warning)' }}>{openCount}</div>
              <div className="stat__lbl">New</div>
            </div>
            <div className="stat">
              <div className="stat__val" style={{ color: 'var(--success)' }}>{resolved}</div>
              <div className="stat__lbl">Resolved</div>
            </div>
          </div>

          {/* Search */}
          <div className="search-bar" style={{ marginBottom: '0.75rem' }}>
            <SearchIcon style={{ width: 15, height: 15, flexShrink: 0, color: 'var(--text-muted)' }} />
            <input
              className="search-bar__input"
              type="search"
              placeholder="Search map…"
              value={searchInput}
              onChange={handleSearchInput}
              aria-label="Search reports"
            />
            {searchInput && (
              <button className="search-bar__clear" onClick={clearSearch} aria-label="Clear search">×</button>
            )}
          </div>

          {/* Filters */}
          <p style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.4px', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
            Filter map
          </p>
          <div className="chip-bar" style={{ marginBottom: '0.5rem' }}>
            <button className={`chip${!status ? ' chip--active' : ''}`} onClick={() => setStatus('')}>All</button>
            {STATUSES.map(s => (
              <button key={s.value} className={`chip${status === s.value ? ' chip--active' : ''}`} onClick={() => setStatus(s.value)}>
                {s.label}
              </button>
            ))}
          </div>
          <div className="chip-bar" style={{ marginBottom: '1rem' }}>
            <button className={`chip${!issueType ? ' chip--active' : ''}`} onClick={() => setIssueType('')}>All types</button>
            {ISSUE_TYPES.map(t => (
              <button key={t.value} className={`chip${issueType === t.value ? ' chip--active' : ''}`} onClick={() => setIssueType(t.value)}>
                {t.icon} {t.label}
              </button>
            ))}
          </div>

          {/* Legend */}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            {[
              { color: '#2563eb', label: 'New' },
              { color: '#d97706', label: 'In Review' },
              { color: '#16a34a', label: 'Resolved' }
            ].map(l => (
              <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: l.color, display: 'inline-block' }} />
                {l.label}
              </div>
            ))}
          </div>

          {/* Recent list */}
          {reports.length > 0 && (
            <>
              <p style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.4px', color: 'var(--text-muted)', marginBottom: '0.625rem' }}>
                {search ? `${total} result${total !== 1 ? 's' : ''}` : `Showing ${total} report${total !== 1 ? 's' : ''}`}
              </p>
              <div className="report-list">
                {reports.slice(0, 5).map(r => <ReportCard key={r._id} report={r} />)}
              </div>
            </>
          )}

          {!loading && reports.length === 0 && (
            <div className="empty">
              <div className="empty__icon">🗺️</div>
              <div className="empty__text">{search ? `No results for "${search}"` : 'No reports match this filter.'}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
