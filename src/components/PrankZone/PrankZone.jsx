import { useState } from 'react';

export default function PrankZone() {
  const [isShaking, setIsShaking] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const handleSkullClick = () => {
    if (isShaking) return;
    setIsShaking(true);
    setClickCount(0);

    let count = 0;
    const total = 50;

    const showNext = () => {
      if (count >= total) {
        setIsShaking(false);
        setClickCount(total);
        return;
      }
      count++;
      setClickCount(count);
      const remaining = total - count + 1;
      window.confirm(`⚠️ 警告！你真的確定嗎？（還剩 ${remaining} 次確認）`);
      // 不管點確認還是取消，都繼續下一個
      if (count < total) {
        setTimeout(showNext, 100);
      } else {
        setTimeout(() => {
          setIsShaking(false);
          alert('🎉 恭喜你點完了！你真的很厲害（或很無聊）😂');
        }, 200);
      }
    };

    showNext();
  };

  return (
    <section
      id="prank"
      style={{
        padding: '80px 0',
        background: 'linear-gradient(180deg, transparent 0%, rgba(10,10,10,0.8) 30%, #0a0a0a 100%)',
      }}
    >
      <div style={{ maxWidth: '700px', margin: '0 auto', padding: '0 1.5rem', textAlign: 'center' }}>
        {/* Danger border */}
        <div style={{
          border: '2px solid rgba(239, 68, 68, 0.4)',
          borderRadius: 'var(--radius)',
          padding: '48px 32px',
          background: 'rgba(10, 10, 10, 0.95)',
          boxShadow: '0 0 40px rgba(239, 68, 68, 0.15), inset 0 0 40px rgba(0,0,0,0.5)',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Corner decorations */}
          {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((pos) => (
            <div key={pos} style={{
              position: 'absolute',
              width: '20px',
              height: '20px',
              borderColor: 'rgba(239, 68, 68, 0.6)',
              borderStyle: 'solid',
              borderWidth: pos.includes('top') && pos.includes('left') ? '2px 0 0 2px'
                : pos.includes('top') ? '2px 2px 0 0'
                : pos.includes('left') ? '0 0 2px 2px'
                : '0 2px 2px 0',
              top: pos.includes('top') ? '12px' : 'auto',
              bottom: pos.includes('bottom') ? '12px' : 'auto',
              left: pos.includes('left') ? '12px' : 'auto',
              right: pos.includes('right') ? '12px' : 'auto',
            }} />
          ))}

          {/* Title */}
          <h2 style={{
            fontSize: 'clamp(1.4rem, 4vw, 2rem)',
            fontWeight: 800,
            color: '#ef4444',
            marginBottom: '8px',
            textShadow: '0 0 20px rgba(239, 68, 68, 0.5)',
            letterSpacing: '2px',
          }}>
            ☠️ 危險區域 ☠️
          </h2>

          <p style={{
            color: '#6b7280',
            fontSize: '0.95rem',
            marginBottom: '8px',
          }}>
            點擊下方按鈕...
          </p>
          <p style={{
            color: '#4b5563',
            fontSize: '0.85rem',
            marginBottom: '40px',
            fontStyle: 'italic',
          }}>
            （後果自負）
          </p>

          {/* Skull Button */}
          <button
            onClick={handleSkullClick}
            className="skull-btn"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: 'clamp(4rem, 12vw, 7rem)',
              lineHeight: 1,
              display: 'block',
              margin: '0 auto 28px',
              filter: 'drop-shadow(0 0 12px rgba(239, 68, 68, 0.4))',
              transition: 'filter 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.filter = 'drop-shadow(0 0 24px rgba(239, 68, 68, 0.8))';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.filter = 'drop-shadow(0 0 12px rgba(239, 68, 68, 0.4))';
            }}
            title="你確定要按嗎？"
          >
            💀
          </button>

          {/* Progress */}
          {clickCount > 0 && (
            <div style={{ marginTop: '16px' }}>
              <div style={{
                height: '4px',
                background: 'rgba(239, 68, 68, 0.2)',
                borderRadius: '2px',
                overflow: 'hidden',
                marginBottom: '8px',
              }}>
                <div style={{
                  height: '100%',
                  width: `${(clickCount / 50) * 100}%`,
                  background: 'linear-gradient(90deg, #ef4444, #f97316)',
                  borderRadius: '2px',
                  transition: 'width 0.1s',
                }} />
              </div>
              <p style={{
                color: '#ef4444',
                fontSize: '0.85rem',
                opacity: 0.8,
              }}>
                {clickCount < 50
                  ? `已確認 ${clickCount} / 50 次...`
                  : '🎉 你真的按完了，太厲害了！'}
              </p>
            </div>
          )}

          {/* Warning text */}
          <div style={{
            marginTop: '24px',
            padding: '10px 16px',
            background: 'rgba(239, 68, 68, 0.05)',
            border: '1px solid rgba(239, 68, 68, 0.15)',
            borderRadius: '8px',
            fontSize: '0.78rem',
            color: '#6b7280',
          }}>
            ⚠️ 此按鈕會連續彈出 50 個確認對話框，請做好心理準備
          </div>
        </div>
      </div>
    </section>
  );
}
