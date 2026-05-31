'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
}

const categoryLabels: Record<string, string> = {
  'ai-ml': 'AI/ML',
  web: 'Web',
  freelance: 'Freelance',
  research: 'Research',
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
    >
      <motion.div
        style={{
          position: 'relative',
          background: 'rgba(13, 15, 23, 0.72)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '4px',
          overflow: 'hidden',
          cursor: 'pointer',
          transition: 'border-color 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease',
        }}
        whileHover={{
          y: -4,
          boxShadow: `0 8px 30px ${project.accent}12, 0 0 20px rgba(0,0,0,0.5)`,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = project.accent;
          e.currentTarget.style.backgroundColor = 'rgba(13, 15, 23, 0.88)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
          e.currentTarget.style.backgroundColor = 'rgba(13, 15, 23, 0.72)';
        }}
      >
        {/* Real Jupyter Cell Left Focus Indicator */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: '4px',
            background: project.accent,
            boxShadow: `0 0 8px ${project.accent}50`,
          }}
        />

        <div style={{ padding: '20px 20px 20px 24px' }}>
          {/* Header row: category tag & link arrow */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '12px',
            }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '9px',
                fontWeight: 600,
                color: project.accent,
                background: `${project.accent}12`,
                border: `1px solid ${project.accent}33`,
                padding: '2px 8px',
                borderRadius: '2px',
                letterSpacing: '0.5px',
                textTransform: 'uppercase',
              }}
            >
              {categoryLabels[project.category] || project.category}
            </span>

            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '11px',
                color: project.accent,
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontWeight: 600,
              }}
            >
              Details
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" style={{ display: 'block' }}>
                <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </div>

          {/* Title */}
          <h3
            style={{
              fontFamily: "'Inter', -apple-system, sans-serif",
              fontSize: '16px',
              fontWeight: 600,
              color: '#ffffff',
              margin: '0 0 8px 0',
              lineHeight: 1.4,
            }}
          >
            {project.title}
          </h3>

          {/* Description */}
          <p
            style={{
              fontFamily: "'Inter', -apple-system, sans-serif",
              fontSize: '13px',
              color: '#a0a0ab',
              lineHeight: 1.6,
              margin: '0 0 16px 0',
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              fontWeight: 300,
            }}
          >
            {project.description}
          </p>

          {/* Tech tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {project.tech.slice(0, 5).map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '9px',
                  color: '#666',
                  padding: '2px 6px',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '2px',
                  background: 'rgba(255, 255, 255, 0.01)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
