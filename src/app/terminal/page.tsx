'use client';

import Breadcrumbs from '@/components/layout/Breadcrumbs';
import Terminal from '@/components/terminal/Terminal';

export default function TerminalPage() {
  return (
    <div className="page-enter">
      <Breadcrumbs />
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '11px',
          color: '#6a9955',
          marginBottom: '6px',
        }}
      >
        {'// interactive terminal emulator'}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
        <span style={{ color: '#888', fontSize: '12px', fontFamily: "'JetBrains Mono', monospace" }}>In [11]:</span>
        <h1 style={{ fontSize: '20px', fontWeight: 700, color: '#fff', margin: 0, fontFamily: "'Inter', sans-serif" }}>
          Terminal
        </h1>
      </div>
      <Terminal />
    </div>
  );
}
