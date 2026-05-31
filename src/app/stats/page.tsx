'use client';

import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import type { PortfolioStats } from '@/types';

const SkillSphere = dynamic(() => import('@/components/three/SkillSphere'), { ssr: false });

/* ── Animated counter hook ──────────────────────────────────────────────── */
function useAnimatedCounter(target: number, duration: number = 1200) {
  const [value, setValue] = useState(0);
  const startTime = useRef<number | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    startTime.current = null;
    const animate = (timestamp: number) => {
      if (startTime.current === null) startTime.current = timestamp;
      const elapsed = timestamp - startTime.current;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration]);

  return value;
}

/* ── Stat card ──────────────────────────────────────────────────────────── */
interface StatCardProps {
  label: string;
  value: number;
  suffix?: string;
  accent: string;
  index: number;
}

function StatCard({ label, value, suffix, accent, index }: StatCardProps) {
  const animated = useAnimatedCounter(value);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.06)',
        padding: '20px 24px',
        position: 'relative',
        overflow: 'hidden',
        clipPath:
          'polygon(8px 0%, calc(100% - 8px) 0%, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0% calc(100% - 8px), 0% 8px)',
      }}
    >
      {/* Accent glow */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
        }}
      />

      <div
        style={{
          color: accent,
          fontSize: '28px',
          fontWeight: 700,
          fontFamily: "'JetBrains Mono', monospace",
          lineHeight: 1,
          marginBottom: '8px',
        }}
      >
        {animated}
        {suffix && (
          <span style={{ fontSize: '16px', color: '#666', marginLeft: '4px' }}>
            {suffix}
          </span>
        )}
      </div>
      <div
        style={{
          color: '#888',
          fontSize: '12px',
          fontFamily: "'Inter', sans-serif",
          letterSpacing: '0.5px',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </div>
    </motion.div>
  );
}

/* ── Language bar chart ─────────────────────────────────────────────────── */
function LanguageChart({ languages }: { languages: Record<string, number> }) {
  const sorted = Object.entries(languages).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const max = sorted.length > 0 ? sorted[0][1] : 1;

  const langColors: Record<string, string> = {
    Python: '#4e9af1',
    TypeScript: '#3178c6',
    JavaScript: '#f5a623',
    Java: '#ec4899',
    'Jupyter Notebook': '#00d4aa',
    HTML: '#e34c26',
    CSS: '#563d7c',
    Shell: '#89e051',
    C: '#555555',
    'C++': '#f34b7d',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.06)',
        padding: '20px 24px',
        clipPath:
          'polygon(8px 0%, calc(100% - 8px) 0%, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0% calc(100% - 8px), 0% 8px)',
      }}
    >
      <div
        style={{
          color: '#4e9af1',
          fontSize: '12px',
          fontFamily: "'JetBrains Mono', monospace",
          fontWeight: 600,
          marginBottom: '16px',
          letterSpacing: '0.5px',
        }}
      >
        LANGUAGES
      </div>
      {sorted.map(([lang, count], i) => {
        const pct = (count / max) * 100;
        const color = langColors[lang] || '#a855f7';
        return (
          <div
            key={lang}
            style={{ marginBottom: '10px' }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '4px',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '12px',
              }}
            >
              <span style={{ color: '#c8ccd4' }}>{lang}</span>
              <span style={{ color: '#666' }}>{count} repos</span>
            </div>
            <div
              style={{
                height: '6px',
                background: 'rgba(255,255,255,0.04)',
                borderRadius: '3px',
                overflow: 'hidden',
              }}
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.8, delay: 0.6 + i * 0.06, ease: 'easeOut' }}
                style={{
                  height: '100%',
                  background: `linear-gradient(90deg, ${color}, ${color}88)`,
                  borderRadius: '3px',
                }}
              />
            </div>
          </div>
        );
      })}
    </motion.div>
  );
}

