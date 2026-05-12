import { useEffect, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { STATUS_COLORS, ISSUE_MAP } from '../../utils/constants';
import { Link } from 'react-router-dom';

// SVG pin icon factory — avoids Leaflet's broken default icon in Vite
function pinIcon(color, size = [24, 36]) {
  return L.divIcon({
    html: `<svg width="${size[0]}" height="${size[1]}" viewBox="0 0 24 36" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 9 12 24 12 24s12-15 12-24C24 5.37 18.63 0 12 0z"
        fill="${color}" stroke="white" stroke-width="1.5"/>
      <circle cx="12" cy="12" r="4.5" fill="white"/>
    </svg>`,
    className: '',
    iconSize:   size,
    iconAnchor: [size[0] / 2, size[1]],
    popupAnchor:[0, -size[1]]
  });
}

const pickerIcon = pinIcon('#2563eb', [32, 48]);

// Handles map clicks in picker mode
function ClickHandler({ onLocationChange }) {
  useMapEvents({
    async click(e) {
      const { lat, lng } = e.latlng;
      onLocationChange({ lat, lng, address: 'Locating…' });
      try {
        const res  = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`, { headers: { 'Accept-Language': 'en' } });
        const data = await res.json();
        onLocationChange({ lat, lng, address: data.display_name || '' });
      } catch {
        onLocationChange({ lat, lng, address: '' });
      }
    }
  });
  return null;
}

// Auto-pans map to current location
function FlyTo({ lat, lng }) {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng], map.getZoom(), { animate: true });
  }, [lat, lng, map]);
  return null;
}

// Fits map to show all markers
function FitBounds({ reports }) {
  const map = useMap();
  useEffect(() => {
    if (!reports.length) return;
    const bounds = reports.map(r => [r.location.lat, r.location.lng]);
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
  }, [reports, map]);
  return null;
}

// ── Picker mode ──────────────────────────────────────────────────────────────
function PickerMap({ location, onLocationChange, height }) {
  const center = location ? [location.lat, location.lng] : [51.505, -0.09];
  return (
    <div className="map-wrap" style={{ height }}>
      <MapContainer
        center={center}
        zoom={location ? 15 : 12}
        style={{ height: '100%', width: '100%' }}
        zoomControl={true}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='© <a href="https://openstreetmap.org">OpenStreetMap</a>'
        />
        {onLocationChange && <ClickHandler onLocationChange={onLocationChange} />}
        {location && (
          <>
            <FlyTo lat={location.lat} lng={location.lng} />
            <Marker position={[location.lat, location.lng]} icon={pickerIcon} />
          </>
        )}
      </MapContainer>
    </div>
  );
}

// ── Dashboard mode ───────────────────────────────────────────────────────────
function DashboardMap({ reports, height }) {
  return (
    <div style={{ height: height || '100%', width: '100%' }}>
      <MapContainer
        center={[51.505, -0.09]}
        zoom={12}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='© <a href="https://openstreetmap.org">OpenStreetMap</a>'
        />
        <FitBounds reports={reports} />
        {reports.map(r => {
          const color  = STATUS_COLORS[r.status] || '#64748b';
          const issue  = ISSUE_MAP[r.issueType] || { icon: '🔧', label: r.issueType };
          const title  = r.aiMetadata?.summary || r.description || issue.label;
          return (
            <Marker
              key={r._id}
              position={[r.location.lat, r.location.lng]}
              icon={pinIcon(color)}
            >
              <Popup>
                <div style={{ minWidth: 180, fontFamily: 'inherit' }}>
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>
                    {issue.icon} {issue.label}
                  </div>
                  <div style={{ fontSize: 13, color: '#475569', marginBottom: 8, lineHeight: 1.4 }}>
                    {title.length > 80 ? title.slice(0, 80) + '…' : title}
                  </div>
                  <Link
                    to={`/reports/${r._id}`}
                    style={{ fontSize: 13, fontWeight: 600, color: '#2563eb' }}
                  >
                    View report →
                  </Link>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}

// ── View mode (single report) ────────────────────────────────────────────────
function ViewMap({ location, height }) {
  return (
    <div className="map-wrap" style={{ height }}>
      <MapContainer
        center={[location.lat, location.lng]}
        zoom={15}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
        dragging={false}
        scrollWheelZoom={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='© <a href="https://openstreetmap.org">OpenStreetMap</a>'
        />
        <Marker position={[location.lat, location.lng]} icon={pickerIcon} />
      </MapContainer>
    </div>
  );
}

// ── Public API ───────────────────────────────────────────────────────────────
export default function ReportMap({ mode = 'picker', location, onLocationChange, reports = [], height = '260px' }) {
  if (mode === 'dashboard') return <DashboardMap reports={reports} height={height} />;
  if (mode === 'view')      return <ViewMap location={location} height={height} />;
  return <PickerMap location={location} onLocationChange={onLocationChange} height={height} />;
}
