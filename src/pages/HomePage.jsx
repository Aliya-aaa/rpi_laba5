import BottomSteps from '../components/Bottom/Bottom';
import './HomePage.css';

export default function HomePage() {
  return (
    <main className="home">
      <div className="home__subtitle">ИДЕИ И ВОЗМОЖНОСТИ</div>

      <div className="home__hero">
        <div className="hero-banner" style={{ backgroundColor: 'var(--accent-orange)' }}>
          <span className="hero-banner__number">01</span>
          <span className="hero-banner__action">ИССЛЕДУЙТЕ</span>
        </div>

        <div className="hero-content">
          <h1 className="hero-content__title">
            Технологии для
            <br />
            смелых решений
          </h1>

          <p className="hero-content__desc">
            Мы соединяем функциональность, выразительный визуальный
            <br />
            язык и внимание к деталям.
          </p>

          <div className="hero-content__controls">
            <button type="button" className="btn-yellow">
              Подробнее
            </button>

            <div className="color-tiles">
              <div className="color-tile">
                <span className="circle circle--yellow" />
              </div>
              <div className="color-tile">
                <span className="circle circle--orange" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomSteps />
    </main>
  );
}