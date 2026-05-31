'use client';

import { motion } from 'framer-motion';
import type { LabExperiment } from '@/types';

interface LabCardProps {
  experiment: LabExperiment;
  onSelect: () => void;
  isActive: boolean;
}

const categoryColors: Record<string, string> = {
  algorithms: '#4e9af1',
  'ai-ml': '#a855f7',
  visualizations: '#00d4aa',
};

export default function LabCard({ experiment, onSelect, isActive }: LabCardProps) {
  const accent = categoryColors[experiment.category] || '#4e9af1';

  return (
    <motion.div
      className="box-corner-sm corner-brackets"
      style={{
        position: 'relative',
        background: isActive ? `${accent}08` : 'var(--bg-glass)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderTop: '1px solid',
        borderRight: '1px solid',
        borderBottom: '1px solid',
        borderLeft: '3px solid',
        borderTopColor: isActive ? `${accent}44` : 'var(--border-subtle)',
        borderRightColor: isActive ? `${accent}44` : 'var(--border-subtle)',
        borderBottomColor: isActive ? `${accent}44` : 'var(--border-subtle)',
        borderLeftColor: accent,
        padding: '20px',
        cursor: 'pointer',
        transition: 'box-shadow 0.4s ease, border-color 0.4s ease',
      }}
      whileHover={{
        y: -3,
        boxShadow: `0 8px 32px ${accent}15`,
      }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      onClick={onSelect}
    >
      {/* Category badge */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '12px',
        }}
      >
        <span
          className="box-corner-sm"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '9px',
            fontWeight: 600,
            color: accent,
            background: `${accent}12`,
            border: `1px solid ${accent}33`,
            padding: '2px 8px',
            letterSpacing: '0.5px',
            textTransform: 'uppercase',
          }}
        >
          {experiment.category}
        </span>
        {isActive && (
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '10px',
              color: accent,
              fontWeight: 600,
            }}
          >
            ● running
          </span>
        )}
      </div>

      {/* Title */}
      <h3
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '15px',
          fontWeight: 600,
          color: '#ffffff',
          lineHeight: 1.4,
          letterSpacing: '-0.2px',
          marginBottom: '8px',
        }}
      >
        {experiment.title}
      </h3>

      {/* Description */}
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '12px',
          color: '#a0a0ab',
          lineHeight: 1.6,
          fontWeight: 300,
          marginBottom: '14px',
        }}
      >
        {experiment.description}
      </p>

      {/* Tech tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {experiment.tech.map((t) => (
          <span
            key={t}
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '9px',
              color: '#555',
              padding: '2px 6px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
