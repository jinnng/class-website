export default function TypingIndicator() {
  const dotStyle = (delay) => ({
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: 'var(--color-primary-light)',
    display: 'inline-block',
    animation: `typing 1.4s ease-in-out ${delay} infinite`,
  });

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      padding: '12px 16px',
      background: 'var(--color-surface-2)',
      borderRadius: '18px 18px 18px 4px',
      width: 'fit-content',
    }}>
      <span style={dotStyle('0s')} />
      <span style={dotStyle('0.2s')} />
      <span style={dotStyle('0.4s')} />
    </div>
  );
}