/* ── Skills category bar chart ──────────────────────────────────────────── */
function SkillsBreakdown() {
  // Import done inline to avoid circulars - using static data from SKILL_DATA
  const categories = [
    { name: 'Programming', color: '#4e9af1', count: 6 },
    { name: 'Frameworks & Libraries', color: '#a855f7', count: 8 },
    { name: 'AI & ML', color: '#00d4aa', count: 7 },
    { name: 'Web & Backend', color: '#ec4899', count: 7 },
    { name: 'Tools & Platforms', color: '#f5a623', count: 7 },
  ];
  const max = Math.max(...categories.map((c) => c.count));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.06)',
        padding: '20px 24px',
        clipPath:
          'polygon(8px 0%, calc(100% - 8px) 0%, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0% calc(100% - 8px), 0% 8px)',
      }}
    >
      <div
        style={{
          color: '#a855f7',
          fontSize: '12px',
          fontFamily: "'JetBrains Mono', monospace",
          fontWeight: 600,
          marginBottom: '16px',
          letterSpacing: '0.5px',
        }}
      >
        SKILLS BY CATEGORY
      </div>
      {categories.map((cat, i) => {
        const pct = (cat.count / max) * 100;
        return (
          <div key={cat.name} style={{ marginBottom: '10px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '4px',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '12px',
              }}
            >
              <span style={{ color: '#c8ccd4' }}>{cat.name}</span>
              <span style={{ color: '#666' }}>{cat.count} skills</span>
            </div>
            <div
              style={{
                height: '6px',
                background: 'rgba(255,255,255,0.04)',
                borderRadius: '3px',
                overflow: 'hidden',
              }}
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.8, delay: 0.7 + i * 0.06, ease: 'easeOut' }}
                style={{
                  height: '100%',
                  background: `linear-gradient(90deg, ${cat.color}, ${cat.color}88)`,
                  borderRadius: '3px',
                }}
              />
            </div>
          </div>
        );
      })}
    </motion.div>
  );
}

/* ── Main Stats Page ────────────────────────────────────────────────────── */
export default function StatsPage() {
  const [stats, setStats] = useState<PortfolioStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/stats')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch stats');
        return res.json();
      })
      .then((data: PortfolioStats) => {
        setStats(data);
        setLoading(false);
      })
      .catch((err: Error) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ maxWidth: '1040px', margin: '0 auto' }}>
      <Breadcrumbs />

      {/* Page header */}
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '11px',
          color: '#6a9955',
          marginBottom: '6px',
        }}
      >
        {'// dashboard & analytics'}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
        <span style={{ color: '#888', fontSize: '12px', fontFamily: "'JetBrains Mono', monospace" }}>
          In [10]:
        </span>
        <h1
          style={{
            fontSize: '20px',
            fontWeight: 700,
            color: '#fff',
            margin: 0,
            fontFamily: "'Inter', sans-serif",
          }}
        >
          Stats Dashboard
        </h1>
      </div>

      {loading && (
        <div
          style={{
            textAlign: 'center',
            padding: '60px',
            color: '#555',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '13px',
          }}
        >
          Loading stats...
        </div>
      )}

      {error && (
        <div
          style={{
            borderLeft: '3px solid #f44747',
            padding: '12px 16px',
            color: '#f44747',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '13px',
          }}
        >
          Error loading stats: {error}
        </div>
      )}

      {stats && (
        <>
          {/* Stat cards grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
              gap: '12px',
              marginBottom: '20px',
            }}
          >
            <StatCard
              label="Total Projects"
              value={stats.totalProjects}
              accent="#4e9af1"
              index={0}
            />
            <StatCard
              label="Skills"
              value={stats.totalSkills}
              accent="#a855f7"
              index={1}
            />
            <StatCard
              label="Experience (Years)"
              value={stats.experienceYears}
              suffix="+"
              accent="#00d4aa"
              index={2}
            />
            <StatCard
              label="GitHub Repos"
              value={stats.github?.publicRepos ?? 0}
              accent="#f5a623"
              index={3}
            />
            <StatCard
              label="GitHub Stars"
              value={stats.github?.stars ?? 0}
              accent="#ec4899"
              index={4}
            />
            <StatCard
              label="Followers"
              value={stats.github?.followers ?? 0}
              accent="#ce9178"
              index={5}
            />
            <StatCard
              label="Achievements"
              value={stats.certifications}
              accent="#56d4bc"
              index={6}
            />
            <StatCard
              label="Recent Activity"
              value={stats.github?.recentActivity ?? 0}
              suffix="/30d"
              accent="#4e9af1"
              index={7}
            />
          </div>

          {/* Charts row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '12px',
              marginBottom: '16px',
            }}
          >
            {stats.github?.languages && Object.keys(stats.github.languages).length > 0 && (
              <LanguageChart languages={stats.github.languages} />
            )}
            <SkillsBreakdown />
          </div>

          {/* 3D Skill Sphere */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.06)',
              padding: '24px',
              clipPath:
                'polygon(8px 0%, calc(100% - 8px) 0%, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0% calc(100% - 8px), 0% 8px)',
            }}
          >
            <div
              style={{
                color: '#00d4aa',
                fontSize: '12px',
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 600,
                marginBottom: '16px',
                letterSpacing: '0.5px',
              }}
            >
              3D INTERACTIVE SKILLS GLOBE
            </div>
            <SkillSphere />
          </motion.div>
        </>
      )}
    </div>
  );
}
