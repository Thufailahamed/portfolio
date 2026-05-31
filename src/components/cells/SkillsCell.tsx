'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

// ── Types ────────────────────────────────────────────────────────────────────

interface Skill {
  name: string;
  proficiency: number;
  projects: string[];
}

interface SkillCategory {
  category: string;
  color: string;
  gradientFrom: string;
  gradientTo: string;
  skills: Skill[];
}

// ── Data ─────────────────────────────────────────────────────────────────────

const SKILL_DATA: SkillCategory[] = [
  {
    category: 'Programming',
    color: '#4e9af1',
    gradientFrom: 'rgba(78, 154, 241, 0.4)',
    gradientTo: '#4e9af1',
    skills: [
      { name: 'Python', proficiency: 98, projects: ['Samsung PRISM', 'UNDP AI Report Platform', 'Adaptive ARC AGI'] },
      { name: 'Java', proficiency: 85, projects: ['College Management System'] },
      { name: 'C++', proficiency: 78, projects: ['Academic Algorithms'] },
      { name: 'C', proficiency: 72, projects: ['Embedded Systems'] },
      { name: 'HTML/CSS', proficiency: 88, projects: ['Summit Management Platform'] },
      { name: 'JavaScript', proficiency: 85, projects: ['Summit Management Platform', 'Legal Practice Platform'] },
    ],
  },
  {
    category: 'Frameworks & Libraries',
    color: '#a855f7',
    gradientFrom: 'rgba(168, 85, 247, 0.4)',
    gradientTo: '#a855f7',
    skills: [
      { name: 'PyTorch', proficiency: 95, projects: ['Samsung PRISM', 'Adaptive ARC AGI', 'Stable Diffusion 3'] },
      { name: 'TensorFlow', proficiency: 80, projects: ['Samsung PRISM', 'Image Classifiers'] },
      { name: 'LangChain', proficiency: 92, projects: ['Kode Tech LLM Agents'] },
      { name: 'LangGraph', proficiency: 90, projects: ['Kode Tech Multi-Step Pipelines'] },
      { name: 'OpenCV', proficiency: 85, projects: ['Samsung PRISM', 'Trojan Horse Hunt'] },
      { name: 'supervision', proficiency: 80, projects: ['Computer Vision Detection'] },
      { name: 'NumPy / Pandas', proficiency: 95, projects: ['Samsung PRISM', 'European Space Agency Hunt'] },
      { name: 'Matplotlib / Sklearn', proficiency: 90, projects: ['Samsung PRISM', 'ESA Time Series Forecasting'] },
    ],
  },
  {
    category: 'AI & ML',
    color: '#00d4aa',
    gradientFrom: 'rgba(0, 212, 170, 0.4)',
    gradientTo: '#00d4aa',
    skills: [
      { name: 'Machine Learning', proficiency: 95, projects: ['NeurIPS Polymer Prediction', 'ESA Trojan Horse Hunt'] },
      { name: 'Deep Learning', proficiency: 92, projects: ['Samsung PRISM', 'Grand X-Ray Slam'] },
      { name: 'Computer Vision', proficiency: 90, projects: ['Grand X-Ray Slam', 'Stable Diffusion 3'] },
      { name: 'Reinforcement Learning', proficiency: 88, projects: ['Adaptive ARC AGI', 'Decentralized Urban Logistics'] },
      { name: 'RAG', proficiency: 92, projects: ['Kode Tech LLM Agents', 'UNDP Platform'] },
      { name: 'Diffusion Models', proficiency: 95, projects: ['Samsung PRISM', 'Stable Diffusion 3'] },
      { name: 'LLM Agents', proficiency: 92, projects: ['Kode Tech LLM Agents'] },
    ],
  },
  {
    category: 'Web & Backend',
    color: '#ec4899',
    gradientFrom: 'rgba(236, 72, 153, 0.4)',
    gradientTo: '#ec4899',
    skills: [
      { name: 'REST APIs', proficiency: 92, projects: ['UNDP Platform', 'Legal Practice Platform'] },
      { name: 'Node.js', proficiency: 88, projects: ['Summit Platform', 'Legal Practice Platform'] },
      { name: 'Flask', proficiency: 82, projects: ['UNDP AI Report Platform'] },
      { name: 'React', proficiency: 90, projects: ['Summit Platform', 'Legal Practice Platform'] },
      { name: 'SQL', proficiency: 88, projects: ['College Management System', 'Legal Practice Platform'] },
      { name: 'NoSQL', proficiency: 82, projects: ['Summit Platform', 'Real-Time Chat'] },
      { name: 'Firebase', proficiency: 80, projects: ['Summit Platform'] },
    ],
  },
  {
    category: 'Tools & Platforms',
    color: '#f5a623',
    gradientFrom: 'rgba(245, 166, 35, 0.4)',
    gradientTo: '#f5a623',
    skills: [
      { name: 'Git', proficiency: 95, projects: ['All Repositories'] },
      { name: 'Docker', proficiency: 85, projects: ['CurveUp Edge Deployment'] },
      { name: 'Azure (Certified)', proficiency: 90, projects: ['Summit Platform Deployment'] },
      { name: 'AWS', proficiency: 75, projects: ['Serverless Deployment'] },
      { name: 'MCP Servers', proficiency: 92, projects: ['Kode Tech AI Agents'] },
      { name: 'OpenAI API', proficiency: 95, projects: ['Kode Tech LLM Agents'] },
      { name: 'HuggingFace', proficiency: 90, projects: ['Stable Diffusion 3', 'LLM Fine-Tuning'] },
    ],
  },
];

