import { CSSProperties } from 'react';

interface SkeletonProps {
  width?: string;
  height?: string;
  style?: CSSProperties;
}

export default function Skeleton({ width = '100%', height = '20px', style }: SkeletonProps) {
  return (
    <div
      style={{
        width,
        height,
        background: 'rgba(255, 255, 255, 0.04)',
        borderRadius: '3px',
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.06) 50%, transparent 100%)',
          animation: 'skeleton-shimmer 1.8s ease-in-out infinite',
        }}
      />
      <style>{`
        @keyframes skeleton-shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}
