'use client';

import React from 'react';

const cards = [
  {
    id: 1,
    title: 'Query-Centric Synthetic Data Generation',
    points: [
      'Conducted advanced research on text-to-image diffusion models to produce query-specific synthetic visual content for Samsung R&D.',
      'Expanded generation methodologies for personalized content, AI-assisted design, and data augmentation.',
    ],
    tags: ['PyTorch', 'Diffusion', 'Samsung R&D', 'Synthetic Data'],
    githubUrl: 'https://github.com/Thufailahamed/Diffusion-Model_Website/tree/master',
    decoration: 'loss-graph',
    accent: '#4e9af1',
  },
  {
    id: 2,
    title: 'Stable Diffusion 3 + Flow Matching',
    points: [
      'Designed an advanced text-to-image system using Stable Diffusion 3, optimizing inference pipelines for speed and memory efficiency.',
      'Researched fine-tuning strategies to enhance fidelity, coherence, and controllability of generated outputs.',
    ],
    tags: ['Stable Diffusion 3', 'Flow Matching', 'Image Generation'],
    githubUrl: 'https://github.com/Thufailahamed/Stable-Diffusion-3-with-Flow-Matching-for-High-Fidelity-Text-to-Image-Generation',
    decoration: 'epoch-counter',
    accent: '#00d4aa',
  },
  {
    id: 3,
    title: 'Adaptive Reasoning on ARC AGI',
    points: [
      'Designed adaptive reasoning methods for ARC AGI benchmark tasks using test-time training, dynamic fine-tuning, and multi-task learning.',
      'Built modular PyTorch pipelines integrating reinforcement learning concepts for flexible adaptation.',
    ],
    tags: ['PyTorch', 'Test-Time Training', 'ARC AGI', 'RL'],
    githubUrl: 'https://github.com/Thufailahamed/Adaptive-Reasoning-on-ARC-AGI-Benchmark-Tasks-using-Test-Time-Training',
    decoration: 'accuracy-graph',
    accent: '#a855f7',
  },
];

