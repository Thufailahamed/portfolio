'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        background: 'rgba(10, 12, 18, 0.85)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        padding: '12px 24px',
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
        fontSize: '11px',
        color: '#555',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '8px',
        marginTop: 'auto',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ color: '#4e9af1' }}>📓</span>
        <span>Thufail Ahamed © {new Date().getFullYear()}</span>
        <span style={{ color: '#333' }}>|</span>
        <span>Built with Next.js 16 + React 19</span>
      </div>
      <div style={{ display: 'flex', gap: '16px' }}>
        <Link href="https://github.com/Thufailahamed" target="_blank" rel="noopener noreferrer" style={{ color: '#666', textDecoration: 'none', transition: 'color 0.2s' }}
          onMouseEnter={(e) => { e.currentTarget.style.color = '#4e9af1'; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = '#666'; }}
        >GitHub</Link>
        <Link href="https://www.kaggle.com/thufailahamed" target="_blank" rel="noopener noreferrer" style={{ color: '#666', textDecoration: 'none', transition: 'color 0.2s' }}
          onMouseEnter={(e) => { e.currentTarget.style.color = '#4e9af1'; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = '#666'; }}
        >Kaggle</Link>
        <Link href="https://huggingface.co/ThufailAhamed" target="_blank" rel="noopener noreferrer" style={{ color: '#666', textDecoration: 'none', transition: 'color 0.2s' }}
          onMouseEnter={(e) => { e.currentTarget.style.color = '#4e9af1'; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = '#666'; }}
        >HuggingFace</Link>
      </div>
    </footer>
  );
}
