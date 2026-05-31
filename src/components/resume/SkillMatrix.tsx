'use client';

import { motion } from 'framer-motion';
import type { SkillCategory } from '@/types';

interface SkillMatrixProps {
  skills: SkillCategory[];
}

export default function SkillMatrix({ skills }: SkillMatrixProps) {
  return (
    <div>
      {/* Section label */}
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '10px',
          color: '#555',
          fontWeight: 600,
          letterSpacing: '1px',
          textTransform: 'uppercase',
          marginBottom: '16px',
          userSelect: 'none',
        }}
      >
        {'# skills_matrix'}
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
        }}
      >
        {skills.map((category) => (
          <div key={category.category}>
            {/* Category header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '10px',
              }}
            >
              <div
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: category.color,
                  boxShadow: `0 0 8px ${category.color}40`,
                }}
              />
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '12px',
                  color: category.color,
                  fontWeight: 600,
                  letterSpacing: '0.5px',
                  userSelect: 'none',
                }}
              >
                {category.category}
              </span>
            </div>

            {/* Skills tag wrap list (replaces progress bars) */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                paddingLeft: '14px',
              }}
            >
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  style={{
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                    padding: '4px 10px',
                    borderRadius: '4px',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '11px',
                    color: '#c8ccd4',
                    cursor: 'default',
                    userSelect: 'none',
                  }}
                >
                  {skill.name}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
