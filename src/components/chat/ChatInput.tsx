'use client';

import { useState, type KeyboardEvent } from 'react';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export default function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [value, setValue] = useState('');

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        gap: '8px',
        padding: '12px 16px',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        background: 'linear-gradient(180deg, #0c0e16 0%, #0e1018 100%)',
      }}
    >
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask about Thufail... (Ctrl+Enter to send)"
        disabled={disabled}
        rows={2}
        style={{
          flex: 1,
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '4px',
          padding: '10px 12px',
          color: '#e0e0e0',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '13px',
          lineHeight: '1.5',
          resize: 'none',
          outline: 'none',
          transition: 'border-color 0.2s',
        }}
        onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(78,154,241,0.3)'; }}
        onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
      />
      <button
        onClick={handleSend}
        disabled={disabled || !value.trim()}
        style={{
          background: disabled || !value.trim()
            ? 'rgba(255,255,255,0.05)'
            : 'linear-gradient(135deg, #4e9af1, #3b7dd8)',
          color: disabled || !value.trim() ? '#555' : '#fff',
          border: 'none',
          padding: '8px 20px',
          fontSize: '12px',
          cursor: disabled || !value.trim() ? 'not-allowed' : 'pointer',
          fontFamily: "'JetBrains Mono', monospace",
          fontWeight: 600,
          letterSpacing: '0.5px',
          clipPath:
            'polygon(6px 0%, calc(100% - 6px) 0%, 100% 6px, 100% calc(100% - 6px), calc(100% - 6px) 100%, 6px 100%, 0% calc(100% - 6px), 0% 6px)',
          transition: 'all 0.2s',
          alignSelf: 'flex-end',
        }}
      >
        Send
      </button>
    </div>
  );
}
