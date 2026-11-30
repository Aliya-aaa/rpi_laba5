import { NavLink } from 'react-router-dom';
import './Header.css';

const NAV_ITEMS = [
  { path: '/', label: 'Главная' },
  { path: '/exposition', label: 'Экспозиция' },
  { path: '/events', label: 'События' },
  { path: '/media', label: 'Медиа' },
  { path: '/history', label: 'История' },
  { path: '/tickets', label: 'Билеты' },
];

export default function Header({ onDetailsClick }) {
  return (
    <header className="header">
      <NavLink to="/" className="header__logo">
        FRAME
      </NavLink>

      <nav className="header__nav">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `header__link ${isActive ? 'header__link--active' : ''}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <button className="header__btn" onClick={onDetailsClick}>
        Подробнее
      </button>
    </header>
  );
}