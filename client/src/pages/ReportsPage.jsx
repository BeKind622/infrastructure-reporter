import { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import ReportList from '../components/Reports/ReportList';
import { api } from '../services/api';
import { ISSUE_TYPES, STATUSES } from '../utils/constants';
import { SearchIcon } from '../components/UI/Icons';

const PAGE_SIZE = 20;

export default function ReportsPage() {
  const [reports, setReports]     = useState([]);
  const [loading, setLoading]     = useState(true);
  const [status, setStatus]       = useState('');
  const [issueType, setIssueType] = useState('');
  const [search, setSearch]       = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [page, setPage]           = useState(1);
  const [total, setTotal]         = useState(0);
  const debounceRef               = useRef(null);

  const fetchReports = useCallback(async (pg = 1, reset = false) => {
    setLoading(true);
    try {
      const data = await api.reports.list({ status, issueType, search, limit: PAGE_SIZE, page: pg });
      setReports(prev => reset ? data.reports : [...prev, ...data.reports]);
      setTotal(data.total);
    } catch {
      // keep existing data on error
    } finally {
      setLoading(false);
    }
  }, [status, issueType, search]);

  useEffect(() => {
    setPage(1);
    fetchReports(1, true);
  }, [fetchReports]);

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

  function loadMore() {
    const next = page + 1;
    setPage(next);
    fetchReports(next);
  }

  const hasMore = reports.length < total;

  return (
    <div className="page">
      <div className="container">
        <div className="section-head">
          <h1 style={{ fontSize: '1.35rem', fontWeight: 800 }}>Reports</h1>
          <Link to="/report" className="btn btn--primary btn--sm">+ New</Link>
        </div>

        {/* Search */}
        <div className="search-bar" style={{ marginBottom: '0.875rem' }}>
          <SearchIcon style={{ width: 16, height: 16, flexShrink: 0, color: 'var(--text-muted)' }} />
          <input
            className="search-bar__input"
            type="search"
            placeholder="Search reports…"
            value={searchInput}
            onChange={handleSearchInput}
            aria-label="Search reports"
          />
          {searchInput && (
            <button
              className="search-bar__clear"
              onClick={clearSearch}
              aria-label="Clear search"
            >×</button>
          )}
        </div>

        {/* Status filter */}
        <div className="chip-bar" style={{ marginBottom: '0.625rem' }} role="group" aria-label="Filter by status">
          <button className={`chip${!status ? ' chip--active' : ''}`} onClick={() => setStatus('')}>All</button>
          {STATUSES.map(s => (
            <button
              key={s.value}
              className={`chip${status === s.value ? ' chip--active' : ''}`}
              onClick={() => setStatus(s.value)}
            >{s.label}</button>
          ))}
        </div>

        {/* Type filter */}
        <div className="chip-bar" style={{ marginBottom: '1.25rem' }} role="group" aria-label="Filter by type">
          <button className={`chip${!issueType ? ' chip--active' : ''}`} onClick={() => setIssueType('')}>All types</button>
          {ISSUE_TYPES.map(t => (
            <button
              key={t.value}
              className={`chip${issueType === t.value ? ' chip--active' : ''}`}
              onClick={() => setIssueType(t.value)}
            >{t.icon} {t.label}</button>
          ))}
        </div>

        {search && !loading && (
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
            {total} result{total !== 1 ? 's' : ''} for "<strong>{search}</strong>"
          </p>
        )}

        <ReportList reports={reports} loading={loading && page === 1} />

        {hasMore && !loading && (
          <button
            className="btn btn--outline btn--full"
            style={{ marginTop: '1rem' }}
            onClick={loadMore}
          >
            Load more ({total - reports.length} remaining)
          </button>
        )}

        {loading && page > 1 && (
          <div className="center-box"><span className="spinner" /></div>
        )}
      </div>
    </div>
  );
}
