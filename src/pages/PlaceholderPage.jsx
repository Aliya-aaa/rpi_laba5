import { Link } from 'react-router-dom';

export default function PlaceholderPage({ title }) {
  return (
    <main style={{ padding: '80px 0', flex: 1 }}>
      <div style={{ color: 'var(--accent-orange)', fontSize: '13px', fontWeight: 700, marginBottom: '12px' }}>
        РАЗДЕЛ ПЛАТФОРМЫ
      </div>
      <h1 style={{ fontSize: '42px', marginBottom: '20px' }}>{title}</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '18px', marginBottom: '36px', maxWidth: '600px' }}>
        Содержимое раздела «{title}» находится в разработке. Используйте навигационную панель сверху, чтобы вернуться на главную страницу.
      </p>
      <Link
        to="/"
        style={{
          display: 'inline-block',
          backgroundColor: 'var(--accent-orange)',
          color: 'var(--text-dark)',
          padding: '14px 28px',
          borderRadius: '8px',
          textDecoration: 'none',
          fontWeight: 600,
          fontSize: '14px',
        }}
      >
        Вернуться на главную
      </Link>
    </main>
  );
}