import './Header.css';

const NAV_ITEMS = ['Главная', 'Экспозиция', 'События', 'Медиа', 'История', 'Билеты'];

export default function Header() {
  return (
    <header className="header">
      <div className="header__logo">FRAME</div>

      <nav className="header__nav">
        {NAV_ITEMS.map((label, index) => (
          <a
            key={label}
            href="#section"
            onClick={(e) => e.preventDefault()}
            className={`header__link ${index === 0 ? 'header__link--active' : ''}`}
          >
            {label}
          </a>
        ))}
      </nav>

      <button type="button" className="header__btn">
        Подробнее
      </button>
    </header>
  );
}