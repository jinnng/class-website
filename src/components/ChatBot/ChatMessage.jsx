import RobotAvatar from './RobotAvatar';

export default function ChatMessage({ role, content }) {
  const isUser = role === 'user';

  return (
    <div style={{
      display: 'flex',
      flexDirection: isUser ? 'row-reverse' : 'row',
      alignItems: 'flex-end',
      gap: '8px',
      marginBottom: '12px',
    }}>
      {!isUser && (
        <div style={{ flexShrink: 0 }}>
          <RobotAvatar size={32} />
        </div>
      )}

      <div style={{
        maxWidth: '75%',
        padding: '10px 14px',
        borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
        background: isUser
          ? 'linear-gradient(135deg, var(--color-primary), #6d28d9)'
          : 'var(--color-surface-2)',
        color: 'var(--color-text)',
        fontSize: '0.9rem',
        lineHeight: 1.6,
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
        boxShadow: isUser
          ? '0 2px 8px rgba(124, 58, 237, 0.3)'
          : '0 2px 8px rgba(0,0,0,0.2)',
      }}>
        {content}
      </div>

      {isUser && (
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--color-accent), var(--color-primary))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.85rem',
          flexShrink: 0,
        }}>
          👤
        </div>
      )}
    </div>
  );
}
