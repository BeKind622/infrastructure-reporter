import { Link, useLocation } from 'react-router-dom';
import { HomeIcon, ListIcon, PlusIcon, MapIcon } from '../UI/Icons';

const items = [
  { to: '/',         Icon: HomeIcon, label: 'Home' },
  { to: '/reports',  Icon: ListIcon, label: 'Reports' },
  { to: '/report',   Icon: PlusIcon, label: 'Report', isCta: true },
  { to: '/dashboard',Icon: MapIcon,  label: 'Map' }
];

export default function NavBar() {
  const { pathname } = useLocation();

  return (
    <nav className="nav" aria-label="Main navigation">
      {items.map(({ to, Icon, label, isCta }) => {
        const active = pathname === to;
        if (isCta) {
          return (
            <Link key={to} to={to} className={`nav__cta${active ? ' nav__cta--active' : ''}`} aria-label="Report an issue">
              <span className="nav__cta-btn"><Icon /></span>
              <span>{label}</span>
            </Link>
          );
        }
        return (
          <Link key={to} to={to} className={`nav__item${active ? ' nav__item--active' : ''}`}>
            <Icon />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
