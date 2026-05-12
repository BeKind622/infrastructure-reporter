import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="header__logo">
          Fix<span>It</span>
        </Link>
        <Link
          to="/dashboard"
          style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)' }}
        >
          Dashboard
        </Link>
      </div>
    </header>
  );
}
