import { ReactNode, CSSProperties } from 'react';

interface BadgeProps {
  color?: string;
  children: ReactNode;
  style?: CSSProperties;
}

export default function Badge({ color = '#4e9af1', children, style }: BadgeProps) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '10px',
        fontWeight: 500,
        letterSpacing: '0.5px',
        padding: '3px 10px',
        borderRadius: '2px',
        border: `1px solid ${color}44`,
        background: `${color}12`,
        color: color,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {children}
    </span>
  );
}