// ── Sub-components ───────────────────────────────────────────────────────────

interface TooltipProps {
  visible: boolean;
  x: number;
  y: number;
  skillName: string;
  projects: string[];
}

function Tooltip({ visible, x, y, skillName, projects }: TooltipProps) {
  if (!visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        left: x + 12,
        top: y - 8,
        background: 'rgba(10, 12, 18, 0.95)',
        border: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        padding: '8px 12px',
        zIndex: 1000,
        pointerEvents: 'none',
        boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
        maxWidth: 260,
        borderRadius: '4px',
      }}
    >
      <div style={{ color: '#00d4aa', fontSize: 12, fontWeight: 600, marginBottom: 4, fontFamily: "'JetBrains Mono', monospace" }}>
        {skillName}
      </div>
      <div style={{ color: '#e0e0e0', fontSize: 11, fontFamily: "'Inter', sans-serif", fontWeight: 300, lineHeight: 1.4 }}>
        Used in: <span style={{ color: '#4e9af1' }}>{projects.join(', ')}</span>
      </div>
    </div>
  );
}

interface SkillBadgeProps {
  skill: Skill;
  categoryColor: string;
  onHover: (info: { visible: boolean; x: number; y: number; skillName: string; projects: string[] } | null) => void;
}

function SkillBadge({ skill, categoryColor, onHover }: SkillBadgeProps) {
  const [hovered, setHovered] = useState(false);

  const handleMouseEnter = useCallback(
    (e: React.MouseEvent) => {
      setHovered(true);
      onHover({
        visible: true,
        x: e.clientX,
        y: e.clientY,
        skillName: skill.name,
        projects: skill.projects,
      });
    },
    [onHover, skill.name, skill.projects],
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (hovered) {
        onHover({
          visible: true,
          x: e.clientX,
          y: e.clientY,
          skillName: skill.name,
          projects: skill.projects,
        });
      }
    },
    [hovered, onHover, skill.name, skill.projects],
  );

  const handleMouseLeave = useCallback(() => {
    setHovered(false);
    onHover(null);
  }, [onHover]);

  return (
    <motion.div
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        background: hovered ? `${categoryColor}15` : 'rgba(255, 255, 255, 0.02)',
        border: `1px solid ${hovered ? categoryColor : 'rgba(255, 255, 255, 0.06)'}`,
        padding: '6px 12px',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '12px',
        color: hovered ? '#ffffff' : '#c8ccd4',
        cursor: 'default',
        userSelect: 'none',
        borderRadius: '4px',
        transition: 'background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease',
        boxShadow: hovered ? `0 0 10px ${categoryColor}22` : 'none',
      }}
      whileHover={{ y: -2 }}
    >
      {skill.name}
    </motion.div>
  );
}

// ── Main Component ───────────────────────────────────────────────────────────

export default function SkillsCell() {
  const [tooltip, setTooltip] = useState<{
    visible: boolean;
    x: number;
    y: number;
    skillName: string;
    projects: string[];
  } | null>(null);

  const handleTooltip = useCallback(
    (info: { visible: boolean; x: number; y: number; skillName: string; projects: string[] } | null) => {
      setTooltip(info);
    },
    [],
  );

  return (
    <div
      style={{
        background: 'rgba(14, 16, 24, 0.65)',
        border: '1px solid rgba(255, 255, 255, 0.06)',
        padding: '24px 32px',
        fontFamily: "'Inter', sans-serif",
        color: '#cccccc',
        maxWidth: '100%',
        width: '100%',
        margin: '0 auto',
        boxSizing: 'border-box',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderRadius: '4px',
      }}
    >
      {/* Cell header */}
      <div
        style={{
          fontSize: 12,
          color: '#6a9955',
          fontFamily: "'JetBrains Mono', monospace",
          marginBottom: 6,
          userSelect: 'none',
        }}
      >
        {'// skills & proficiency matrix'}
      </div>
      <h2
        style={{
          fontSize: 20,
          fontWeight: 700,
          color: '#ffffff',
          margin: '0 0 28px 0',
          letterSpacing: '-0.3px',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        Technical Skillset
      </h2>

      {/* Categories */}
      {SKILL_DATA.map((group) => (
        <div key={group.category} style={{ marginBottom: 28 }}>
          {/* Category header */}
          <h3
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: group.color,
              textTransform: 'uppercase',
              letterSpacing: '1.5px',
              marginBottom: 14,
              paddingBottom: 8,
              borderBottom: `1px solid rgba(255, 255, 255, 0.05)`,
              fontFamily: "'JetBrains Mono', monospace",
              userSelect: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span style={{ color: group.color }}>▪</span>
            {group.category}
          </h3>

          {/* Skill badge grid (replaces progress bars) */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', paddingLeft: '8px' }}>
            {group.skills.map((skill) => (
              <SkillBadge
                key={skill.name}
                skill={skill}
                categoryColor={group.color}
                onHover={handleTooltip}
              />
            ))}
          </div>
        </div>
      ))}

      {/* Tooltip */}
      <Tooltip
        visible={tooltip?.visible ?? false}
        x={tooltip?.x ?? 0}
        y={tooltip?.y ?? 0}
        skillName={tooltip?.skillName ?? ''}
        projects={tooltip?.projects ?? []}
      />
    </div>
  );
}
