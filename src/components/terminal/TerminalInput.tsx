'use client';

import { useRef, useEffect, type KeyboardEvent } from 'react';

interface TerminalInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onHistoryUp: () => void;
  onHistoryDown: () => void;
  onAutocomplete: () => void;
}

export default function TerminalInput({
  value,
  onChange,
  onSubmit,
  onHistoryUp,
  onHistoryDown,
  onAutocomplete,
}: TerminalInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onSubmit();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      onHistoryUp();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      onHistoryDown();
    } else if (e.key === 'Tab') {
      e.preventDefault();
      onAutocomplete();
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '13px',
        padding: '8px 0',
        gap: '0',
        cursor: 'text',
      }}
      onClick={() => inputRef.current?.focus()}
    >
      <span style={{ color: '#4e9af1', whiteSpace: 'nowrap' }}>
        visitor@portfolio
      </span>
      <span style={{ color: '#e0e0e0' }}>:</span>
      <span style={{ color: '#a855f7' }}>~</span>
      <span style={{ color: '#e0e0e0' }}>$ </span>
      <div style={{ position: 'relative', flex: 1 }}>
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          style={{
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: '#e0e0e0',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '13px',
            width: '100%',
            caretColor: '#4e9af1',
          }}
        />
      </div>
    </div>
  );
}
