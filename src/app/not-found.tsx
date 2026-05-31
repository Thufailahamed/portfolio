import Link from 'next/link';

export default function NotFound() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        fontFamily: "'JetBrains Mono', monospace",
        textAlign: 'center',
        padding: '40px 20px',
      }}
    >
      <div style={{ fontSize: '11px', color: '#6a9955', marginBottom: '16px', letterSpacing: '1px' }}>
        {'// error: cell not found'}
      </div>
      <div
        className="box-corner"
        style={{
          background: 'rgba(14, 16, 24, 0.65)',
          border: '1px solid rgba(255, 255, 255, 0.06)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          padding: '40px 48px',
          borderLeft: '3px solid #ce9178',
        }}
      >
        <h1 style={{ fontSize: '48px', fontWeight: 700, color: '#ce9178', margin: 0, fontFamily: "'JetBrains Mono', monospace" }}>
          404
        </h1>
        <p style={{ color: '#a0a0ab', fontSize: '14px', margin: '12px 0 24px', fontWeight: 300 }}>
          <span style={{ color: '#569cd6' }}>CellNotFoundError</span>: This notebook cell does not exist.
        </p>
        <div
          style={{
            background: 'rgba(14, 16, 24, 0.8)',
            border: '1px solid rgba(255,255,255,0.06)',
            padding: '12px 16px',
            fontSize: '12px',
            color: '#6a9955',
            textAlign: 'left',
            marginBottom: '24px',
          }}
        >
          <div>{'>>> from portfolio import home'}</div>
          <div>{'>>> home.navigate()'}</div>
        </div>
        <Link
          href="/"
          className="btn-glow"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            background: 'linear-gradient(135deg, #4e9af1, #3b7dd8)',
            color: '#fff',
            border: 'none',
            padding: '8px 20px',
            fontSize: '12px',
            textDecoration: 'none',
            fontWeight: 600,
            fontFamily: "'JetBrains Mono', monospace",
            clipPath: 'polygon(6px 0%, calc(100% - 6px) 0%, 100% 6px, 100% calc(100% - 6px), calc(100% - 6px) 100%, 6px 100%, 0% calc(100% - 6px), 0% 6px)',
          }}
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
