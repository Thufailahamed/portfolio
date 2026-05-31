'use client';

import { ReactNode, CSSProperties } from 'react';
import Link from 'next/link';
import { clipCorner } from '@/lib/utils';

interface ButtonProps {
  variant: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md';
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  style?: CSSProperties;
}

export default function Button({
  variant,
  size = 'md',
  children,
  onClick,
  href,
  style,
}: ButtonProps) {
  const sizeStyles: Record<string, CSSProperties> = {
    sm: {
      padding: '4px 12px',
      fontSize: '11px',
    },
    md: {
      padding: '8px 20px',
      fontSize: '13px',
    },
  };

  const variantStyles: Record<string, CSSProperties> = {
    primary: {
      background: 'linear-gradient(135deg, #4e9af1, #3b7dd8)',
      color: '#fff',
      border: 'none',
      fontWeight: 600,
      clipPath: clipCorner,
    },
    secondary: {
      background: 'transparent',
      color: '#e4e4e7',
      border: '1px solid rgba(255, 255, 255, 0.12)',
      clipPath: clipCorner,
    },
    ghost: {
      background: 'transparent',
      color: '#a0a0ab',
      border: 'none',
    },
  };

  const baseStyle: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    fontFamily: "'JetBrains Mono', monospace",
    cursor: 'pointer',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    letterSpacing: '0.3px',
    ...sizeStyles[size],
    ...variantStyles[variant],
    ...style,
  };

  if (href) {
    return (
      <Link href={href} style={baseStyle}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} style={baseStyle}>
      {children}
    </button>
  );
}
