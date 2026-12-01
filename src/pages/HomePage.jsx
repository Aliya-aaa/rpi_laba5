import { useState } from 'react';
import BottomSteps from '../components/Bottom/Bottom';
import './HomePage.css';

export default function HomePage() {
  const [activeCard, setActiveCard] = useState('01');
  const [accentTheme, setAccentTheme] = useState('orange'); 

  return (
    <main className="home">
      <div className="home__subtitle">ИДЕИ И ВОЗМОЖНОСТИ</div>

      <div className="home__hero">
        <div
          className="hero-banner"
          style={{
            backgroundColor:
              accentTheme === 'orange' ? 'var(--accent-orange)' : 'var(--accent-yellow)',
          }}
        >
          <span className="hero-banner__number">{activeCard}</span>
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
            <button
              type="button"
              className="btn-yellow"
              onClick={() =>
                setAccentTheme((prev) => (prev === 'orange' ? 'yellow' : 'orange'))
              }
            >
              Подробнее
            </button>

            <div className="color-tiles">
              <button
                type="button"
                aria-label="Песочный акцент"
                className={`color-tile ${accentTheme === 'yellow' ? 'color-tile--selected' : ''}`}
                onClick={() => setAccentTheme('yellow')}
              >
                <span className="circle circle--yellow" />
              </button>

              <button
                type="button"
                aria-label="Оранжевый акцент"
                className={`color-tile ${accentTheme === 'orange' ? 'color-tile--selected' : ''}`}
                onClick={() => setAccentTheme('orange')}
              >
                <span className="circle circle--orange" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <BottomSteps activeStep={activeCard} onSelectStep={setActiveCard} />
    </main>
  );
}