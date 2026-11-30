import Header from './components/Header/Header';
import HomePage from './pages/HomePage';

export default function App() {
  return (
    <div className="app-container">
      <div>
        <Header />
        <HomePage />
      </div>

      <footer
        style={{
          textAlign: 'right',
          color: '#7A7A7A',
          fontSize: '11px',
          fontWeight: 600,
          marginTop: '24px',
          letterSpacing: '0.5px',
        }}
      >
        ВАРИАНТ 07 / 30
      </footer>
    </div>
  );
}