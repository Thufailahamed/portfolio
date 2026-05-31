'use client';

import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';

const ROW_HEIGHT = 42;
const ROW_GAP = 4;

const HEAD_THEMES = [
  {
    name: 'Head 0',
    label: 'Previous Token',
    color: '#4e9af1',
    glow: 'rgba(78, 154, 241, 0.35)',
    desc: 'Attends to the immediately preceding token — captures local left context.',
  },
  {
    name: 'Head 1',
    label: 'Next Token',
    color: '#00d4aa',
    glow: 'rgba(0, 212, 170, 0.35)',
    desc: 'Attends to the next token — captures local right context and forward dependencies.',
  },
  {
    name: 'Head 2',
    label: 'CLS / Anchor',
    color: '#a855f7',
    glow: 'rgba(168, 85, 247, 0.35)',
    desc: 'Focuses on the first token — simulates [CLS] anchor attention in BERT-style models.',
  },
  {
    name: 'Head 3',
    label: 'Semantic',
    color: '#f43f5e',
    glow: 'rgba(244, 63, 94, 0.35)',
    desc: 'Links semantically related tokens (nouns ↔ verbs, adjectives ↔ nouns).',
  },
  {
    name: 'Head 4',
    label: 'Self-Focus',
    color: '#eab308',
    glow: 'rgba(234, 179, 8, 0.35)',
    desc: 'Strong diagonal self-attention — each token primarily attends to itself.',
  },
  {
    name: 'Head 5',
    label: 'Global Uniform',
    color: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.35)',
    desc: 'Uniform attention across all tokens — aggregates global context equally.',
  },
];

const PRESETS = [
  'The quick brown fox jumps over the lazy dog',
  'Transformers use self attention mechanisms',
  'Machine learning models learn from data',
];

function softmaxRow(scores: number[]): number[] {
  const max = Math.max(...scores);
  const exps = scores.map((x) => Math.exp(x - max));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((x) => x / sum);
}

function computeAttention(tokens: string[]): number[][][] {
  const N = tokens.length;
  if (N === 0) return [];

  const matrices: number[][][] = Array(HEAD_THEMES.length)
    .fill(0)
    .map(() => Array(N).fill(0).map(() => Array(N).fill(0)));

  for (let h = 0; h < HEAD_THEMES.length; h++) {
    for (let i = 0; i < N; i++) {
      const rawScores = Array(N).fill(0);
      for (let j = 0; j < N; j++) {
        if (h === 0) rawScores[j] = j === i - 1 ? 5 : -2;
        else if (h === 1) rawScores[j] = j === i + 1 ? 5 : -2;
        else if (h === 2) rawScores[j] = j === 0 ? 4 : -2;
        else if (h === 3) {
          const ti = tokens[i].toLowerCase().replace(/[^a-z]/g, '');
          const tj = tokens[j].toLowerCase().replace(/[^a-z]/g, '');
          const pairs: [string, string][] = [
            ['fox', 'jumps'], ['jumps', 'fox'], ['brown', 'fox'],
            ['lazy', 'dog'], ['quick', 'brown'], ['machine', 'learning'],
            ['learning', 'models'], ['models', 'learn'], ['transformers', 'attention'],
            ['attention', 'mechanisms'],
          ];
          rawScores[j] = pairs.some(([a, b]) => (ti === a && tj === b) || (ti === b && tj === a))
            ? 6
            : (Math.sin(i * j + h) * 1.5) - 0.5;
        } else if (h === 4) rawScores[j] = j === i ? 6 : -2;
        else rawScores[j] = 0;
      }
      matrices[h][i] = softmaxRow(rawScores);
    }
  }
  return matrices;
}

