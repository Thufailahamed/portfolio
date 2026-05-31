'use client';

import { motion } from 'framer-motion';

interface GalleryItemData {
  id: number;
  title: string;
  description: string;
  category: string;
  color: string;
}

interface GalleryItemProps {
  item: GalleryItemData;
  onClick: () => void;
}

export default function GalleryItem({ item, onClick }: GalleryItemProps) {
  return (
    <motion.div
      className="box-corner-sm"
      onClick={onClick}
      whileHover={{ y: -4, scale: 1.02 }}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        position: 'relative',
        background: `linear-gradient(135deg, ${item.color}08 0%, ${item.color}04 100%)`,
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: `1px solid ${item.color}22`,
        borderLeft: `3px solid ${item.color}`,
        padding: '24px 20px',
        cursor: 'pointer',
        minHeight: '140px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        overflow: 'hidden',
        transition: 'box-shadow 0.4s ease, border-color 0.4s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 8px 40px ${item.color}18`;
        e.currentTarget.style.borderColor = `${item.color}44`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.borderColor = `${item.color}22`;
      }}
    >
      {/* Decorative background shape */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-20px',
          right: '-20px',
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          background: `${item.color}08`,
          filter: 'blur(30px)',
          pointerEvents: 'none',
        }}
      />

      {/* Category badge */}
      <span
        className="box-corner-sm"
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '9px',
          fontWeight: 600,
          color: item.color,
          background: `${item.color}15`,
          border: `1px solid ${item.color}30`,
          padding: '2px 8px',
          letterSpacing: '0.5px',
          textTransform: 'uppercase',
          alignSelf: 'flex-start',
          marginBottom: '12px',
        }}
      >
        {item.category}
      </span>

      {/* Title */}
      <h3
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '14px',
          fontWeight: 600,
          color: '#ffffff',
          lineHeight: 1.4,
          letterSpacing: '-0.1px',
          marginBottom: '6px',
        }}
      >
        {item.title}
      </h3>

      {/* Description */}
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '11px',
          color: '#71717a',
          lineHeight: 1.5,
          fontWeight: 300,
        }}
      >
        {item.description}
      </p>

      {/* Bottom accent bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: `linear-gradient(90deg, ${item.color}, transparent)`,
          opacity: 0.5,
        }}
      />
    </motion.div>
  );
}
