'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const routeLabels: Record<string, string> = {
  '': 'Home',
  projects: 'Projects',
  blog: 'Blog',
  lab: 'Lab',
  resume: 'Resume',
  gallery: 'Gallery',
  stats: 'Stats',
  chat: 'Chat',
  terminal: 'Terminal',
};

export default function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) return null;

  const items: Array<{ label: string; href: string }> = [
    { label: '~', href: '/' },
  ];

  let currentPath = '';
  for (const seg of segments) {
    currentPath += `/${seg}`;
    items.push({
      label: routeLabels[seg] || seg,
      href: currentPath,
    });
  }

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '11px',
        color: '#555',
        padding: '8px 0',
        marginBottom: '12px',
      }}
    >
      {items.map((item, i) => (
        <span key={item.href} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          {i > 0 && <span style={{ color: '#333' }}>/</span>}
          {i === items.length - 1 ? (
            <span style={{ color: '#4e9af1' }}>{item.label}</span>
          ) : (
            <Link
              href={item.href}
              style={{ color: '#666', textDecoration: 'none', transition: 'color 0.15s' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#aaa'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = '#666'; }}
            >
              {item.label}
            </Link>
          )}
        </span>
      ))}
    </div>
  );
}
