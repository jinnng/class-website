import Navbar from '../components/Navbar';
import ChatBot from '../components/ChatBot/ChatBot';
import MoneyCounter from '../components/MoneyCounter/MoneyCounter';
import PrankZone from '../components/PrankZone/PrankZone';
import RobotAvatar from '../components/ChatBot/RobotAvatar';

function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '80px 1.5rem 40px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decoration */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'min(600px, 90vw)',
        height: 'min(600px, 90vw)',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', maxWidth: '700px', margin: '0 auto' }}>
        {/* Robot */}
        <div className="robot-float" style={{ marginBottom: '24px', display: 'inline-block' }}>
          <RobotAvatar size={100} />
        </div>

        {/* Title */}
        <h1 style={{
          fontSize: 'clamp(2rem, 6vw, 3.5rem)',
          fontWeight: 800,
          lineHeight: 1.2,
          marginBottom: '16px',
          background: 'linear-gradient(135deg, var(--color-text) 30%, var(--color-primary-light) 70%, var(--color-accent))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          歡迎來到某某班
        </h1>

        <p style={{
          fontSize: 'clamp(0.95rem, 2.5vw, 1.1rem)',
          color: 'var(--color-text-muted)',
          maxWidth: '480px',
          margin: '0 auto 40px',
          lineHeight: 1.7,
        }}>
          你的超強班級網頁 🎉<br />
          AI 課業問答 · 算錢神器 · 暗黑整人區
        </p>

        {/* Feature cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '12px',
          maxWidth: '560px',
          margin: '0 auto',
        }}>
          {[
            { icon: '🤖', label: '課業機器人', desc: '問什麼都行', anchor: 'chatbot', color: 'var(--color-primary)' },
            { icon: '💰', label: '算錢功能', desc: 'AI 幫你數', anchor: 'money', color: 'var(--color-accent)' },
            { icon: '☠️', label: '危險區域', desc: '進去有風險', anchor: 'prank', color: '#ef4444' },
          ].map((f) => (
            <button
              key={f.anchor}
              onClick={() => document.getElementById(f.anchor)?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                background: 'var(--color-surface)',
                border: `1px solid var(--color-border)`,
                borderRadius: 'var(--radius)',
                padding: '16px 12px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                textAlign: 'center',
                fontFamily: 'Noto Sans TC, sans-serif',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = f.color;
                e.currentTarget.style.background = `rgba(${f.color === 'var(--color-primary)' ? '124,58,237' : f.color === 'var(--color-accent)' ? '56,189,248' : '239,68,68'}, 0.08)`;
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-border)';
                e.currentTarget.style.background = 'var(--color-surface)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div style={{ fontSize: '1.8rem', marginBottom: '6px' }}>{f.icon}</div>
              <div style={{ color: 'var(--color-text)', fontSize: '0.9rem', fontWeight: 600, marginBottom: '3px' }}>
                {f.label}
              </div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '0.78rem' }}>{f.desc}</div>
            </button>
          ))}
        </div>

        {/* Scroll hint */}
        <div style={{ marginTop: '60px', color: 'var(--color-text-muted)', fontSize: '0.8rem', opacity: 0.6 }}>
          ↓ 往下捲動探索功能
        </div>
      </div>
    </section>
  );
}

function ChatBotSection() {
  return (
    <section id="chatbot" style={{ padding: '80px 0' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(124, 58, 237, 0.1)',
            border: '1px solid rgba(124, 58, 237, 0.3)',
            borderRadius: '20px',
            padding: '6px 16px',
            marginBottom: '16px',
          }}>
            <span>🤖</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--color-primary-light)' }}>Powered by Claude AI</span>
          </div>
          <h2 style={{
            fontSize: 'clamp(1.5rem, 4vw, 2rem)',
            fontWeight: 700,
            color: 'var(--color-text)',
            marginBottom: '10px',
          }}>
            AI 課業問答機器人
          </h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
            遇到不懂的題目？點擊右下角的機器人按鈕，讓小藍幫你解答！
          </p>
        </div>

        {/* Feature highlights */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
        }}>
          {[
            { icon: '📚', title: '各科問答', desc: '數學、國文、英文、理化都行' },
            { icon: '✍️', title: '步驟說明', desc: '條列清晰，讓你一看就懂' },
            { icon: '🌙', title: '24小時', desc: '隨時都能問，不怕打擾老師' },
          ].map((item) => (
            <div key={item.title} style={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius)',
              padding: '20px',
              backdropFilter: 'blur(8px)',
            }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>{item.icon}</div>
              <div style={{ fontWeight: 600, color: 'var(--color-text)', marginBottom: '4px', fontSize: '0.95rem' }}>
                {item.title}
              </div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem', lineHeight: 1.5 }}>
                {item.desc}
              </div>
            </div>
          ))}
        </div>

        <div style={{
          marginTop: '20px',
          textAlign: 'center',
          color: 'var(--color-text-muted)',
          fontSize: '0.9rem',
          padding: '16px',
          background: 'rgba(124, 58, 237, 0.05)',
          border: '1px solid rgba(124, 58, 237, 0.15)',
          borderRadius: 'var(--radius)',
        }}>
          👉 點擊右下角的
          <span style={{ color: 'var(--color-primary-light)', fontWeight: 600 }}>機器人按鈕</span>
          開始和小藍聊天！
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
      <Navbar />
      <HeroSection />
      <ChatBotSection />
      <MoneyCounter />
      <PrankZone />
      <ChatBot />

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        padding: '32px 24px',
        borderTop: '1px solid var(--color-border)',
        color: 'var(--color-text-muted)',
        fontSize: '0.82rem',
        background: 'var(--color-surface)',
      }}>
        <p>某某班 班級網頁 · 技術支援：Claude AI</p>
        <p style={{ marginTop: '4px', opacity: 0.5 }}>⚠️ 本站 API Key 僅供教學展示，請勿公開部署</p>
      </footer>
    </div>
  );
}
