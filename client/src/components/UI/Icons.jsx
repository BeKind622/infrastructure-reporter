const s = { fill: 'none', stroke: 'currentColor', strokeWidth: '2', strokeLinecap: 'round', strokeLinejoin: 'round' };

export const HomeIcon = (p) => (
  <svg viewBox="0 0 24 24" {...s} {...p}>
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

export const ListIcon = (p) => (
  <svg viewBox="0 0 24 24" {...s} {...p}>
    <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/>
    <line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/>
    <line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
  </svg>
);

export const PlusIcon = (p) => (
  <svg viewBox="0 0 24 24" {...s} strokeWidth="2.5" {...p}>
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

export const MapIcon = (p) => (
  <svg viewBox="0 0 24 24" {...s} {...p}>
    <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>
    <line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>
  </svg>
);

export const LocationIcon = (p) => (
  <svg viewBox="0 0 24 24" {...s} {...p}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

export const CameraIcon = (p) => (
  <svg viewBox="0 0 24 24" {...s} {...p}>
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
    <circle cx="12" cy="13" r="4"/>
  </svg>
);

export const ChatIcon = (p) => (
  <svg viewBox="0 0 24 24" {...s} {...p}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
);

export const SendIcon = (p) => (
  <svg viewBox="0 0 24 24" {...s} {...p}>
    <line x1="22" y1="2" x2="11" y2="13"/>
    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
);

export const CloseIcon = (p) => (
  <svg viewBox="0 0 24 24" {...s} strokeWidth="2.5" {...p}>
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

export const ChevronRightIcon = (p) => (
  <svg viewBox="0 0 24 24" {...s} {...p}><polyline points="9 18 15 12 9 6"/></svg>
);

export const SparkleIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" {...p}>
    <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z"/>
  </svg>
);

export const TrashIcon = (p) => (
  <svg viewBox="0 0 24 24" {...s} {...p}>
    <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
  </svg>
);

export const CheckIcon = (p) => (
  <svg viewBox="0 0 24 24" {...s} strokeWidth="2.5" {...p}>
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

export const SearchIcon = (p) => (
  <svg viewBox="0 0 24 24" {...s} {...p}>
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);
