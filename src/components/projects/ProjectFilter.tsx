'use client';

import { CSSProperties } from 'react';

interface ProjectFilterProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  categories: string[];
}

export default function ProjectFilter({
  activeCategory,
  onCategoryChange,
  categories,
}: ProjectFilterProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        marginBottom: '28px',
        userSelect: 'none',
      }}
    >
      {categories.map((category) => {
        const isActive = activeCategory === category;
        const buttonStyle: CSSProperties = {
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '11px',
          fontWeight: isActive ? 600 : 400,
          letterSpacing: '0.3px',
          padding: '6px 14px',
          background: isActive
            ? 'rgba(78, 154, 241, 0.12)'
            : 'rgba(255, 255, 255, 0.02)',
          color: isActive ? '#4e9af1' : '#71717a',
          border: isActive
            ? '1px solid rgba(78, 154, 241, 0.35)'
            : '1px solid rgba(255, 255, 255, 0.06)',
          cursor: 'pointer',
          borderRadius: '4px',
          transition: 'all 0.2s ease',
          boxShadow: isActive ? '0 0 10px rgba(78, 154, 241, 0.12)' : 'none',
        };

        return (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            style={buttonStyle}
            onMouseEnter={(e) => {
              if (!isActive) {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                e.currentTarget.style.color = '#e4e4e7';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.06)';
                e.currentTarget.style.color = '#71717a';
              }
            }}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
