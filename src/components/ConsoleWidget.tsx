'use client';

import React, { useState, useEffect, useRef } from 'react';

interface LogEntry {
  timestamp: string;
  source: 'Kernel' | 'System';
  message: string;
}

export function addConsoleLog(source: 'Kernel' | 'System', message: string) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('consoleLogAdded', {
      detail: { source, message }
    }));
  }
}

export default function ConsoleWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([
    { timestamp: '19:28:00', source: 'System', message: 'Jupyter Kernel initialized' },
    { timestamp: '19:28:01', source: 'Kernel', message: 'Python 3 engine ready' },
  ]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setSidebarCollapsed(window.innerWidth < 768);
      
      const checkMobile = () => {
        if (window.innerWidth < 768) {
          setSidebarCollapsed(true);
        }
      };
      window.addEventListener('resize', checkMobile);
      return () => window.removeEventListener('resize', checkMobile);
    }
  }, []);

  useEffect(() => {
    const handleToggle = () => setSidebarCollapsed((prev) => !prev);
    window.addEventListener('toggleSidebar', handleToggle);
    return () => window.removeEventListener('toggleSidebar', handleToggle);
  }, []);

  useEffect(() => {
    const handleNewLog = (e: Event) => {
      const customEvent = e as CustomEvent<{ source: 'Kernel' | 'System'; message: string }>;
      if (customEvent.detail) {
        const time = new Date();
        const timestamp = `${String(time.getHours()).padStart(2, '0')}:${String(time.getMinutes()).padStart(2, '0')}:${String(time.getSeconds()).padStart(2, '0')}`;
        
        setLogs((prev) => [
          ...prev,
          {
            timestamp,
            source: customEvent.detail.source,
            message: customEvent.detail.message,
          }
        ]);
        
        // Auto open on important kernel/system logs to grab user's attention
        setIsOpen(true);
      }
    };

    window.addEventListener('consoleLogAdded', handleNewLog);
    return () => window.removeEventListener('consoleLogAdded', handleNewLog);
  }, []);

  // Sync scroll to bottom when new logs arrive
  useEffect(() => {
    if (isOpen) {
      logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, isOpen]);

  // Log triggers for scroll events
  useEffect(() => {
    let lastScrollTime = 0;
    const handleScroll = () => {
      const now = Date.now();
      if (now - lastScrollTime > 5000) { // limit logging scroll to once every 5 seconds
        addConsoleLog('System', `Notebook scroll event detected at Y: ${window.scrollY}px`);
        lastScrollTime = now;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Log triggers for page routing navigation
  useEffect(() => {
    addConsoleLog('System', `Navigated to page: ${window.location.pathname}`);
  }, []);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="btn-glow"
        style={{
          position: 'fixed',
          bottom: '20px',
          left: '20px',
          background: 'rgba(10, 12, 18, 0.9)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '20px',
          padding: '6px 14px',
          fontSize: '11px',
          fontFamily: "'JetBrains Mono', monospace",
          color: '#00d4aa',
          cursor: 'pointer',
          zIndex: 1002,
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        <span>📓</span> Console: {logs.length} logs
      </button>
    );
  }

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '20px',
        left: '20px',
        width: '340px',
        height: '220px',
        background: 'rgba(10, 12, 18, 0.93)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '8px',
        zIndex: 1002,
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
      }}
    >
      {/* Title Bar */}
      <div
        style={{
          padding: '8px 12px',
          background: 'rgba(255,255,255,0.02)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '10px',
          fontWeight: 600,
          color: '#999',
          userSelect: 'none',
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4e9af1', display: 'inline-block' }} />
          JUPYTER CONSOLE LOGS
        </span>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setLogs([])}
            style={{
              background: 'none',
              border: 'none',
              color: '#555',
              cursor: 'pointer',
              fontSize: '10px',
              fontFamily: 'inherit',
              padding: 0,
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#ef4444'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = '#555'; }}
          >
            clear
          </button>
          <button
            onClick={() => setIsOpen(false)}
            style={{
              background: 'none',
              border: 'none',
              color: '#555',
              cursor: 'pointer',
              fontSize: '10px',
              fontFamily: 'inherit',
              padding: 0,
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#e0e0e0'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = '#555'; }}
          >
            collapse
          </button>
        </div>
      </div>

      {/* Log Entries View */}
      <div
        style={{
          flex: 1,
          padding: '10px 14px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          fontSize: '11px',
          lineHeight: 1.5,
        }}
      >
        {logs.length === 0 ? (
          <div style={{ color: '#555', textAlign: 'center', marginTop: '40px' }}>
            [Console empty. Events will log here]
          </div>
        ) : (
          logs.map((log, index) => (
            <div key={index} style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
              <span style={{ color: '#71717a', marginRight: '6px' }}>[{log.timestamp}]</span>
              <span
                style={{
                  color: log.source === 'Kernel' ? '#00d4aa' : '#4e9af1',
                  fontWeight: 600,
                  marginRight: '6px',
                }}
              >
                [{log.source}]
              </span>
              <span style={{ color: '#e0e0e0' }}>{log.message}</span>
            </div>
          ))
        )}
        <div ref={logEndRef} />
      </div>
    </div>
  );
}
