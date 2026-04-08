import { useRef, useState } from 'react';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export default function ImageUploader({ onImageReady }) {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef(null);

  const processFile = (file) => {
    if (!file) return;
    if (!ALLOWED_TYPES.includes(file.type)) {
      alert('請上傳 JPG、PNG 或 WebP 格式的圖片！');
      return;
    }
    if (file.size > MAX_SIZE) {
      alert('圖片太大了！請壓縮至 5MB 以下再試一次。');
      return;
    }
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const base64 = reader.result.split(',')[1];
      const previewUrl = reader.result;
      onImageReady({ base64, mimeType: file.type, previewUrl });
    };
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    processFile(file);
  };

  const handleChange = (e) => {
    processFile(e.target.files[0]);
  };

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
      style={{
        border: `2px dashed ${isDragOver ? 'var(--color-accent)' : 'var(--color-border)'}`,
        borderRadius: 'var(--radius)',
        padding: '48px 24px',
        textAlign: 'center',
        cursor: 'pointer',
        transition: 'all 0.2s',
        background: isDragOver ? 'rgba(56, 189, 248, 0.05)' : 'rgba(255,255,255,0.02)',
      }}
      onMouseEnter={(e) => {
        if (!isDragOver) e.currentTarget.style.borderColor = 'var(--color-primary-light)';
      }}
      onMouseLeave={(e) => {
        if (!isDragOver) e.currentTarget.style.borderColor = 'var(--color-border)';
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        style={{ display: 'none' }}
        onChange={handleChange}
      />
      <div style={{ fontSize: '3rem', marginBottom: '12px' }}>📷</div>
      <p style={{ color: 'var(--color-text)', fontSize: '1rem', fontWeight: 500, marginBottom: '6px' }}>
        點擊或拖曳圖片到這裡
      </p>
      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
        支援 JPG、PNG、WebP，最大 5MB
      </p>
    </div>
  );
}
