import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ISSUE_TYPES, SEVERITIES } from '../utils/constants';
import { api } from '../services/api';
import { useGeolocation } from '../hooks/useGeolocation';
import ImageUpload from '../components/Form/ImageUpload';
import ReportMap from '../components/Map/ReportMap';
import { LocationIcon } from '../components/UI/Icons';

export default function ReportPage() {
  const navigate = useNavigate();
  const { location, error: geoError, loading: geoLoading, getLocation, setLocation } = useGeolocation();

  const [form, setForm] = useState({
    issueType: '',
    description: '',
    severity: 'medium',
    reporterName: '',
    reporterContact: ''
  });
  const [images, setImages] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [showMap, setShowMap] = useState(false);

  // Auto-request location on mount
  useEffect(() => { getLocation(); }, [getLocation]);

  function setField(key, val) {
    setForm(prev => ({ ...prev, [key]: val }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!form.issueType) { setError('Please select an issue type.'); return; }
    if (!location)       { setError('Please allow location access or set your location on the map.'); return; }

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('issueType',        form.issueType);
      fd.append('description',      form.description);
      fd.append('severity',         form.severity);
      fd.append('lat',              String(location.lat));
      fd.append('lng',              String(location.lng));
      fd.append('address',          location.address || '');
      fd.append('reporterName',     form.reporterName);
      fd.append('reporterContact',  form.reporterContact);
      images.forEach(f => fd.append('images', f));

      const report = await api.reports.create(fd);
      navigate(`/reports/${report._id}?new=1`);
    } catch (err) {
      setError(err.message || 'Submission failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="page">
      <div className="container">
        <h1 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '1.25rem' }}>
          Report an Issue
        </h1>

        <form onSubmit={handleSubmit} noValidate>
          {/* Issue type */}
          <div className="field" style={{ marginBottom: '1.25rem' }}>
            <label className="label">What's the issue? *</label>
            <div className="issue-grid">
              {ISSUE_TYPES.map(t => (
                <button
                  key={t.value}
                  type="button"
                  className={`issue-tile${form.issueType === t.value ? ' issue-tile--active' : ''}`}
                  onClick={() => setField('issueType', t.value)}
                  aria-pressed={form.issueType === t.value}
                >
                  <span className="issue-tile__icon">{t.icon}</span>
                  <span className="issue-tile__label">{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="divider" />

          {/* Description */}
          <div className="field" style={{ marginBottom: '1.25rem' }}>
            <label className="label" htmlFor="desc">
              Description <span className="label-optional">(optional)</span>
            </label>
            <textarea
              id="desc"
              className="input textarea"
              placeholder="Describe the issue — how severe is it? Any hazards?"
              value={form.description}
              onChange={e => setField('description', e.target.value)}
              maxLength={1000}
            />
          </div>

          {/* Severity */}
          <div className="field" style={{ marginBottom: '1.25rem' }}>
            <label className="label" htmlFor="severity">Severity</label>
            <select
              id="severity"
              className="input select"
              value={form.severity}
              onChange={e => setField('severity', e.target.value)}
            >
              {SEVERITIES.map(s => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>

          <div className="divider" />

          {/* Location */}
          <div className="field" style={{ marginBottom: '1rem' }}>
            <label className="label">Location *</label>
            <div className="location-bar">
              <span className={`location-bar__dot${location ? ' location-bar__dot--ok' : ' location-bar__dot--missing'}`} />
              <span className={`location-bar__text${location ? ' location-bar__text--ok' : ''}`}>
                {geoLoading
                  ? 'Detecting your location…'
                  : location?.address
                    ? location.address.split(',').slice(0, 3).join(',')
                    : geoError || 'Location not set'}
              </span>
              <button
                type="button"
                onClick={getLocation}
                style={{ flexShrink: 0, color: 'var(--primary)', fontSize: '0.8rem', fontWeight: 600 }}
                disabled={geoLoading}
              >
                {geoLoading ? '…' : '↻ Refresh'}
              </button>
            </div>

            <button
              type="button"
              className="btn btn--outline btn--sm"
              style={{ marginTop: '0.5rem', width: '100%' }}
              onClick={() => setShowMap(v => !v)}
            >
              <LocationIcon style={{ width: 14, height: 14 }} />
              {showMap ? 'Hide map' : (location ? 'Adjust on map' : 'Set location on map')}
            </button>
          </div>

          {showMap && (
            <div style={{ marginBottom: '1.25rem' }}>
              <ReportMap
                mode="picker"
                location={location}
                onLocationChange={setLocation}
                height="240px"
              />
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.375rem', textAlign: 'center' }}>
                Tap the map to move the pin
              </p>
            </div>
          )}

          <div className="divider" />

          {/* Photos */}
          <div className="field" style={{ marginBottom: '1.25rem' }}>
            <label className="label">
              Photos <span className="label-optional">(up to 5)</span>
            </label>
            <ImageUpload files={images} onChange={setImages} />
          </div>

          <div className="divider" />

          {/* Optional contact */}
          <details style={{ marginBottom: '1.25rem' }}>
            <summary style={{ fontSize: '0.875rem', fontWeight: 600, cursor: 'pointer', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
              Your details (optional)
            </summary>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingTop: '0.5rem' }}>
              <div className="field">
                <label className="label" htmlFor="name">Name</label>
                <input id="name" className="input" type="text" placeholder="Your name" value={form.reporterName} onChange={e => setField('reporterName', e.target.value)} />
              </div>
              <div className="field">
                <label className="label" htmlFor="contact">Email or Phone</label>
                <input id="contact" className="input" type="text" placeholder="For follow-up only" value={form.reporterContact} onChange={e => setField('reporterContact', e.target.value)} />
              </div>
            </div>
          </details>

          {error && <div className="alert alert--error" style={{ marginBottom: '1rem' }}>{error}</div>}

          <button
            type="submit"
            className="btn btn--primary btn--full btn--lg"
            disabled={submitting}
          >
            {submitting ? 'Submitting…' : '✓ Submit Report'}
          </button>

          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '0.75rem' }}>
            AI will generate a summary of your report automatically.
          </p>
        </form>
      </div>
    </div>
  );
}
