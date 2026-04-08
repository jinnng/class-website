import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--color-bg)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '24px',
      fontFamily: 'Noto Sans TC, sans-serif',
    }}>
      <div style={{ fontSize: '5rem', marginBottom: '16px' }}>🤖</div>
      <h1 style={{
        fontSize: '4rem',
        fontWeight: 800,
        color: 'var(--color-primary-light)',
        marginBottom: '8px',
      }}>
        404
      </h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: '24px', fontSize: '1rem' }}>
        哎呀，這個頁面不存在！
      </p>
      <Link
        to="/"
        style={{
          padding: '10px 24px',
          background: 'var(--color-primary)',
          color: 'white',
          borderRadius: '8px',
          textDecoration: 'none',
          fontWeight: 600,
          fontSize: '0.95rem',
          transition: 'opacity 0.2s',
        }}
      >
        回到首頁
      </Link>
    </div>
  );
}
