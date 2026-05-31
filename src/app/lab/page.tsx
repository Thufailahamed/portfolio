'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import LabCard from '@/components/lab/LabCard';
import labExperiments from '@/data/lab-experiments';

const SortingVisualizer = dynamic(() => import('@/components/lab/experiments/SortingVisualizer'), { ssr: false });
const PathfindingVisualizer = dynamic(() => import('@/components/lab/experiments/PathfindingVisualizer'), { ssr: false });
const NeuralNetworkViz = dynamic(() => import('@/components/lab/experiments/NeuralNetworkViz'), { ssr: false });
const TransformerAttentionViz = dynamic(() => import('@/components/lab/experiments/TransformerAttentionViz'), { ssr: false });
const GeneticAgentPlayground = dynamic(() => import('@/components/lab/experiments/GeneticAgentPlayground'), { ssr: false });

const EXPERIMENT_COMPONENTS: Record<string, React.ComponentType> = {
  'sorting-visualizer': SortingVisualizer,
  'pathfinding-visualizer': PathfindingVisualizer,
  'neural-network-viz': NeuralNetworkViz,
  'transformer-attention-viz': TransformerAttentionViz,
  'genetic-agent-playground': GeneticAgentPlayground,
};

export default function LabPage() {
  const [activeExperiment, setActiveExperiment] = useState<string | null>(null);

  const handleSelect = (slug: string) => {
    setActiveExperiment((prev) => (prev === slug ? null : slug));
  };

  const ActiveComponent = activeExperiment ? EXPERIMENT_COMPONENTS[activeExperiment] : null;
  const activeData = labExperiments.find((e) => e.slug === activeExperiment);

  return (
    <div style={{ maxWidth: '1040px', margin: '0 auto', padding: '24px 20px 60px' }}>
      <Breadcrumbs />

      {/* Section header */}
      <div style={{ marginBottom: '28px' }}>
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10px',
            color: '#555',
            fontWeight: 600,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            marginBottom: '8px',
          }}
        >
          {'[0]'} notebook.lab
        </div>
        <h1
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '28px',
            fontWeight: 700,
            color: '#ffffff',
            letterSpacing: '-0.5px',
            marginBottom: '8px',
          }}
        >
          Lab
        </h1>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '13px',
            color: '#71717a',
            fontWeight: 300,
            maxWidth: '540px',
            lineHeight: 1.6,
          }}
        >
          Interactive experiments and visualizations. Click a card to launch.
        </p>
      </div>

      {/* Experiment grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '16px',
          marginBottom: '24px',
        }}
      >
        {labExperiments.map((exp) => (
          <LabCard
            key={exp.slug}
            experiment={exp}
            onSelect={() => handleSelect(exp.slug)}
            isActive={activeExperiment === exp.slug}
          />
        ))}
      </div>

      {/* Active experiment inline */}
      {ActiveComponent && activeData && (
        <div className="corner-brackets">
          <div
            className="box-corner"
            style={{
              background: 'var(--bg-glass)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid var(--border-subtle)',
              overflow: 'hidden',
            }}
          >
            {/* Cell header */}
            <div
              style={{
                background: 'linear-gradient(135deg, #111320 0%, #161830 100%)',
                padding: '8px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '12px',
                    fontWeight: 600,
                    color: '#4e9af1',
                    letterSpacing: '0.5px',
                  }}
                >
                  In [*]:
                </span>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '11px',
                    color: '#71717a',
                  }}
                >
                  {activeData.title}
                </span>
              </div>
              <button
                onClick={() => setActiveExperiment(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#555',
                  cursor: 'pointer',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '12px',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#ef4444'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = '#555'; }}
              >
                [x] close
              </button>
            </div>

            {/* Experiment content */}
            <div
              style={{
                borderLeft: '3px solid var(--accent-blue)',
                padding: '20px 24px',
              }}
            >
              <ActiveComponent />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
