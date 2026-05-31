'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { addConsoleLog } from '@/components/ConsoleWidget';

const menuItems = ['File', 'Edit', 'View', 'Run', 'Kernel'];
const subMenus: Record<string, string[]> = {
  File: ['New Notebook', 'Open...', 'Save', 'Save As...', 'Export PDF...', 'Close'],
  Edit: ['Undo', 'Redo', 'Cut', 'Copy', 'Paste', 'Find', 'Clear All Outputs'],
  View: ['Toggle Header', 'Toggle Toolbar', 'Toggle Sidebar', 'Line Numbers'],
  Run: ['Run Cell', 'Run All', 'Run All Above', 'Run All Below'],
  Kernel: ['Restart', 'Restart & Clear Output', 'Restart & Run All', 'Interrupt', 'Shutdown'],
};

const pageLinks = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'Lab', href: '/lab' },
  { label: 'Resume', href: '/resume' },
  { label: 'Stats', href: '/stats' },
  { label: 'Chat', href: '/chat' },
  { label: 'Terminal', href: '/terminal' },
];

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [hoveredSub, setHoveredSub] = useState<string | null>(null);
  const pathname = usePathname();

  // Kernel states
  const [kernelStatus, setKernelStatus] = useState('Idle');
  const [kernelColor, setKernelColor] = useState('#00d4aa');

  const updateKernel = (status: string, color: string) => {
    setKernelStatus(status);
    setKernelColor(color);
    window.dispatchEvent(new CustomEvent('kernelStatusChanged', {
      detail: { status, color }
    }));
  };

  const downloadNotebook = () => {
    const notebookJson = {
      cells: [
        {
          cell_type: "code",
          execution_count: 1,
          metadata: {},
          outputs: [],
          source: ["# thufail_portfolio.ipynb\n", "import thufail as me\n\n", "print(me.introduce())"]
        },
        {
          cell_type: "code",
          execution_count: 2,
          metadata: {},
          outputs: [],
          source: ["me.skills.summary()"]
        },
        {
          cell_type: "code",
          execution_count: 3,
          metadata: {},
          outputs: [],
          source: ["me.experience.all()"]
        },
        {
          cell_type: "code",
          execution_count: 4,
          metadata: {},
          outputs: [],
          source: ["me.projects.list()"]
        },
        {
          cell_type: "code",
          execution_count: 5,
          metadata: {},
          outputs: [],
          source: ["me.projects.ai_ml()"]
        },
        {
          cell_type: "code",
          execution_count: 6,
          metadata: {},
          outputs: [],
          source: ["me.mentorship.create_apps_championship()"]
        },
        {
          cell_type: "code",
          execution_count: 7,
          metadata: {},
          outputs: [],
          source: ["me.research.publications()"]
        },
        {
          cell_type: "code",
          execution_count: 8,
          metadata: {},
          outputs: [],
          source: ["me.achievements.unlock_all()"]
        },
        {
          cell_type: "code",
          execution_count: 9,
          metadata: {},
          outputs: [],
          source: ["me.education.summary()"]
        },
        {
          cell_type: "code",
          execution_count: 10,
          metadata: {},
          outputs: [],
          source: [
            "name     = \"___\"\n",
            "email    = \"___\"\n",
            "subject  = \"___\"\n",
            "message  = \"\"\"\n",
            "___\n",
            "\"\"\"\n",
            "thufail.inbox.send(name, email, subject, message)"
          ]
        }
      ],
      metadata: {
        kernelspec: {
          display_name: "Python 3",
          language: "python",
          name: "python3"
        },
        language_info: {
          name: "python"
        }
      },
      nbformat: 4,
      nbformat_minor: 2
    };
    const blob = new Blob([JSON.stringify(notebookJson, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "thufail_portfolio.ipynb";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSubMenuClick = (sub: string) => {
    setActiveMenu(null);
    setHoveredSub(null);
    addConsoleLog('System', `Menu action triggered: ${sub}`);

    switch (sub) {
      case 'Save':
      case 'Save As...':
        downloadNotebook();
        addConsoleLog('Kernel', 'Saved notebook configurations successfully');
        break;
      case 'Export PDF...':
        window.print();
        addConsoleLog('System', 'Triggered PDF print preview window');
        break;
      case 'Close':
        window.location.href = '/';
        break;
      case 'Clear All Outputs':
        window.dispatchEvent(new CustomEvent('clearAllOutputs'));
        addConsoleLog('Kernel', 'All cell execution outputs cleared');
        break;
      case 'Toggle Sidebar':
        window.dispatchEvent(new CustomEvent('toggleSidebar'));
        addConsoleLog('System', 'Sidebar visibility toggled');
        break;
      case 'Line Numbers':
        window.dispatchEvent(new CustomEvent('toggleLineNumbers'));
        addConsoleLog('Kernel', 'Line numbers visibility toggled');
        break;
      case 'Run All':
        window.dispatchEvent(new CustomEvent('runAllCells'));
        addConsoleLog('Kernel', 'Executing all notebook cells...');
        break;
      case 'Restart':
        updateKernel('Restarting...', '#f5a623');
        addConsoleLog('Kernel', 'Kernel restart command received. Rebooting Python environment...');
        setTimeout(() => {
          updateKernel('Idle', '#00d4aa');
          addConsoleLog('Kernel', 'Kernel successfully restarted (Status: IDLE)');
        }, 1500);
        break;
      case 'Restart & Clear Output':
        updateKernel('Restarting...', '#f5a623');
        addConsoleLog('Kernel', 'Kernel restart command received. Clearing outputs...');
        window.dispatchEvent(new CustomEvent('clearAllOutputs'));
        setTimeout(() => {
          updateKernel('Idle', '#00d4aa');
          addConsoleLog('Kernel', 'Kernel successfully restarted (Status: IDLE, Outputs cleared)');
        }, 1500);
        break;
      case 'Restart & Run All':
        updateKernel('Restarting...', '#f5a623');
        addConsoleLog('Kernel', 'Kernel restart command received. Clearing outputs and preparing execution run...');
        window.dispatchEvent(new CustomEvent('clearAllOutputs'));
        setTimeout(() => {
          updateKernel('Idle', '#00d4aa');
          addConsoleLog('Kernel', 'Kernel successfully restarted (Status: IDLE). Triggering execution run...');
          window.dispatchEvent(new CustomEvent('runAllCells'));
        }, 1500);
        break;
      case 'Interrupt':
        updateKernel('Interrupted', '#ff5f57');
        addConsoleLog('Kernel', 'Execution thread interrupted (SIGINT sent to active process)');
        setTimeout(() => {
          updateKernel('Idle', '#00d4aa');
          addConsoleLog('Kernel', 'Kernel recovered to IDLE state');
        }, 2000);
        break;
      case 'Shutdown':
        updateKernel('Dead', '#555');
        addConsoleLog('Kernel', 'Kernel shutdown complete. Code execution disabled (Status: DEAD)');
        break;
      default:
        // Other placeholder menus display an alert or custom notification
        console.log(`Action: ${sub}`);
        break;
    }
  };

  const handleRunAll = () => {
    window.dispatchEvent(new CustomEvent('runAllCells'));
  };

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: '40px',
      background: 'rgba(14, 16, 24, 0.88)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 16px',
      zIndex: 1000,
      fontFamily: "'JetBrains Mono','Fira Code',monospace",
      fontSize: '12px',
    }}>
      {/* Logo */}
      <Link href="/" style={{ color: '#e0e0e0', fontWeight: 600, marginRight: '24px', display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}>
        <span style={{ color: '#555' }}>[</span>
        <span>📓</span>
        <span>thufail_portfolio.ipynb</span>
      </Link>

      {/* Original menus */}
      <div style={{ display: 'flex', gap: '2px', marginRight: '8px' }}>
        {menuItems.map((item) => (
          <div key={item} style={{ position: 'relative' }} onMouseEnter={() => setActiveMenu(item)} onMouseLeave={() => setActiveMenu(null)}>
            <button style={{
              background: activeMenu === item ? 'rgba(255,255,255,0.08)' : 'transparent',
              border: 'none',
              color: activeMenu === item ? '#e0e0e0' : '#999',
              padding: '6px 12px',
              cursor: 'pointer',
              fontSize: '12px',
              fontFamily: 'inherit',
              borderRadius: '3px',
            }}>{item}</button>
            {activeMenu === item && (
              <div style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                background: 'rgba(14, 16, 24, 0.95)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '4px',
                padding: '4px 0',
                minWidth: '180px',
                zIndex: 1001,
              }}>
                {subMenus[item]?.map((sub) => (
                  <div
                    key={sub}
                    onMouseEnter={() => setHoveredSub(sub)}
                    onMouseLeave={() => setHoveredSub(null)}
                    onClick={() => handleSubMenuClick(sub)}
                    style={{
                      padding: '6px 16px',
                      color: hoveredSub === sub ? '#e0e0e0' : '#999',
                      background: hoveredSub === sub ? 'rgba(255,255,255,0.05)' : 'transparent',
                      cursor: 'pointer',
                      fontSize: '11px',
                      transition: 'color 0.15s ease, background 0.15s ease',
                    }}
                  >{sub}</div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Separator */}
      <div style={{ width: '1px', height: '20px', background: 'rgba(255,255,255,0.08)', margin: '0 6px' }} />

      {/* Page navigation links */}
      <div style={{ display: 'flex', gap: '1px', marginRight: 'auto', flexWrap: 'nowrap', overflow: 'hidden' }}>
        {pageLinks.map((link) => {
          const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
          return (
            <Link
              key={link.href}
              href={link.href}
              style={{
                padding: '4px 8px',
                fontSize: '11px',
                color: isActive ? '#4e9af1' : '#777',
                textDecoration: 'none',
                fontWeight: isActive ? 600 : 400,
                background: isActive ? 'rgba(78, 154, 241, 0.08)' : 'transparent',
                borderRadius: '2px',
                transition: 'all 0.15s ease',
                whiteSpace: 'nowrap',
                fontFamily: 'inherit',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.color = '#bbb';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.color = '#777';
                  e.currentTarget.style.background = 'transparent';
                }
              }}
            >
              {link.label}
            </Link>
          );
        })}
      </div>

      {/* Status */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginRight: '16px', color: '#999' }}>
        <span className="status-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', background: kernelColor, display: 'inline-block', transition: 'background-color 0.3s ease' }} />
        <span>Python 3 | {kernelStatus}</span>
      </div>

      {/* Run All */}
      <button
        onClick={handleRunAll}
        className="btn-glow"
        style={{
          background: 'linear-gradient(135deg, #4e9af1, #3b7dd8)',
          color: '#fff',
          border: 'none',
          padding: '4px 14px',
          fontSize: '12px',
          cursor: 'pointer',
          fontFamily: 'inherit',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          clipPath: 'polygon(6px 0%, calc(100% - 6px) 0%, 100% 6px, 100% calc(100% - 6px), calc(100% - 6px) 100%, 6px 100%, 0% calc(100% - 6px), 0% 6px)',
        }}
      >▶ Run All</button>
      <div className="gradient-line" style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }} />
    </nav>
  );
}
