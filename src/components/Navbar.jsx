export default function Navbar() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        background: 'rgba(26, 26, 46, 0.85)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div style={{
        maxWidth: '1100px',
        margin: '0 auto',
        padding: '0 1.5rem',
        height: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <button
          onClick={() => scrollTo('hero')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--color-text)',
            fontSize: '1.1rem',
            fontWeight: 700,
            fontFamily: 'Noto Sans TC, sans-serif',
          }}
        >
          <span style={{ fontSize: '1.3rem' }}>🎓</span>
          <span style={{ color: 'var(--color-primary-light)' }}>某某班</span>
        </button>

        {/* Nav Links */}
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {[
            { label: '課業機器人', id: 'chatbot', icon: '🤖' },
            { label: '算錢功能', id: 'money', icon: '💰' },
            { label: '危險區域', id: 'prank', icon: '☠️' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              style={{
                background: 'none',
                border: '1px solid transparent',
                borderRadius: '8px',
                padding: '6px 14px',
                cursor: 'pointer',
                color: 'var(--color-text-muted)',
                fontSize: '0.9rem',
                fontFamily: 'Noto Sans TC, sans-serif',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--color-text)';
                e.currentTarget.style.borderColor = 'var(--color-border)';
                e.currentTarget.style.background = 'rgba(124, 58, 237, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--color-text-muted)';
                e.currentTarget.style.borderColor = 'transparent';
                e.currentTarget.style.background = 'none';
              }}
            >
              <span>{item.icon}</span>
              <span style={{ display: 'none' }} className="md-show">{item.label}</span>
              <span style={{}}>{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