export default function TransformerAttentionViz() {
  const [inputText, setInputText] = useState(PRESETS[0]);
  const [selectedHead, setSelectedHead] = useState(0);
  const [selectedToken, setSelectedToken] = useState(0);
  const [hoveredToken, setHoveredToken] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'graph' | 'matrix'>('graph');
  const [isPlaying, setIsPlaying] = useState(false);
  const [matrixHover, setMatrixHover] = useState<{ i: number; j: number } | null>(null);
  const graphRef = useRef<HTMLDivElement>(null);
  const [graphWidth, setGraphWidth] = useState(400);

  const tokens = useMemo(
    () => inputText.split(/\s+/).filter((t) => t.length > 0),
    [inputText],
  );

  const attentionWeights = useMemo(() => computeAttention(tokens), [tokens]);

  const activeMatrix = attentionWeights[selectedHead] ?? [];
  const theme = HEAD_THEMES[selectedHead];

  const activeToken = hoveredToken ?? selectedToken;
  const activeRow = activeMatrix[activeToken] ?? [];

  useEffect(() => {
    if (selectedToken >= tokens.length) setSelectedToken(Math.max(0, tokens.length - 1));
  }, [tokens.length, selectedToken]);

  useEffect(() => {
    if (!isPlaying || tokens.length === 0) return;
    const id = setInterval(() => {
      setSelectedToken((prev) => (prev + 1) % tokens.length);
      setHoveredToken(null);
    }, 1200);
    return () => clearInterval(id);
  }, [isPlaying, tokens.length]);

  useEffect(() => {
    const el = graphRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setGraphWidth(entry.contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [viewMode, tokens.length]);

  const rowY = useCallback((index: number) => index * (ROW_HEIGHT + ROW_GAP) + ROW_HEIGHT / 2, []);

  const graphHeight = tokens.length * (ROW_HEIGHT + ROW_GAP) - ROW_GAP;

  const handleTokenClick = (i: number) => {
    setSelectedToken(i);
    setHoveredToken(null);
    setIsPlaying(false);
  };

  return (
    <div style={{ color: '#ccc', fontFamily: "'Inter', sans-serif" }}>
      {/* Toolbar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '16px', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '6px' }}>
          {(['graph', 'matrix'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              style={tabStyle(viewMode === mode)}
            >
              {mode === 'graph' ? 'Flow Graph' : 'Heatmap Matrix'}
            </button>
          ))}
        </div>

        <button
          onClick={() => setIsPlaying((p) => !p)}
          disabled={tokens.length === 0}
          style={{
            ...tabStyle(isPlaying),
            opacity: tokens.length === 0 ? 0.4 : 1,
          }}
        >
          {isPlaying ? '⏸ Pause' : '▶ Auto-play'}
        </button>

        <div style={{ flex: 1, minWidth: '200px' }}>
          <input
            type="text"
            value={inputText}
            onChange={(e) => { setInputText(e.target.value); setIsPlaying(false); }}
            placeholder="Enter a sentence to tokenize..."
            maxLength={120}
            style={{
              width: '100%',
              background: 'rgba(10, 12, 18, 0.8)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '4px',
              color: '#e0e0e0',
              padding: '7px 12px',
              fontSize: '12px',
              fontFamily: "'JetBrains Mono', monospace",
              outline: 'none',
            }}
          />
        </div>
      </div>

      {/* Presets */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '18px' }}>
        {PRESETS.map((preset) => (
          <button
            key={preset}
            onClick={() => { setInputText(preset); setIsPlaying(false); }}
            style={{
              background: inputText === preset ? 'rgba(78,154,241,0.12)' : 'rgba(255,255,255,0.02)',
              border: `1px solid ${inputText === preset ? 'rgba(78,154,241,0.4)' : 'rgba(255,255,255,0.06)'}`,
              color: inputText === preset ? '#4e9af1' : '#666',
              padding: '4px 10px',
              borderRadius: '4px',
              fontSize: '10px',
              fontFamily: "'JetBrains Mono', monospace",
              cursor: 'pointer',
            }}
          >
            {preset.length > 36 ? preset.slice(0, 36) + '…' : preset}
          </button>
        ))}
      </div>

      {/* Head selector */}
      <div style={{ marginBottom: '16px' }}>
        <div style={sectionLabel}>Attention Heads</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {HEAD_THEMES.map((h, i) => (
            <button
              key={i}
              onClick={() => setSelectedHead(i)}
              style={{
                background: selectedHead === i ? `${h.color}18` : 'rgba(255,255,255,0.02)',
                border: `1px solid ${selectedHead === i ? h.color : 'rgba(255,255,255,0.06)'}`,
                color: selectedHead === i ? h.color : '#777',
                padding: '5px 10px',
                borderRadius: '4px',
                fontSize: '11px',
                fontFamily: "'JetBrains Mono', monospace",
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: selectedHead === i ? `0 0 12px ${h.glow}` : 'none',
              }}
            >
              {h.name} · {h.label}
            </button>
          ))}
        </div>
        <p style={{ margin: '8px 0 0', fontSize: '11px', color: '#666', lineHeight: 1.5 }}>
          {theme.desc}
        </p>
      </div>

      {/* Main viz */}
      <div
        style={{
          background: 'rgba(14,16,24,0.5)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '8px',
          padding: '20px',
          minHeight: '320px',
        }}
      >
        {tokens.length === 0 ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '200px', color: '#555', fontSize: '12px', fontFamily: "'JetBrains Mono', monospace" }}>
            Type a sentence above to visualize attention
          </div>
        ) : viewMode === 'graph' ? (
          <div>
            {/* Column headers */}
            <div style={{ display: 'grid', gridTemplateColumns: '110px 1fr 130px', gap: '0 12px', marginBottom: '10px' }}>
              <span style={colHeader}>Query (source)</span>
              <span style={{ ...colHeader, textAlign: 'center' }}>Attention weights</span>
              <span style={{ ...colHeader, textAlign: 'right' }}>Key (target)</span>
            </div>

            <div ref={graphRef} style={{ position: 'relative' }}>
              {/* SVG connection layer */}
              <svg
                width={graphWidth}
                height={graphHeight}
                style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none', overflow: 'visible' }}
              >
                {tokens.map((_, j) => {
                  const weight = activeRow[j] ?? 0;
                  if (weight < 0.02) return null;
                  const x1 = 110;
                  const y1 = rowY(activeToken);
                  const x2 = graphWidth - 130;
                  const y2 = rowY(j);
                  const cx = (x1 + x2) / 2;
                  return (
                    <path
                      key={j}
                      d={`M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`}
                      fill="none"
                      stroke={theme.color}
                      strokeWidth={Math.max(1, weight * 14)}
                      opacity={Math.max(0.12, weight * 0.85)}
                      style={{ transition: 'all 0.35s ease' }}
                    />
                  );
                })}
              </svg>

              {/* Token rows */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: `${ROW_GAP}px`, position: 'relative', zIndex: 1 }}>
                {tokens.map((token, i) => {
                  const weight = activeRow[i] ?? 0;
                  const isQuery = i === activeToken;
                  const isStrong = weight > 0.15;

                  return (
                    <div
                      key={i}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '110px 1fr 130px',
                        gap: '0 12px',
                        height: `${ROW_HEIGHT}px`,
                        alignItems: 'center',
                      }}
                    >
                      {/* Source token */}
                      <button
                        onClick={() => handleTokenClick(i)}
                        onMouseEnter={() => setHoveredToken(i)}
                        onMouseLeave={() => setHoveredToken(null)}
                        style={{
                          background: isQuery ? `${theme.color}20` : 'rgba(255,255,255,0.02)',
                          border: `1px solid ${isQuery ? theme.color : 'rgba(255,255,255,0.08)'}`,
                          borderRadius: '4px',
                          padding: '6px 10px',
                          fontSize: '12px',
                          fontFamily: "'JetBrains Mono', monospace",
                          color: isQuery ? theme.color : '#aaa',
                          cursor: 'pointer',
                          textAlign: 'center',
                          transition: 'all 0.2s ease',
                          boxShadow: isQuery ? `0 0 10px ${theme.glow}` : 'none',
                          fontWeight: isQuery ? 600 : 400,
                        }}
                      >
                        {token}
                      </button>

                      {/* Weight bar */}
                      <div style={{ position: 'relative', height: '8px', background: 'rgba(255,255,255,0.04)', borderRadius: '4px', overflow: 'hidden' }}>
                        <div
                          style={{
                            position: 'absolute',
                            left: 0,
                            top: 0,
                            bottom: 0,
                            width: `${weight * 100}%`,
                            background: `linear-gradient(90deg, ${theme.color}88, ${theme.color})`,
                            borderRadius: '4px',
                            transition: 'width 0.35s ease',
                            boxShadow: isStrong ? `0 0 8px ${theme.glow}` : 'none',
                          }}
                        />
                        {weight > 0.08 && (
                          <span
                            style={{
                              position: 'absolute',
                              right: '6px',
                              top: '50%',
                              transform: 'translateY(-50%)',
                              fontSize: '9px',
                              fontFamily: "'JetBrains Mono', monospace",
                              color: isStrong ? '#fff' : '#666',
                              mixBlendMode: isStrong ? 'normal' : 'normal',
                            }}
                          >
                            {(weight * 100).toFixed(1)}%
                          </span>
                        )}
                      </div>

                      {/* Target token */}
                      <div
                        style={{
                          padding: '6px 10px',
                          background: isStrong ? `${theme.color}12` : 'rgba(255,255,255,0.01)',
                          border: `1px solid ${isStrong ? `${theme.color}55` : 'rgba(255,255,255,0.05)'}`,
                          borderRadius: '4px',
                          fontSize: '12px',
                          fontFamily: "'JetBrains Mono', monospace",
                          color: isStrong ? '#ddd' : '#555',
                          textAlign: 'center',
                          transition: 'all 0.25s ease',
                        }}
                      >
                        {token}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Selected token summary */}
            <div
              style={{
                marginTop: '16px',
                padding: '10px 14px',
                background: 'rgba(255,255,255,0.02)',
                borderRadius: '6px',
                border: `1px solid ${theme.color}33`,
                fontSize: '11px',
                fontFamily: "'JetBrains Mono', monospace",
                color: '#888',
              }}
            >
              <span style={{ color: theme.color, fontWeight: 600 }}>
                &quot;{tokens[activeToken]}&quot;
              </span>
              {' → '}
              top attention:{' '}
              {[...activeRow]
                .map((w, i) => ({ w, token: tokens[i] }))
                .sort((a, b) => b.w - a.w)
                .slice(0, 3)
                .map(({ w, token }, idx) => (
                  <span key={token}>
                    {idx > 0 && ', '}
                    <span style={{ color: '#ccc' }}>{token}</span>
                    <span style={{ color: theme.color }}> ({(w * 100).toFixed(0)}%)</span>
                  </span>
                ))}
            </div>
          </div>
        ) : (
          /* Heatmap matrix */
          <div style={{ overflowX: 'auto' }}>
            <div style={{ display: 'inline-block', minWidth: '100%' }}>
              {/* Column labels */}
              <div style={{ display: 'flex', gap: '3px', marginBottom: '6px', paddingLeft: '72px' }}>
                {tokens.map((token, j) => (
                  <div
                    key={j}
                    style={{
                      width: '40px',
                      fontSize: '9px',
                      fontFamily: "'JetBrains Mono', monospace",
                      color: matrixHover?.j === j ? theme.color : '#555',
                      textAlign: 'center',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      transition: 'color 0.15s',
                    }}
                    title={token}
                  >
                    {token}
                  </div>
                ))}
              </div>

              {tokens.map((rowToken, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '3px', marginBottom: '3px' }}>
                  <div
                    style={{
                      width: '68px',
                      fontSize: '10px',
                      fontFamily: "'JetBrains Mono', monospace",
                      color: matrixHover?.i === i ? theme.color : '#555',
                      textAlign: 'right',
                      paddingRight: '4px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      transition: 'color 0.15s',
                    }}
                    title={rowToken}
                  >
                    {rowToken}
                  </div>
                  {tokens.map((_, j) => {
                    const weight = activeMatrix[i]?.[j] ?? 0;
                    const isHovered = matrixHover?.i === i && matrixHover?.j === j;
                    const isSelected = i === activeToken;
                    return (
                      <div
                        key={j}
                        onMouseEnter={() => setMatrixHover({ i, j })}
                        onMouseLeave={() => setMatrixHover(null)}
                        onClick={() => handleTokenClick(i)}
                        style={{
                          width: '40px',
                          height: '36px',
                          background: theme.color,
                          opacity: Math.max(0.06, weight * 0.95),
                          borderRadius: '3px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                          outline: isHovered ? `2px solid ${theme.color}` : isSelected && j === 0 ? `1px solid ${theme.color}66` : 'none',
                          outlineOffset: '1px',
                        }}
                        title={`"${tokens[i]}" → "${tokens[j]}": ${(weight * 100).toFixed(1)}%`}
                      >
                        {weight > 0.12 && (
                          <span style={{ fontSize: '8px', fontFamily: "'JetBrains Mono', monospace", color: weight > 0.4 ? '#000' : '#fff', fontWeight: 600 }}>
                            {(weight * 100).toFixed(0)}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}

              {/* Matrix hover tooltip */}
              {matrixHover && (
                <div
                  style={{
                    marginTop: '12px',
                    padding: '8px 12px',
                    background: 'rgba(255,255,255,0.03)',
                    borderRadius: '4px',
                    fontSize: '11px',
                    fontFamily: "'JetBrains Mono', monospace",
                    color: '#888',
                    border: `1px solid ${theme.color}33`,
                  }}
                >
                  <span style={{ color: theme.color }}>&quot;{tokens[matrixHover.i]}&quot;</span>
                  {' → '}
                  <span style={{ color: '#ccc' }}>&quot;{tokens[matrixHover.j]}&quot;</span>
                  {' = '}
                  <span style={{ color: theme.color, fontWeight: 600 }}>
                    {((activeMatrix[matrixHover.i]?.[matrixHover.j] ?? 0) * 100).toFixed(1)}%
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Formula footer */}
      <div
        style={{
          marginTop: '14px',
          fontSize: '11px',
          color: '#555',
          fontFamily: "'JetBrains Mono', monospace",
          lineHeight: 1.6,
          background: 'rgba(255,255,255,0.015)',
          padding: '12px 14px',
          borderRadius: '6px',
          border: '1px solid rgba(255,255,255,0.04)',
        }}
      >
        <span style={{ color: '#888', fontWeight: 600 }}>Self-Attention: </span>
        <span style={{ color: theme.color }}>A</span>
        {' = softmax('}
        <span style={{ color: theme.color }}>QK</span>
        <sup>T</sup>
        {' / '}
        <span style={{ color: '#aaa' }}>√d<sub>k</sub></span>
        {') — '}
        {tokens.length} tokens · {HEAD_THEMES.length} heads · click a query token or use auto-play
      </div>
    </div>
  );
}

function tabStyle(active: boolean): React.CSSProperties {
  return {
    background: active ? 'rgba(78, 154, 241, 0.15)' : 'rgba(255,255,255,0.02)',
    border: active ? '1px solid #4e9af1' : '1px solid rgba(255,255,255,0.06)',
    color: active ? '#4e9af1' : '#888',
    padding: '6px 12px',
    borderRadius: '4px',
    fontSize: '11px',
    fontFamily: "'JetBrains Mono', monospace",
    cursor: 'pointer',
    fontWeight: 600,
    whiteSpace: 'nowrap',
  };
}

const sectionLabel: React.CSSProperties = {
  fontSize: '10px',
  color: '#555',
  fontFamily: "'JetBrains Mono', monospace",
  letterSpacing: '1px',
  textTransform: 'uppercase',
  marginBottom: '8px',
};

const colHeader: React.CSSProperties = {
  fontSize: '9px',
  color: '#555',
  fontFamily: "'JetBrains Mono', monospace",
  letterSpacing: '0.8px',
  textTransform: 'uppercase',
};
