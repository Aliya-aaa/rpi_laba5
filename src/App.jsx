import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import Header from './components/Header/Header';
import HomePage from './pages/HomePage';
import PlaceholderPage from './pages/PlaceholderPage';

function Layout() {
  const navigate = useNavigate();

  return (
    <div className="app-container">
      <div>
        <Header onDetailsClick={() => navigate('/exposition')} />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/exposition" element={<PlaceholderPage title="Экспозиция" />} />
          <Route path="/events" element={<PlaceholderPage title="События" />} />
          <Route path="/media" element={<PlaceholderPage title="Медиа" />} />
          <Route path="/history" element={<PlaceholderPage title="История" />} />
          <Route path="/tickets" element={<PlaceholderPage title="Билеты" />} />
        </Routes>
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
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}