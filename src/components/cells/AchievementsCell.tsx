'use client';

import { motion } from 'framer-motion';

interface Achievement {
  emoji: string;
  title: string;
  subtitle: string;
  color: string;
}

const achievements: Achievement[] = [
  {
    emoji: '🏆',
    title: 'Create Apps Championship Dubai 2026',
    subtitle: 'Technical Mentor — guided 10 apps across 5 teams; 4 of 5 reached finals (12 selected globally)',
    color: '#a855f7',
  },
  {
    emoji: '🚀',
    title: 'ESA Trojan Horse Hunt',
    subtitle: 'Top 10% in Time Series Forecasting — European Space Agency',
    color: '#4e9af1',
  },
  {
    emoji: '🧬',
    title: 'NeurIPS Open Polymer Prediction 2025',
    subtitle: 'Top 10% — University of Notre Dame',
    color: '#00d4aa',
  },
  {
    emoji: '🩻',
    title: 'Grand X-Ray Slam',
    subtitle: '5th Place — Detect 14 Thoracic Conditions from Chest X-Rays',
    color: '#ce9178',
  },
  {
    emoji: '💻',
    title: 'LeetCode',
    subtitle: 'Solved 250+ Problems (Data Structures & Algorithms)',
    color: '#f5a623',
  },
  {
    emoji: '☁️',
    title: 'Microsoft Azure Certified',
    subtitle: 'Azure Fundamentals (deployed production systems on Azure)',
    color: '#4e9af1',
  },
];

const clipCorner = 'polygon(8px 0%, calc(100% - 8px) 0%, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0% calc(100% - 8px), 0% 8px)';

export default function AchievementsCell() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '16px',
        padding: '8px 0',
      }}
      className="achievements-grid"
    >
      {achievements.map((a, i) => (
        <motion.div
          key={a.title}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.2, duration: 0.5, ease: 'easeOut' }}
          className="achievement-badge"
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '14px 16px',
            background: `linear-gradient(135deg, ${a.color}08 0%, ${a.color}03 100%)`,
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            borderLeft: `3px solid ${a.color}`,
            border: `1px solid ${a.color}20`,
            borderLeftWidth: '3px',
            borderLeftColor: a.color,
            overflow: 'hidden',
            cursor: 'default',
            transition: 'border-color 0.3s, box-shadow 0.3s',
            clipPath: clipCorner,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = `${a.color}50`;
            e.currentTarget.style.borderLeftColor = a.color;
            e.currentTarget.style.boxShadow = `0 0 16px ${a.color}22`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = `${a.color}20`;
            e.currentTarget.style.borderLeftColor = a.color;
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          {/* Shine sweep overlay */}
          <div
            className="badge-shine"
            style={{
              position: 'absolute',
              top: 0,
              left: '-100%',
              width: '100%',
              height: '100%',
              background: `linear-gradient(90deg, transparent 0%, ${a.color}15 50%, transparent 100%)`,
              pointerEvents: 'none',
            }}
          />
          <span
            style={{
              fontSize: '24px',
              flexShrink: 0,
              lineHeight: 1,
              filter: `drop-shadow(0 0 6px ${a.color}40)`,
            }}
          >
            {a.emoji}
          </span>
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                color: '#e0e0e0',
                fontSize: '13px',
                fontWeight: 600,
                lineHeight: 1.3,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {a.title}
            </div>
            <div
              style={{
                color: a.color,
                fontSize: '11px',
                marginTop: '3px',
                lineHeight: 1.3,
              }}
            >
              {a.subtitle}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
