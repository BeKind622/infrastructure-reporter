export const ISSUE_TYPES = [
  { value: 'pothole',       label: 'Pothole',       icon: '🕳️' },
  { value: 'road-sign',     label: 'Road Sign',     icon: '⚠️' },
  { value: 'traffic-light', label: 'Traffic Light', icon: '🚦' },
  { value: 'bus-stop',      label: 'Bus Stop',      icon: '🚌' },
  { value: 'public-bin',    label: 'Public Bin',    icon: '🗑️' },
  { value: 'vandalism',     label: 'Vandalism',     icon: '🎨' },
  { value: 'general',       label: 'General',       icon: '🔧' }
];

export const ISSUE_MAP = Object.fromEntries(ISSUE_TYPES.map(t => [t.value, t]));

export const STATUSES = [
  { value: 'new',       label: 'New',       cls: 'badge--new' },
  { value: 'in-review', label: 'In Review', cls: 'badge--in-review' },
  { value: 'resolved',  label: 'Resolved',  cls: 'badge--resolved' }
];

export const STATUS_MAP = Object.fromEntries(STATUSES.map(s => [s.value, s]));

export const SEVERITIES = [
  { value: 'low',    label: 'Low — Minor inconvenience' },
  { value: 'medium', label: 'Medium — Needs attention' },
  { value: 'high',   label: 'High — Safety hazard' }
];

// Map marker colours by status
export const STATUS_COLORS = {
  new:        '#2563eb',
  'in-review':'#d97706',
  resolved:   '#16a34a'
};
