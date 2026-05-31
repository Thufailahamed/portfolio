'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { TerminalHistoryEntry } from '@/types';
import { useCommandHistory } from '@/hooks/useCommandHistory';
import { findCommand, getAutocompleteSuggestions } from './commands';
import TerminalInput from './TerminalInput';
import TerminalOutput from './TerminalOutput';

const WELCOME_BANNER = `\x1b[34m╔════════════════════════════════════════════════════════╗\x1b[0m
\x1b[34m║\x1b[0m  \x1b[36mPortfolioOS 2.0 — Notebook Terminal\x1b[0m                  \x1b[34m║\x1b[0m
\x1b[34m║\x1b[0m  \x1b[37mType 'help' for available commands.\x1b[0m                  \x1b[34m║\x1b[0m
\x1b[34m╚════════════════════════════════════════════════════════╝\x1b[0m`;

export default function Terminal() {
  const router = useRouter();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalHistoryEntry[]>([]);
  const { push: pushCmd, goUp, goDown, current: historyCurrent } = useCommandHistory(100);
  const bottomRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleSubmit = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed) return;

    pushCmd(trimmed);
    setInput('');

    const parts = trimmed.split(/\s+/);
    const cmdName = parts[0].toLowerCase();
    const args = parts.slice(1);

    const command = findCommand(cmdName);
    if (!command) {
      setHistory((prev) => [
        ...prev,
        {
          command: trimmed,
          output: `\x1b[31mCommand not found: ${cmdName}\x1b[0m\n\x1b[90mType 'help' for available commands.\x1b[0m`,
          isError: true,
        },
      ]);
      return;
    }

    const result = command.execute(args);

    // Handle navigation
    if (result.output.startsWith('__NAVIGATE__:')) {
      const href = result.output.replace('__NAVIGATE__:', '');
      setHistory((prev) => [
        ...prev,
        {
          command: trimmed,
          output: `\x1b[32mNavigating to ${href}...\x1b[0m`,
        },
      ]);
      router.push(href);
      return;
    }

    // Handle running a specific cell on the home page
    if (result.output.startsWith('__RUN_CELL__:')) {
      const cellNum = result.output.replace('__RUN_CELL__:', '');
      setHistory((prev) => [
        ...prev,
        {
          command: trimmed,
          output: `\x1b[32mLoading notebook and triggering Cell ${cellNum} execution...\x1b[0m`,
        },
      ]);
      router.push(`/?runCell=${cellNum}`);
      return;
    }

    // Handle clear
    if (result.output === '' && command.name === 'clear') {
      setHistory([]);
      return;
    }

    setHistory((prev) => [
      ...prev,
      {
        command: trimmed,
        output: result.output,
        isError: result.isError,
      },
    ]);
  }, [input, pushCmd, router]);

  const handleHistoryUp = useCallback(() => {
    goUp();
  }, [goUp]);

  const handleHistoryDown = useCallback(() => {
    goDown();
  }, [goDown]);

  // Sync history current value into input
  useEffect(() => {
    if (historyCurrent !== null) {
      setInput(historyCurrent);
    } else {
      setInput('');
    }
  }, [historyCurrent]);

  const handleAutocomplete = useCallback(() => {
    const suggestions = getAutocompleteSuggestions(input.trim());
    if (suggestions.length === 1) {
      setInput(suggestions[0] + ' ');
    } else if (suggestions.length > 1) {
      setHistory((prev) => [
        ...prev,
        {
          command: '',
          output: suggestions.join('  '),
        },
      ]);
    }
  }, [input]);

  return (
    <div
      ref={terminalRef}
      className="corner-brackets"
      style={{
        background: '#08090d',
        border: '1px solid rgba(255,255,255,0.06)',
        clipPath:
          'polygon(8px 0%, calc(100% - 8px) 0%, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0% calc(100% - 8px), 0% 8px)',
        overflow: 'hidden',
      }}
    >
      {/* Cell header */}
      <div
        style={{
          background: 'linear-gradient(135deg, #111320 0%, #161830 100%)',
          padding: '8px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span
            style={{
              color: '#4e9af1',
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.5px',
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            In [*]:
          </span>
          <span
            style={{
              color: '#666',
              fontSize: '11px',
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            terminal
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            gap: '6px',
          }}
        >
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#f44747' }} />
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#f5a623' }} />
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#4e9af1' }} />
        </div>
      </div>

      {/* Terminal body */}
      <div
        style={{
          padding: '16px 20px',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '13px',
          maxHeight: '70vh',
          overflowY: 'auto',
          background: 'linear-gradient(180deg, #090b10 0%, #0a0c12 100%)',
        }}
      >
        {/* Welcome banner */}
        <TerminalOutput output={WELCOME_BANNER} />

        {/* Command history */}
        {history.map((entry, i) => (
          <div key={i}>
            <div
              style={{
                color: '#4e9af1',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '13px',
                padding: '4px 0 0 0',
                display: entry.command ? 'flex' : 'none',
                gap: '0',
              }}
            >
              <span style={{ color: '#4e9af1' }}>visitor@portfolio</span>
              <span style={{ color: '#e0e0e0' }}>:</span>
              <span style={{ color: '#a855f7' }}>~</span>
              <span style={{ color: '#e0e0e0' }}>$ </span>
              <span style={{ color: '#e0e0e0' }}>{entry.command}</span>
            </div>
            {entry.output && (
              <TerminalOutput output={entry.output} isError={entry.isError} />
            )}
          </div>
        ))}

        {/* Input line */}
        <TerminalInput
          value={input}
          onChange={setInput}
          onSubmit={handleSubmit}
          onHistoryUp={handleHistoryUp}
          onHistoryDown={handleHistoryDown}
          onAutocomplete={handleAutocomplete}
        />

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
