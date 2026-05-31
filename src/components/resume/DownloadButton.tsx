'use client';

export default function DownloadButton() {
  return (
    <button
      onClick={() => window.print()}
      className="btn-glow box-corner-sm"
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '12px',
        fontWeight: 600,
        padding: '10px 20px',
        background: 'linear-gradient(135deg, #4e9af1, #3b7dd8)',
        color: '#fff',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        letterSpacing: '0.5px',
        clipPath:
          'polygon(8px 0%, calc(100% - 8px) 0%, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0% calc(100% - 8px), 0% 8px)',
        transition: 'all 0.3s ease',
      }}
    >
      <span style={{ fontSize: '14px' }}>{'⬇'}</span>
      Print / Save PDF
    </button>
  );
}
