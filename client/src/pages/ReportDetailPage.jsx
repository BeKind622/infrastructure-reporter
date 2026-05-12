import { useEffect, useState } from 'react';
import { useParams, useSearchParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import StatusBadge from '../components/UI/StatusBadge';
import ReportMap from '../components/Map/ReportMap';
import { ISSUE_MAP, STATUSES } from '../utils/constants';
import { SparkleIcon, TrashIcon } from '../components/UI/Icons';

function formatDate(d) {
  return new Date(d).toLocaleString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

export default function ReportDetailPage() {
  const { id }                = useParams();
  const [searchParams]        = useSearchParams();
  const navigate              = useNavigate();
  const [report, setReport]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');
  const [saving, setSaving]   = useState(false);
  const isNew                 = searchParams.get('new') === '1';

  useEffect(() => {
    api.reports.get(id)
      .then(setReport)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  async function changeStatus(status) {
    setSaving(true);
    try {
      const updated = await api.reports.updateStatus(id, status);
      setReport(updated);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!window.confirm('Delete this report? This cannot be undone.')) return;
    try {
      await api.reports.delete(id);
      navigate('/reports');
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <div className="center-box" style={{ minHeight: '60vh' }}><span className="spinner" /></div>;
  if (error)   return <div className="page"><div className="container"><div className="alert alert--error">{error}</div></div></div>;
  if (!report) return null;

  const issue = ISSUE_MAP[report.issueType] || { icon: '🔧', label: report.issueType };

  return (
    <div className="page">
      <div className="container">
        {isNew && (
          <div className="alert alert--success" style={{ marginBottom: '1rem' }}>
            ✓ Report submitted! AI is generating a summary.
          </div>
        )}

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem', gap: '0.75rem' }}>
          <div>
            <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.4px', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
              {issue.icon} {issue.label}
            </p>
            <h1 style={{ fontSize: '1.2rem', fontWeight: 800, lineHeight: 1.3 }}>
              {report.aiMetadata?.summary || report.description || issue.label}
            </h1>
          </div>
          <StatusBadge status={report.status} />
        </div>

        {/* Images */}
        {report.images?.length > 0 && (
          <div className="img-gallery" style={{ marginBottom: '1.25rem' }}>
            {report.images.map((src, i) => (
              <img key={i} src={src} alt={`Photo ${i + 1}`} />
            ))}
          </div>
        )}

        {/* AI Summary */}
        {report.aiMetadata?.summary && (
          <div className="ai-box" style={{ marginBottom: '1.25rem' }}>
            <div className="ai-box__label">
              <SparkleIcon style={{ width: 12, height: 12 }} /> AI Summary
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>{report.aiMetadata.summary}</p>
            {report.aiMetadata.tags?.length > 0 && (
              <div className="ai-tags">
                {report.aiMetadata.tags.map(t => <span key={t} className="ai-tag">{t}</span>)}
              </div>
            )}
          </div>
        )}

        {/* Details */}
        <div className="dl" style={{ marginBottom: '1.25rem' }}>
          {report.description && (
            <div className="dl__item">
              <span className="dl__label">Description</span>
              <p className="dl__value">{report.description}</p>
            </div>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="dl__item">
              <span className="dl__label">Severity</span>
              <span className="dl__value" style={{ textTransform: 'capitalize' }}>{report.severity}</span>
            </div>
            <div className="dl__item">
              <span className="dl__label">Submitted</span>
              <span className="dl__value">{formatDate(report.createdAt)}</span>
            </div>
          </div>
          {report.location?.address && (
            <div className="dl__item">
              <span className="dl__label">Location</span>
              <span className="dl__value">📍 {report.location.address}</span>
            </div>
          )}
          {report.reporter?.name && (
            <div className="dl__item">
              <span className="dl__label">Reported by</span>
              <span className="dl__value">{report.reporter.name}</span>
            </div>
          )}
        </div>

        {/* Map */}
        {report.location && (
          <div style={{ marginBottom: '1.25rem' }}>
            <p className="dl__label" style={{ marginBottom: '0.5rem' }}>Location on map</p>
            <ReportMap mode="view" location={report.location} height="200px" />
          </div>
        )}

        {/* Status controls */}
        <div style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1rem', marginBottom: '1.25rem' }}>
          <p style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.625rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.4px' }}>
            Update Status
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {STATUSES.map(s => (
              <button
                key={s.value}
                className={`btn btn--sm${report.status === s.value ? ' btn--primary' : ' btn--outline'}`}
                onClick={() => changeStatus(s.value)}
                disabled={saving || report.status === s.value}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {error && <div className="alert alert--error" style={{ marginBottom: '1rem' }}>{error}</div>}

        {/* Actions */}
        <div style={{ display: 'flex', gap: '0.625rem' }}>
          <Link to="/reports" className="btn btn--outline" style={{ flex: 1 }}>← Back</Link>
          <button className="btn btn--danger btn--sm" onClick={handleDelete} aria-label="Delete report">
            <TrashIcon style={{ width: 15, height: 15 }} />
          </button>
        </div>
      </div>
    </div>
  );
}
