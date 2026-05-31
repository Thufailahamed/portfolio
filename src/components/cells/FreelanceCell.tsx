'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface FreelanceCard {
  title: string;
  client: string;
  accent: string;
  metrics: string[];
  tech: string;
  icon: React.ReactNode;
}

// Custom inline SVG icons representing each project's sector
const icons = {
  undp: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  summit: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 22V4c0-.5.2-1 .6-1.4C5 2.2 5.5 2 6 2h12c.5 0 1 .2 1.4.6.4.4.6.9.6 1.4v18" />
      <path d="M16 22V12c0-.5-.2-1-.6-1.4-.4-.4-.9-.6-1.4-.6h-4c-.5 0-1 .2-1.4.6-.4.4-.6.9-.6 1.4v10" />
      <path d="M10 8h4" />
    </svg>
  ),
  college: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
    </svg>
  ),
  legal: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v1" />
      <path d="M18 8h4a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-4" />
      <path d="M11 5v14" />
      <path d="M2 9h18" />
    </svg>
  ),
};

const cards: FreelanceCard[] = [
  {
    title: 'AI-Powered Report Generation Platform',
    client: 'UNDP Sri Lanka',
    accent: '#4e9af1',
    metrics: [
      '100+ hours of meeting recordings analyzed',
      '90% reduction in reporting time',
      '50% more analytics & data insights per report',
    ],
    tech: 'Python, LLM, Whisper, FastAPI',
    icon: icons.undp,
  },
  {
    title: 'Summit Management Platform',
    client: 'Ministry of Industry (Australian AID)',
    accent: '#f5a623',
    metrics: [
      '200+ local & foreign delegates including PM',
      'Zero downtime during high-profile live event',
      'Deployed & managed on Microsoft Azure',
    ],
    tech: 'React, Node.js, Azure, SQL',
    icon: icons.summit,
  },
  {
    title: 'College Management System',
    client: 'Private University, Sri Lanka',
    accent: '#00d4aa',
    metrics: [
      '500 students across 4 departments',
      'Architecture designed to scale to 5,000+',
      'Enrollment, academic records, fees, staff',
    ],
    tech: 'React, Node.js, SQL',
    icon: icons.college,
  },
  {
    title: 'Legal Practice Management Platform',
    client: 'Active: 50+ Lawyers',
    accent: '#ce9178',
    metrics: [
      '1,000+ documents & 20+ cases per lawyer/month',
      'End-to-end case lifecycle & billing management',
      'Multi-user reliability & real-world adoption',
    ],
    tech: 'React, Node.js, SQL',
    icon: icons.legal,
  },
];

export default function FreelanceCell() {
  const [flipped, setFlipped] = useState<number | null>(null);

  const toggle = (i: number) => {
    setFlipped((prev) => (prev === i ? null : i));
  };

  return (
    <div
      className="freelance-grid"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '16px',
        perspective: '1000px',
      }}
    >
      {cards.map((card, i) => {
        const isFlipped = flipped === i;

        return (
          <div
            key={i}
            style={{
              height: '240px',
              perspective: '1000px',
              cursor: 'pointer',
            }}
            onMouseEnter={() => setFlipped(i)}
            onMouseLeave={() => setFlipped(null)}
            onClick={() => toggle(i)}
            role="button"
            tabIndex={0}
            aria-label={`${card.title} — hover to see details`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggle(i);
              }
            }}
          >
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                transformStyle: 'preserve-3d',
                transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
              }}
            >
              {/* ── FRONT ── */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '14px',
                  background: 'rgba(13, 15, 23, 0.75)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  padding: '24px',
                  boxSizing: 'border-box',
                }}
              >
                {/* Accent Top Bar */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '3px',
                    background: card.accent,
                    boxShadow: `0 0 10px ${card.accent}44`,
                  }}
                />

                {/* Clean Vector Sector Icon (Replaces squished text logo) */}
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: `${card.accent}15`,
                    border: `1px solid ${card.accent}33`,
                    color: card.accent,
                    boxShadow: `0 0 12px ${card.accent}15`,
                    marginBottom: '4px',
                  }}
                >
                  {card.icon}
                </div>

                {/* Project Title */}
                <h3
                  style={{
                    color: '#ffffff',
                    fontSize: '14px',
                    fontWeight: 600,
                    textAlign: 'center',
                    lineHeight: 1.45,
                    fontFamily: "'Inter', -apple-system, sans-serif",
                    margin: 0,
                  }}
                >
                  {card.title}
                </h3>

                {/* Client Metadata Label */}
                <span
                  style={{
                    color: 'var(--text-muted)',
                    fontSize: '11px',
                    fontFamily: "'JetBrains Mono', monospace",
                    letterSpacing: '0.2px',
                  }}
                >
                  {card.client}
                </span>

                <span
                  style={{
                    color: '#444',
                    fontSize: '10px',
                    fontFamily: "'JetBrains Mono', monospace",
                    userSelect: 'none',
                    marginTop: '4px',
                  }}
                >
                  [hover to flip]
                </span>
              </div>

              {/* ── BACK ── */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backfaceVisibility: 'hidden',
                  WebkitBackdropFilter: 'blur(12px)',
                  transform: 'rotateY(180deg)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  background: 'rgba(10, 11, 16, 0.92)',
                  backdropFilter: 'blur(12px)',
                  border: `1px solid ${card.accent}44`,
                  borderRadius: '4px',
                  padding: '20px',
                  overflow: 'hidden',
                  boxSizing: 'border-box',
                }}
              >
                {/* Accent Top Bar */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '3px',
                    background: card.accent,
                    boxShadow: `0 0 10px ${card.accent}44`,
                  }}
                />

                {/* Back Header */}
                <div>
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '10px',
                      color: card.accent,
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      marginBottom: '4px',
                    }}
                  >
                    {card.client}
                  </div>
                  <h4
                    style={{
                      color: '#ffffff',
                      fontSize: '13px',
                      fontWeight: 600,
                      fontFamily: "'Inter', -apple-system, sans-serif",
                      margin: 0,
                      lineHeight: 1.4,
                    }}
                  >
                    {card.title}
                  </h4>
                </div>

                {/* Metrics List */}
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '12px 0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    flex: 1,
                    justifyContent: 'center',
                  }}
                >
                  {card.metrics.map((m, j) => (
                    <li
                      key={j}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                        color: '#c8ccd4',
                        fontSize: '12px',
                        lineHeight: '1.5',
                        fontFamily: "'Inter', -apple-system, sans-serif",
                        fontWeight: 300,
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          color: card.accent,
                          fontSize: '8px',
                          marginTop: '4px',
                          flexShrink: 0,
                        }}
                      >
                        ▶
                      </span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack Footer */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    flexWrap: 'wrap',
                    paddingTop: '10px',
                    borderTop: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <span
                    style={{
                      color: 'var(--comment-green)',
                      fontSize: '10px',
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    tech:
                  </span>
                  {card.tech.split(', ').map((t, j) => (
                    <span
                      key={j}
                      style={{
                        color: card.accent,
                        fontSize: '10px',
                        fontFamily: "'JetBrains Mono', monospace",
                        background: `${card.accent}12`,
                        border: `1px solid ${card.accent}22`,
                        padding: '1px 6px',
                        borderRadius: '2px',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
