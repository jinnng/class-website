import { useState } from 'react';
import { analyzeMoney } from '../../services/anthropic';
import ImageUploader from './ImageUploader';

export default function MoneyCounter() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleImageReady = async ({ base64, mimeType, previewUrl }) => {
    setImage({ base64, mimeType, previewUrl });
    setResult(null);
    setError(null);
    setIsLoading(true);
    try {
      const data = await analyzeMoney(base64, mimeType);
      if (data.error) {
        setError(data.raw || data.error);
      } else {
        setResult(data);
      }
    } catch {
      setError('哎呀，分析失敗了，請再試一次！');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setImage(null);
    setResult(null);
    setError(null);
  };

  return (
    <section id="money" style={{ padding: '100px 0 60px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 1.5rem' }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(56, 189, 248, 0.1)',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            borderRadius: '20px',
            padding: '6px 16px',
            marginBottom: '16px',
          }}>
            <span>💰</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--color-accent)' }}>AI 視覺辨識</span>
          </div>
          <h2 style={{
            fontSize: 'clamp(1.5rem, 4vw, 2rem)',
            fontWeight: 700,
            color: 'var(--color-text)',
            marginBottom: '10px',
          }}>
            AI 算錢功能
          </h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
            拍下你的零錢，讓 AI 幫你數有多少錢！
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: 'var(--color-surface)',
          borderRadius: 'var(--radius)',
          border: '1px solid var(--color-border)',
          padding: '28px',
          backdropFilter: 'blur(8px)',
        }}>
          {!image ? (
            <ImageUploader onImageReady={handleImageReady} />
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px',
            }}>
              {/* Image Preview */}
              <div>
                <div style={{
                  borderRadius: 'var(--radius)',
                  overflow: 'hidden',
                  border: '1px solid var(--color-border)',
                  marginBottom: '12px',
                }}>
                  <img
                    src={image.previewUrl}
                    alt="上傳的圖片"
                    style={{ width: '100%', display: 'block', maxHeight: '300px', objectFit: 'contain', background: '#000' }}
                  />
                </div>
                <button
                  onClick={handleReset}
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '8px',
                    background: 'var(--color-surface-2)',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-text-muted)',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontFamily: 'Noto Sans TC, sans-serif',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-text)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-muted)'}
                >
                  重新上傳
                </button>
              </div>

              {/* Result */}
              <div>
                {isLoading && (
                  <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                    <div style={{
                      fontSize: '2.5rem',
                      marginBottom: '12px',
                      animation: 'float 1.5s ease-in-out infinite',
                    }}>🔍</div>
                    <p style={{ color: 'var(--color-text-muted)' }}>AI 正在分析中…</p>
                  </div>
                )}

                {error && (
                  <div style={{
                    background: 'rgba(239, 68, 68, 0.1)',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    borderRadius: 'var(--radius)',
                    padding: '20px',
                    color: '#fca5a5',
                    fontSize: '0.9rem',
                  }}>
                    <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>😢</div>
                    {error}
                  </div>
                )}

                {result && !isLoading && (
                  <div>
                    {/* Total */}
                    <div style={{
                      background: 'linear-gradient(135deg, rgba(56,189,248,0.15), rgba(124,58,237,0.15))',
                      border: '1px solid rgba(56,189,248,0.3)',
                      borderRadius: 'var(--radius)',
                      padding: '20px',
                      textAlign: 'center',
                      marginBottom: '16px',
                    }}>
                      <div style={{ fontSize: '0.85rem', color: 'var(--color-accent)', marginBottom: '4px' }}>
                        總金額
                      </div>
                      <div style={{
                        fontSize: 'clamp(2rem, 6vw, 3rem)',
                        fontWeight: 800,
                        color: 'var(--color-text)',
                        letterSpacing: '-1px',
                      }}>
                        NT$ {result.total?.toLocaleString() ?? '—'}
                      </div>
                    </div>

                    {/* Items */}
                    {result.items?.length > 0 && (
                      <div style={{
                        background: 'var(--color-surface-2)',
                        borderRadius: 'var(--radius)',
                        padding: '16px',
                        marginBottom: '12px',
                      }}>
                        <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '10px', fontWeight: 500 }}>
                          明細
                        </div>
                        {result.items.map((item, i) => (
                          <div key={i} style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '6px 0',
                            borderBottom: i < result.items.length - 1 ? '1px solid var(--color-border)' : 'none',
                            fontSize: '0.9rem',
                          }}>
                            <span style={{ color: 'var(--color-text-muted)' }}>
                              {item.denomination} × {item.count}
                            </span>
                            <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>
                              NT$ {item.subtotal?.toLocaleString()}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Note */}
                    {result.note && (
                      <div style={{
                        fontSize: '0.82rem',
                        color: 'var(--color-text-muted)',
                        fontStyle: 'italic',
                        padding: '8px 12px',
                        background: 'rgba(255,255,255,0.03)',
                        borderRadius: '8px',
                        border: '1px solid var(--color-border)',
                      }}>
                        💬 {result.note}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
