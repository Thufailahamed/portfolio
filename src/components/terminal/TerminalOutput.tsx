'use client';

import { useMemo } from 'react';

interface TerminalOutputProps {
  output: string;
  isError?: boolean;
}

const COLOR_MAP: Record<string, string> = {
  '32': '#4e9af1',
  '34': '#00d4aa',
  '36': '#56d4bc',
  '33': '#f5a623',
  '31': '#f44747',
  '35': '#a855f7',
  '37': '#e0e0e0',
  '90': '#666',
  '1': '',
  '0': '',
};

function parseAnsiText(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /\x1b\[([0-9;]+)m/g;
  let lastIndex = 0;
  let currentColor = '';
  let key = 0;

  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    // Text before this escape sequence
    if (match.index > lastIndex) {
      const segment = text.slice(lastIndex, match.index);
      parts.push(
        <span key={key++} style={currentColor ? { color: currentColor } : undefined}>
          {segment}
        </span>
      );
    }

    const code = match[1];
    if (code === '0') {
      currentColor = '';
    } else if (code === '1') {
      // Bold — no color change, just a marker
    } else {
      const color = COLOR_MAP[code];
      if (color !== undefined) {
        currentColor = color;
      }
    }

    lastIndex = regex.lastIndex;
  }

  // Remaining text
  if (lastIndex < text.length) {
    const segment = text.slice(lastIndex);
    parts.push(
      <span key={key++} style={currentColor ? { color: currentColor } : undefined}>
        {segment}
      </span>
    );
  }

  return parts;
}

export default function TerminalOutput({ output, isError }: TerminalOutputProps) {
  const lines = useMemo(() => output.split('\n'), [output]);

  return (
    <div
      style={{
        borderLeft: `3px solid ${isError ? '#f44747' : '#00d4aa'}`,
        padding: '8px 16px',
        margin: '4px 0',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '13px',
        lineHeight: '1.7',
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
      }}
    >
      {lines.map((line, i) => (
        <div key={i}>{parseAnsiText(line)}</div>
      ))}
    </div>
  );
}
