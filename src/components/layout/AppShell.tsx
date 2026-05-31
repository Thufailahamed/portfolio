'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import Footer from '@/components/layout/Footer';
import KernelWidget from '@/components/KernelWidget';
import ConsoleWidget from '@/components/ConsoleWidget';
import CommandPalette from '@/components/command-palette/CommandPalette';
import { CommandPaletteProvider, useCommandPalette } from '@/providers/CommandPaletteProvider';
import { useKeyboardShortcut } from '@/hooks/useKeyboardShortcut';

const ParticleBackground = dynamic(() => import('@/components/three/ParticleBackground'), { ssr: false });

function AppShellInner({ children }: { children: React.ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();
  const { toggle } = useCommandPalette();

  useKeyboardShortcut('k', toggle, { ctrlKey: true });

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) setSidebarCollapsed(true);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const handleToggle = () => setSidebarCollapsed((prev) => !prev);
    window.addEventListener('toggleSidebar', handleToggle);
    return () => window.removeEventListener('toggleSidebar', handleToggle);
  }, []);

  return (
    <>
      <ParticleBackground />
      <Navbar />
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

      <main
        style={{
          marginTop: '40px',
          marginLeft: sidebarCollapsed ? 0 : (isMobile ? 0 : '260px'),
          minHeight: 'calc(100vh - 40px)',
          display: 'flex',
          flexDirection: 'column',
          transition: 'margin-left 0.3s ease',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div style={{ flex: 1, padding: '16px 24px', maxWidth: '1100px', width: '100%', margin: '0 auto', boxSizing: 'border-box' }}>
          {children}
        </div>
        <Footer />
      </main>

      <KernelWidget />
      <ConsoleWidget />
      <CommandPalette />
    </>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <CommandPaletteProvider>
      <AppShellInner>{children}</AppShellInner>
    </CommandPaletteProvider>
  );
}
