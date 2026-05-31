'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const cellLinks = [
  { num: 1, label: 'Import & Header' }, { num: 2, label: 'Skills' }, { num: 3, label: 'Experience' },
  { num: 4, label: 'Freelance Projects' }, { num: 5, label: 'AI/ML Projects' }, { num: 6, label: 'Mentorship' },
  { num: 7, label: 'Research' }, { num: 8, label: 'Achievements' }, { num: 9, label: 'Education' }, { num: 10, label: 'Contact' },
];

const pageLinks = [
  { label: 'Home', href: '/', icon: '📓' },
  { label: 'Projects', href: '/projects', icon: '📁' },
  { label: 'Blog', href: '/blog', icon: '📝' },
  { label: 'Lab', href: '/lab', icon: '🧪' },
  { label: 'Resume', href: '/resume', icon: '📄' },
  { label: 'Gallery', href: '/gallery', icon: '🖼️' },
  { label: 'Stats', href: '/stats', icon: '📊' },
  { label: 'Chat', href: '/chat', icon: '💬' },
  { label: 'Terminal', href: '/terminal', icon: '⌨️' },
];

interface SidebarProps { collapsed: boolean; onToggle: () => void; }

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const [hoveredCell, setHoveredCell] = useState<number | null>(null);
  const [hoveredPage, setHoveredPage] = useState<string | null>(null);
  const [showCells, setShowCells] = useState(true);
  const pathname = usePathname();
  const isHome = pathname === '/';

  const scrollToCell = (num: number) => {
    const el = document.getElementById(`cell-${num}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <button
        onClick={onToggle}
        style={{
          position: 'fixed',
          top: '48px',
          left: collapsed ? '0px' : '260px',
          zIndex: 1001,
          background: 'rgba(14, 16, 24, 0.95)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderLeft: 'none',
          color: '#999',
          width: '28px',
          height: '28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          fontSize: '12px',
          transition: 'left 0.3s ease',
          borderRadius: '0 4px 4px 0',
        }}
      >{collapsed ? '▸' : '◂'}</button>
      <motion.div
        animate={{ width: collapsed ? 0 : 260, opacity: collapsed ? 0 : 1 }}
        transition={{ duration: 0.3 }}
        style={{
          position: 'fixed',
          top: '40px',
          left: 0,
          bottom: 0,
          background: 'rgba(10, 12, 18, 0.92)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderRight: '1px solid rgba(255,255,255,0.06)',
          overflow: 'hidden',
          zIndex: 999,
          fontFamily: "'JetBrains Mono','Fira Code',monospace",
        }}
      >
        <div style={{ width: '260px', padding: '12px 0' }}>
          {/* Explorer header */}
          <div style={{
            padding: '4px 16px 12px',
            fontSize: '11px',
            color: '#555',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            marginBottom: '8px',
          }}>EXPLORER</div>

          {/* Pages section */}
          <div style={{ padding: '4px 16px', color: '#999', fontSize: '12px' }}>📁 thufail_portfolio/</div>
          {pageLinks.map((page) => {
            const isActive = pathname === page.href || (page.href !== '/' && pathname.startsWith(page.href));
            const isHov = hoveredPage === page.href;
            return (
              <Link
                key={page.href}
                href={page.href}
                onMouseEnter={() => setHoveredPage(page.href)}
                onMouseLeave={() => setHoveredPage(null)}
                style={{
                  display: 'block',
                  padding: '4px 16px 4px 28px',
                  fontSize: '12px',
                  color: isActive ? '#4e9af1' : (isHov ? '#bbb' : '#6a6a6a'),
                  textDecoration: 'none',
                  fontWeight: isActive ? 600 : 400,
                  transition: 'all 0.15s ease',
                  borderLeft: isActive ? '2px solid #4e9af1' : (isHov ? '2px solid #4e9af166' : '2px solid transparent'),
                  background: isActive ? 'rgba(78, 154, 241, 0.06)' : (isHov ? 'rgba(255,255,255,0.03)' : 'transparent'),
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                {page.icon} {page.label}
              </Link>
            );
          })}

          {/* Cell links (only on home page) */}
          {isHome && (
            <>
              <div
                onClick={() => setShowCells(!showCells)}
                style={{
                  padding: '8px 16px 4px',
                  color: '#4e9af1',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  textShadow: '0 0 8px rgba(78, 154, 241, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span style={{ fontSize: '8px', transition: 'transform 0.2s', transform: showCells ? 'rotate(90deg)' : 'rotate(0deg)' }}>▶</span>
                📓 thufail_portfolio.ipynb
              </div>
              {showCells && (
                <div style={{ padding: '4px 0' }}>
                  {cellLinks.map((cell) => {
                    const isHov = hoveredCell === cell.num;
                    return (
                      <div
                        key={cell.num}
                        onClick={() => scrollToCell(cell.num)}
                        onMouseEnter={() => setHoveredCell(cell.num)}
                        onMouseLeave={() => setHoveredCell(null)}
                        style={{
                          padding: '4px 16px 4px ' + (isHov ? '46px' : '48px'),
                          fontSize: '11px',
                          color: isHov ? '#4e9af1' : '#6a6a6a',
                          cursor: 'pointer',
                          transition: 'color 0.15s ease, background 0.15s ease, border-left 0.15s ease',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          borderLeft: isHov ? '2px solid #4e9af1' : '2px solid transparent',
                          background: isHov ? 'rgba(78, 154, 241, 0.06)' : 'transparent',
                        }}
                      >
                        [{cell.num}] {cell.label}
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </motion.div>
    </>
  );
}
