'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TimelineItem {
  title: string;
  subtitle: string;
  period: string;
  description: string;
  accent: string;
}

interface TimelineSectionProps {
  title: string;
  items: TimelineItem[];
}

export default function TimelineSection({ title, items }: TimelineSectionProps) {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div style={{ marginBottom: '32px' }}>
      {/* Section label */}
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '10px',
          color: '#555',
          fontWeight: 600,
          letterSpacing: '1px',
          textTransform: 'uppercase',
          marginBottom: '12px',
          paddingLeft: '28px',
        }}
      >
        {'# '} {title.toLowerCase().replace(/\s+/g, '_')}
      </div>

      <div style={{ position: 'relative' }}>
        {/* Vertical timeline line */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '7px',
            top: '8px',
            bottom: '8px',
            width: '2px',
            background:
              'linear-gradient(to bottom, #00d4aa 0%, #4e9af1 50%, #a855f7 100%)',
            borderRadius: '1px',
            opacity: 0.25,
          }}
        />

        {items.map((item, i) => {
          const isOpen = expanded === i;
          const isHovered = hoveredIdx === i;

          return (
            <div
              key={i}
              style={{
                marginLeft: '28px',
                marginBottom: i === items.length - 1 ? 0 : '14px',
                position: 'relative',
              }}
            >
              {/* Timeline dot */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '-26px',
                  top: '16px',
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: isOpen || isHovered ? item.accent : '#111320',
                  border: isOpen || isHovered ? `2px solid ${item.accent}` : '2px solid rgba(255,255,255,0.15)',
                  boxShadow: isOpen || isHovered ? `0 0 12px ${item.accent}` : 'none',
                  transition: 'all 0.3s ease',
                  zIndex: 3,
                }}
              />

              {/* Card */}
              <div
                onClick={() => setExpanded(isOpen ? null : i)}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setExpanded(isOpen ? null : i);
                  }
                }}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="box-corner-sm"
                style={{
                  background: 'rgba(14, 16, 24, 0.65)',
                  border: '1px solid',
                  borderColor: isHovered ? `${item.accent}44` : 'rgba(255, 255, 255, 0.06)',
                  borderLeft: `3px solid ${item.accent}`,
                  padding: '14px 18px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  boxShadow: isHovered ? `0 8px 32px ${item.accent}12` : 'none',
                }}
              >
                {/* Header */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    flexWrap: 'wrap',
                    gap: '8px 12px',
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span
                        style={{
                          color: '#ffffff',
                          fontWeight: 600,
                          fontSize: '14px',
                          fontFamily: "'Inter', sans-serif",
                          letterSpacing: '-0.1px',
                        }}
                      >
                        {item.title}
                      </span>
                      <span
                        className="blinking-cursor"
                        style={{
                          color: item.accent,
                          fontSize: '11px',
                          fontWeight: 700,
                          letterSpacing: '1px',
                          fontFamily: "'JetBrains Mono', monospace",
                        }}
                      >
                        {'>>>'}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                      <span
                        className="box-corner-sm"
                        style={{
                          background: `${item.accent}12`,
                          color: item.accent,
                          border: `1px solid ${item.accent}33`,
                          padding: '2px 8px',
                          fontSize: '10px',
                          fontWeight: 600,
                          fontFamily: "'JetBrains Mono', monospace",
                          letterSpacing: '0.5px',
                        }}
                      >
                        {item.subtitle}
                      </span>
                    </div>
                  </div>
                  <span
                    style={{
                      color: '#6a9955',
                      fontSize: '11px',
                      whiteSpace: 'nowrap',
                      fontFamily: "'JetBrains Mono', monospace",
                      alignSelf: 'flex-start',
                      marginTop: '2px',
                    }}
                  >
                    {item.period}
                  </span>
                </div>

                {/* Collapsed description */}
                <AnimatePresence initial={false}>
                  {!isOpen && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      style={{ marginTop: '8px' }}
                    >
                      <span
                        style={{
                          color: '#a0a0ab',
                          fontSize: '12px',
                          lineHeight: '1.5',
                          fontFamily: "'Inter', sans-serif",
                          fontWeight: 300,
                        }}
                      >
                        {item.description}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Expanded */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{ marginTop: '12px' }}>
                        <span
                          style={{
                            color: '#e0e0e0',
                            fontSize: '12px',
                            lineHeight: '1.7',
                            fontFamily: "'Inter', sans-serif",
                            fontWeight: 300,
                          }}
                        >
                          {item.description}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
