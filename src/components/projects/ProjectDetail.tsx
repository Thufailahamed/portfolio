'use client';

import Link from 'next/link';
import { ExternalLink, ArrowLeft, GitBranch } from 'lucide-react';
import type { Project } from '@/types';
import Badge from '@/components/ui/Badge';

interface ProjectDetailProps {
  project: Project;
}

const categoryLabels: Record<string, string> = {
  'ai-ml': 'AI/ML',
  web: 'Web',
  freelance: 'Freelance',
  research: 'Research',
};

export default function ProjectDetail({ project }: ProjectDetailProps) {
  return (
    <div style={{ maxWidth: '860px', margin: '0 auto' }}>
      {/* Back link */}
      <Link
        href="/projects"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '12px',
          color: '#4e9af1',
          textDecoration: 'none',
          marginBottom: '24px',
          transition: 'color 0.15s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = '#7ab8f7';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = '#4e9af1';
        }}
      >
        <ArrowLeft size={14} />
        ~/projects
      </Link>

      {/* Notebook cell output container */}
      <div
        style={{
          borderLeft: `3px solid ${project.accent}`,
          background: 'linear-gradient(180deg, #090b10 0%, #0a0c12 100%)',
          padding: '28px 32px',
          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        {/* Category + client row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            flexWrap: 'wrap',
            marginBottom: '12px',
          }}
        >
          <Badge color={project.accent}>
            {categoryLabels[project.category] || project.category}
          </Badge>
          {project.client && (
            <Badge color="#f5a623">{project.client}</Badge>
          )}
          {project.period && (
            <span
              style={{
                fontSize: '11px',
                color: '#555',
                letterSpacing: '0.3px',
              }}
            >
              {project.period}
            </span>
          )}
        </div>

        {/* Title */}
        <h1
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '28px',
            fontWeight: 700,
            color: '#e4e4e7',
            margin: '0 0 16px',
            lineHeight: 1.3,
            letterSpacing: '-0.3px',
          }}
        >
          {project.title}
        </h1>

        {/* Description */}
        <div
          style={{
            fontSize: '14px',
            color: '#a0a0ab',
            lineHeight: 1.7,
            marginBottom: '24px',
            fontFamily: "'Inter', sans-serif",
          }}
        >
          {project.longDescription || project.description}
        </div>

        {/* Tech tags */}
        <div style={{ marginBottom: '24px' }}>
          <div
            style={{
              fontSize: '11px',
              color: '#6a9955',
              marginBottom: '8px',
              letterSpacing: '0.3px',
            }}
          >
            {'# tech_stack'}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {project.tech.map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: '11px',
                  color: project.accent,
                  padding: '4px 12px',
                  border: `1px solid ${project.accent}33`,
                  borderRadius: '2px',
                  background: `${project.accent}0d`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Metrics */}
        {project.metrics && project.metrics.length > 0 && (
          <div style={{ marginBottom: '24px' }}>
            <div
              style={{
                fontSize: '11px',
                color: '#6a9955',
                marginBottom: '8px',
                letterSpacing: '0.3px',
              }}
            >
              {'# metrics'}
            </div>
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                padding: '16px',
                borderRadius: '2px',
              }}
            >
              {project.metrics.map((metric, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '8px',
                    fontSize: '12px',
                    color: '#a0a0ab',
                    lineHeight: 1.6,
                    padding: '4px 0',
                  }}
                >
                  <span style={{ color: '#00d4aa', fontSize: '11px' }}>&gt;</span>
                  {metric}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bullets */}
        {project.bullets.length > 0 && (
          <div style={{ marginBottom: '24px' }}>
            <div
              style={{
                fontSize: '11px',
                color: '#6a9955',
                marginBottom: '8px',
                letterSpacing: '0.3px',
              }}
            >
              {'# highlights'}
            </div>
            <ul
              style={{
                listStyle: 'none',
                margin: 0,
                padding: 0,
              }}
            >
              {project.bullets.map((bullet, i) => (
                <li
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                    fontSize: '13px',
                    color: '#a0a0ab',
                    lineHeight: 1.6,
                    padding: '4px 0',
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  <span
                    style={{
                      color: project.accent,
                      fontSize: '8px',
                      marginTop: '6px',
                      flexShrink: 0,
                    }}
                  >
                    ●
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* GitHub link */}
        {project.githubUrl && (
          <div>
            <Link
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '12px',
                color: '#e4e4e7',
                textDecoration: 'none',
                padding: '8px 16px',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '2px',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
              }}
            >
              <GitBranch size={14} />
              View Source
              <ExternalLink size={12} style={{ opacity: 0.5 }} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
