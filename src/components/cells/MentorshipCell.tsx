'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';

interface CounterProps {
  end: number;
  label: string;
  color: string;
  suffix?: string;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function Counter({ end, label, color, suffix = '' }: CounterProps) {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;

    const duration = 1500;
    let startTime: number | null = null;
    let rafId: number;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutCubic(progress);
      const current = Math.round(easedProgress * end);
      setCount(current);

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [visible, end]);

  return (
    <div
      ref={ref}
      style={{
        textAlign: 'center',
        padding: '8px 4px',
      }}
    >
      <div
        style={{
          fontSize: '42px',
          fontWeight: 700,
          color,
          lineHeight: 1.1,
          fontFamily: '"JetBrains Mono", "Fira Code", monospace',
          letterSpacing: '-1px',
          textShadow: `0 0 20px ${color}40`,
        }}
      >
        {count}
        {suffix}
      </div>
      <div
        style={{
          fontSize: '11px',
          color: '#888',
          marginTop: '6px',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
        }}
      >
        {label}
      </div>
    </div>
  );
}

interface AppBadge {
  name: string;
  domain: string;
  color: string;
}

const apps: AppBadge[] = [
  { name: 'POP by Kwelio', domain: 'fintech', color: '#f5a623' },
  { name: 'Lia', domain: 'social', color: '#4e9af1' },
  { name: 'KAZNA', domain: 'fintech', color: '#f5a623' },
  { name: 'Jusoor App', domain: 'social', color: '#4e9af1' },
  { name: 'MediVault', domain: 'healthtech', color: '#00d4aa' },
  { name: 'Nedz', domain: 'fintech', color: '#f5a623' },
  { name: 'RadiRight', domain: 'healthtech', color: '#00d4aa' },
  { name: 'BloodLink', domain: 'healthtech', color: '#00d4aa' },
  { name: 'Tanmi Pay', domain: 'fintech', color: '#f5a623' },
  { name: 'Protected Signals', domain: 'social', color: '#4e9af1' },
];

export default function MentorshipCell() {
  const getGridStyle = useCallback((minWidth: string): React.CSSProperties => {
    return {
      display: 'grid',
      gridTemplateColumns: `repeat(auto-fill, minmax(${minWidth}, 1fr))`,
      gap: '10px',
    };
  }, []);

  return (
    <div style={{ padding: '8px 0' }}>
      {/* Counters section */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '12px',
          marginBottom: '24px',
          padding: '20px 16px',
          background: 'rgba(14, 16, 24, 0.6)',
          backdropFilter: 'blur(12px)',
          borderRadius: '0',
          border: '1px solid rgba(255,255,255,0.06)',
          clipPath: 'polygon(14px 0%, calc(100% - 14px) 0%, 100% 14px, 100% calc(100% - 14px), calc(100% - 14px) 100%, 14px 100%, 0% calc(100% - 14px), 0% 14px)',
        }}
      >
        <Counter end={10} label="Apps Mentored" color="#4e9af1" />
        <Counter end={5} label="Teams Guided" color="#00d4aa" />
        <Counter end={4} label="Teams in Finals" color="#f5a623" suffix="/5" />
        <Counter end={12} label="Global Finalists" color="#ce9178" />
      </div>

      {/* App badges grid - responsive via CSS class */}
      <div className="mentorship-badge-grid" style={getGridStyle('130px')}>
        {apps.map((app, i) => (
          <motion.div
            key={app.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: i * 0.05,
              duration: 0.35,
              ease: 'easeOut',
            }}
            style={{
              padding: '8px 12px',
              borderRadius: '4px',
              border: `1px solid ${app.color}40`,
              background: `${app.color}0a`,
              backdropFilter: 'blur(6px)',
              color: app.color,
              fontSize: '12px',
              textAlign: 'center',
              fontWeight: 500,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              clipPath: 'polygon(4px 0%, calc(100% - 4px) 0%, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0% calc(100% - 4px), 0% 4px)',
            }}
          >
            {app.name}
          </motion.div>
        ))}
      </div>

      {/* Responsive overrides via global styles */}
      <style>{`
        .mentorship-badge-grid {
          grid-template-columns: repeat(5, 1fr);
        }
        @media (max-width: 900px) {
          .mentorship-badge-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (max-width: 600px) {
          .mentorship-badge-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 500px) {
          .mentorship-badge-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </div>
  );
}
