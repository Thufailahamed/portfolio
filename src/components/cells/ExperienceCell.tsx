'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  bullets: string[];
  accent: string;
}

const experiences: Experience[] = [
  {
    title: 'AI Engineer',
    company: 'CurveUp',
    location: 'Dubai (Hybrid)',
    period: 'January 2025 – Present',
    accent: '#00d4aa',
    summary:
      'Deep learning and generative models research — improving model efficiency, scalability, and edge deployment.',
    bullets: [
      'Conduct research on deep learning and generative models, improving model efficiency, scalability, and real-world applicability.',
      'Implemented pruning and quantization techniques, reducing inference latency by up to 40% and cutting memory footprint for deployment-ready systems.',
    ],
  },
  {
    title: 'AI Engineer Intern',
    company: 'Kode Tech',
    location: 'Sri Lanka (Hybrid)',
    period: 'May 2025 – July 2025',
    accent: '#4e9af1',
    summary:
      'Intelligent LLM agent systems — modular multi-step pipelines and Model Context Protocol servers.',
    bullets: [
      'Developed and deployed intelligent AI agents using OpenAI GPT-4o and LangChain, enabling task automation and natural language interaction across business workflows.',
      'Built modular, multi-step agent pipelines with LangGraph supporting real-time decision trees and dynamic memory handling.',
      'Configured and managed MCP (Model Context Protocol) servers for scalable, low-latency LLM inference across production environments.',
    ],
  },
  {
    title: 'PRISM Research Intern',
    company: 'Samsung R&D Institute India',
    location: 'Bangalore (Remote)',
    period: 'September 2024 – May 2025',
    accent: '#a855f7',
    summary:
      'Text-to-image diffusion models research — query-centric synthetic visual content generation.',
    bullets: [
      'Conducted advanced research on text-to-image diffusion models, delivering high-quality query-specific synthetic visual content for mobile platforms.',
      'Enhanced synthetic image generation pipelines for AI-assisted design, personalized content, and data augmentation use cases.',
      'Collaborated directly with Samsung R&D engineers to deploy generative AI models at production scale.',
    ],
  },
];

export default function ExperienceCell() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const toggle = (i: number) =>
    setExpanded((prev) => (prev === i ? null : i));

  return (
    <div style={{ padding: '12px 0', position: 'relative' }}>
      {/* ----- vertical timeline line ----- */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '7px',
          top: '16px',
          bottom: '16px',
          width: '2px',
          background:
            'linear-gradient(to bottom, #00d4aa 0%, #4e9af1 50%, #a855f7 100%)',
          borderRadius: '1px',
          opacity: 0.25,
        }}
      />

      {experiences.map((exp, i) => {
        const isOpen = expanded === i;
        const isHovered = hoveredIdx === i;

        return (
          <div
            key={i}
            style={{
              marginLeft: '28px',
              marginBottom: i === experiences.length - 1 ? 0 : '16px',
              position: 'relative',
            }}
          >
            {/* ----- timeline dot ----- */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '-26px',
                top: '18px',
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: isOpen || isHovered ? exp.accent : '#111320',
                border: isOpen || isHovered ? `2px solid ${exp.accent}` : '2px solid rgba(255,255,255,0.15)',
                boxShadow: isOpen || isHovered ? `0 0 12px ${exp.accent}` : 'none',
                transition: 'all 0.3s ease',
                zIndex: 3,
              }}
            />

            {/* ----- card ----- */}
            <div
              onClick={() => toggle(i)}
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggle(i);
                }
              }}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="box-corner-sm"
              style={{
                background: 'rgba(14, 16, 24, 0.65)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                borderLeft: `3px solid ${exp.accent}`,
                padding: '16px 20px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                boxShadow: isHovered
                  ? `0 8px 32px ${exp.accent}12`
                  : 'none',
                borderColor: isHovered
                  ? `${exp.accent}44`
                  : 'rgba(255, 255, 255, 0.06)',
              }}
            >
              {/* ----- header row ----- */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '8px 12px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    minWidth: 0,
                  }}
                >
                  {/* Job Title and Blinking Cursor */}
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
                      {exp.title}
                    </span>
                    {/* blinking >>> cursor */}
                    <span
                      aria-hidden="true"
                      className="blinking-cursor"
                      style={{
                        color: exp.accent,
                        fontSize: '11px',
                        fontWeight: 700,
                        letterSpacing: '1px',
                        fontFamily: "'JetBrains Mono', monospace",
                      }}
                    >
                      {'>>>'}
                    </span>
                  </div>

                  {/* Company & Location Badges */}
                  <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                    <span
                      className="box-corner-sm"
                      style={{
                        background: `${exp.accent}12`,
                        color: exp.accent,
                        border: `1px solid ${exp.accent}33`,
                        padding: '2px 8px',
                        fontSize: '10px',
                        fontWeight: 600,
                        fontFamily: "'JetBrains Mono', monospace",
                        letterSpacing: '0.5px',
                        display: 'inline-block',
                      }}
                    >
                      {exp.company}
                    </span>
                    <span
                      style={{
                        color: '#88888b',
                        fontSize: '11px',
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 300,
                      }}
                    >
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Period Comment */}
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
                  {exp.period}
                </span>
              </div>

              {/* ----- collapsed summary ----- */}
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
                      {exp.summary}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ----- expanded bullets ----- */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    style={{ overflow: 'hidden' }}
                  >
                    <ul
                      style={{
                        marginTop: '12px',
                        paddingLeft: '0',
                        listStyle: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                      }}
                    >
                      {exp.bullets.map((b, j) => (
                        <li
                          key={j}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '10px',
                            color: '#e0e0e0',
                            fontSize: '12px',
                            lineHeight: '1.6',
                            fontFamily: "'Inter', sans-serif",
                            fontWeight: 300,
                          }}
                        >
                          {/* green bullet marker */}
                          <span
                            aria-hidden="true"
                            style={{
                              color: '#6a9955',
                              fontSize: '10px',
                              marginTop: '4px',
                              flexShrink: 0,
                              lineHeight: 1,
                            }}
                          >
                            ▶
                          </span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        );
      })}
    </div>
  );
}
