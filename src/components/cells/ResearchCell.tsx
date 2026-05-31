'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const TAGS = ['MARL', 'Urban Logistics', 'Routing', 'Smart Cities', 'Decentralized'];

export default function ResearchCell() {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="box-corner cell-hover"
      style={{
        backgroundColor: 'rgba(14, 16, 24, 0.65)',
        border: '1px solid rgba(255, 255, 255, 0.06)',
        padding: '24px',
        cursor: 'default',
        maxWidth: '720px',
        width: '100%',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        position: 'relative',
        transition: 'transform 0.3s ease, border-color 0.3s ease',
        transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
        borderColor: hovered ? 'rgba(78, 154, 241, 0.2)' : 'rgba(255, 255, 255, 0.06)',
      }}
    >
      {/* Corner Bracket Highlight */}
      {hovered && (
        <div className="corner-brackets" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />
      )}

      {/* Header bar */}
      <div
        style={{
          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          fontSize: '11px',
          color: '#6a9955',
          marginBottom: '14px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        <span>📄</span>
        <span>arxiv.org/abs/2405.xxxxx</span>
        <span style={{ color: '#444' }}>|</span>
        <span style={{ color: '#888' }}>[pdf] [other]</span>
      </div>

      {/* Title */}
      <h3
        style={{
          fontSize: '17px',
          fontWeight: 700,
          color: '#ffffff',
          lineHeight: 1.4,
          marginBottom: '10px',
          fontFamily: "'Inter', sans-serif",
          letterSpacing: '-0.2px',
        }}
      >
        Decentralized Urban Logistics: A Survey from the Perspective of Multi-Agent Reinforcement Learning
      </h3>

      {/* Authors */}
      <div
        style={{
          fontSize: '12px',
          color: '#4e9af1',
          marginBottom: '16px',
          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        Thufail Ahamed<span style={{ color: '#6a6a6a' }}>,</span> et al.
      </div>

      {/* Abstract */}
      <div
        style={{
          fontSize: '13px',
          color: '#a0a0ab',
          lineHeight: 1.7,
          marginBottom: '20px',
          fontFamily: "'Inter', sans-serif",
          fontWeight: 300,
        }}
      >
        Conducted a comprehensive survey on Multi-Agent Reinforcement Learning (MARL) in decentralized urban logistics,
        analyzing routing, delivery optimization, and scalability challenges. We compared centralized vs decentralized
        decision-making frameworks and identified open challenges in fairness, sustainability, and smart city integration.
      </div>

      {/* Tags */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          marginBottom: '20px',
        }}
      >
        {TAGS.map((tag) => (
          <span
            key={tag}
            className="box-corner-sm"
            style={{
              fontSize: '11px',
              color: '#00d4aa',
              border: '1px solid rgba(0, 212, 170, 0.25)',
              backgroundColor: 'rgba(0, 212, 170, 0.05)',
              padding: '3px 10px',
              lineHeight: 1.4,
              fontFamily: "'JetBrains Mono', monospace",
              transition: 'all 0.2s ease',
              display: 'inline-block',
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          fontSize: '11px',
          color: '#6a9955',
          fontFamily: "'JetBrains Mono', monospace",
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          paddingTop: '12px',
        }}
      >
        <span style={{ color: '#4e9af1' }}>▶</span>
        <span>Submitted 2024 | Under Review (IEEE Transactions on Intelligent Transportation Systems)</span>
      </div>
    </motion.div>
  );
}