function TrainingLossGraph() {
  return (
    <div style={{ marginTop: '8px' }}>
      <svg
        viewBox="0 0 300 100"
        style={{ width: '100%', height: '70px', display: 'block' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Grid lines */}
        <line x1="0" y1="25" x2="300" y2="25" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
        <line x1="0" y1="50" x2="300" y2="50" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
        <line x1="0" y1="75" x2="300" y2="75" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />

        {/* Loss curve - downward trend */}
        <polyline
          fill="none"
          stroke="#4e9af1"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points="5,90 20,85 40,78 60,70 80,65 100,55 120,50 140,42 160,38 180,30 200,28 220,22 240,18 260,15 280,12 295,10"
        />

        {/* Glow effect */}
        <polyline
          fill="none"
          stroke="#4e9af1"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.2"
          points="5,90 20,85 40,78 60,70 80,65 100,55 120,50 140,42 160,38 180,30 200,28 220,22 240,18 260,15 280,12 295,10"
        />

        <text x="5" y="96" fill="#555" fontSize="8" fontFamily="'JetBrains Mono', monospace">
          Epoch 0
        </text>
        <text x="245" y="96" fill="#555" fontSize="8" fontFamily="'JetBrains Mono', monospace">
          Epoch 200
        </text>
        <text x="5" y="14" fill="#4e9af1" fontSize="8" fontFamily="'JetBrains Mono', monospace" fontWeight="600">
          Loss: 2.45
        </text>
        <text x="245" y="14" fill="#4e9af1" fontSize="8" fontFamily="'JetBrains Mono', monospace" fontWeight="600">
          Loss: 0.03
        </text>
      </svg>
    </div>
  );
}

function EpochCounter() {
  return (
    <div
      style={{
        marginTop: '8px',
        background: 'rgba(0, 0, 0, 0.3)',
        borderRadius: '3px',
        padding: '8px 12px',
        border: '1px solid rgba(255,255,255,0.06)',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '11px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
        <span style={{ color: 'var(--text-muted)' }}>Training Progress</span>
        <span style={{ color: '#00d4aa', fontWeight: 600 }}>73.5%</span>
      </div>
      <div style={{ width: '100%', background: 'rgba(255,255,255,0.05)', borderRadius: '999px', height: '4px', marginBottom: '6px', overflow: 'hidden' }}>
        <div
          style={{ width: '73.5%', background: '#00d4aa', height: '100%', borderRadius: '999px' }}
        />
      </div>
      <div style={{ color: 'var(--comment-green)' }}>
        Epoch: 147/200 | Loss: 0.0231
      </div>
    </div>
  );
}

function AccuracyGraph() {
  return (
    <div style={{ marginTop: '8px' }}>
      <svg
        viewBox="0 0 300 100"
        style={{ width: '100%', height: '70px', display: 'block' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Grid lines */}
        <line x1="0" y1="25" x2="300" y2="25" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
        <line x1="0" y1="50" x2="300" y2="50" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
        <line x1="0" y1="75" x2="300" y2="75" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />

        {/* Accuracy curve - upward trend */}
        <polyline
          fill="none"
          stroke="#a855f7"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points="5,90 25,85 45,80 65,72 85,68 105,60 125,52 145,45 165,38 185,32 205,26 225,20 245,16 265,12 285,8 295,5"
        />

        {/* Glow effect */}
        <polyline
          fill="none"
          stroke="#a855f7"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.2"
          points="5,90 25,85 45,80 65,72 85,68 105,60 125,52 145,45 165,38 185,32 205,26 225,20 245,16 265,12 285,8 295,5"
        />

        <text x="5" y="96" fill="#555" fontSize="8" fontFamily="'JetBrains Mono', monospace">
          0%
        </text>
        <text x="275" y="96" fill="#555" fontSize="8" fontFamily="'JetBrains Mono', monospace">
          100%
        </text>
        <text x="5" y="14" fill="#a855f7" fontSize="8" fontFamily="'JetBrains Mono', monospace" fontWeight="600">
          Acc: 12%
        </text>
        <text x="240" y="14" fill="#a855f7" fontSize="8" fontFamily="'JetBrains Mono', monospace" fontWeight="600">
          Acc: 96.8%
        </text>
      </svg>
    </div>
  );
}

function TerminalCard({
  card,
}: {
  card: (typeof cards)[number];
}) {
  return (
    <div
      style={{
        border: '1px solid rgba(255, 255, 255, 0.08)',
        background: 'rgba(13, 15, 23, 0.72)',
        borderRadius: '4px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = card.accent;
        e.currentTarget.style.boxShadow = `0 4px 20px ${card.accent}12`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Terminal Top Window Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '8px 14px',
          background: 'rgba(255, 255, 255, 0.02)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
        }}
      >
        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff5f57' }} />
        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#febc2e' }} />
        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#28c840' }} />
        <span
          style={{
            marginLeft: '6px',
            fontSize: '10.5px',
            fontFamily: "'JetBrains Mono', monospace",
            color: 'var(--text-muted)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {card.id}. projects.ai_ml()
        </span>
      </div>

      {/* Content Area */}
      <div
        style={{
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          flex: 1,
        }}
      >
        {/* Title */}
        <h3
          style={{
            fontSize: '14px',
            fontWeight: 600,
            color: '#ffffff',
            margin: 0,
            fontFamily: "'Inter', -apple-system, sans-serif",
            lineHeight: 1.4,
          }}
        >
          {card.title}
        </h3>

        {/* Bullet Points */}
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {card.points.map((point, idx) => (
            <li
              key={idx}
              style={{
                fontSize: '12px',
                color: '#b0b3bd',
                lineHeight: '1.6',
                fontFamily: "'Inter', -apple-system, sans-serif",
                fontWeight: 300,
                display: 'flex',
                alignItems: 'flex-start',
                gap: '6px',
              }}
            >
              <span style={{ color: card.accent, fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', flexShrink: 0 }}>&gt;</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {/* Tag Badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: 'auto' }}>
          {card.tags.map((tag) => (
            <span
              key={tag}
              style={{
                padding: '2px 6px',
                fontSize: '10px',
                fontFamily: "'JetBrains Mono', monospace",
                borderRadius: '2px',
                background: `${card.accent}12`,
                color: card.accent,
                border: `1px solid ${card.accent}22`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Custom Graph/Counter Visuals */}
        <div style={{ paddingTop: '4px' }}>
          {card.decoration === 'loss-graph' && <TrainingLossGraph />}
          {card.decoration === 'epoch-counter' && <EpochCounter />}
          {card.decoration === 'accuracy-graph' && <AccuracyGraph />}
        </div>

        {/* Clean, Premium GitHub Link Badge */}
        <a
          href={card.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            width: '100%',
            padding: '6px 12px',
            fontSize: '11px',
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 600,
            border: '1px solid rgba(255,255,255,0.06)',
            background: 'rgba(255,255,255,0.02)',
            color: '#c8ccd4',
            borderRadius: '4px',
            transition: 'all 0.2s ease',
            textDecoration: 'none',
            marginTop: '8px',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
            e.currentTarget.style.color = '#ffffff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
            e.currentTarget.style.color = '#c8ccd4';
          }}
        >
          <svg
            width="14"
            height="14"
            fill="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            style={{ display: 'block' }}
          >
            <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
          </svg>
          View on GitHub
        </a>
      </div>
    </div>
  );
}

export default function AIMLCell() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
        gap: '16px',
        width: '100%',
      }}
    >
      {cards.map((card) => (
        <TerminalCard key={card.id} card={card} />
      ))}
    </div>
  );
}
