'use client';

import { ReactNode, CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { clipCorner } from '@/lib/utils';

interface CardProps {
  accent?: string;
  hoverable?: boolean;
  children: ReactNode;
  style?: CSSProperties;
  onClick?: () => void;
  className?: string;
}

export default function Card({
  accent,
  hoverable = false,
  children,
  style,
  onClick,
  className,
}: CardProps) {
  const baseStyle: CSSProperties = {
    position: 'relative',
    background: 'rgba(14, 16, 24, 0.65)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    clipPath: clipCorner,
    padding: '20px',
    cursor: onClick ? 'pointer' : undefined,
    ...style,
  };

  if (accent) {
    baseStyle.borderLeft = `3px solid ${accent}`;
  }

  if (hoverable) {
    return (
      <motion.div
        className={className}
        style={baseStyle}
        onClick={onClick}
        whileHover={{
          boxShadow: accent
            ? `0 0 20px ${accent}22, 0 0 40px ${accent}11`
            : '0 0 20px rgba(78, 154, 241, 0.15), 0 0 40px rgba(78, 154, 241, 0.08)',
          borderColor: accent
            ? `${accent}55`
            : 'rgba(78, 154, 241, 0.3)',
        }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={className} style={baseStyle} onClick={onClick}>
      {children}
    </div>
  );
}
