'use client';

import { useState, useCallback, useRef, useEffect } from 'react';

type CellState = 'empty' | 'wall' | 'start' | 'end' | 'visited' | 'path';
type PFAlgorithm = 'BFS' | 'DFS' | 'Dijkstra' | 'A*';

const ROWS = 20;
const COLS = 30;
const ALGORITHMS: PFAlgorithm[] = ['BFS', 'DFS', 'Dijkstra', 'A*'];

type Grid = CellState[][];

function createGrid(): Grid {
  return Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => 'empty' as CellState)
  );
}

interface Step {
  grid: Grid;
}

function getNeighbors(r: number, c: number): [number, number][] {
  const dirs: [number, number][] = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  return dirs
    .map(([dr, dc]) => [r + dr, c + dc] as [number, number])
    .filter(([nr, nc]) => nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS);
}

function heuristic(r1: number, c1: number, r2: number, c2: number): number {
  return Math.abs(r1 - r2) + Math.abs(c1 - c2);
}

function* bfs(grid: Grid, start: [number, number], end: [number, number]): Generator<Step> {
  const visited = new Set<string>();
  const queue: [number, number][] = [start];
  const parent = new Map<string, string>();
  visited.add(`${start[0]},${start[1]}`);

  while (queue.length > 0) {
    const [r, c] = queue.shift()!;
    if (r === end[0] && c === end[1]) break;

    for (const [nr, nc] of getNeighbors(r, c)) {
      const key = `${nr},${nc}`;
      if (visited.has(key) || grid[nr][nc] === 'wall') continue;
      visited.add(key);
      parent.set(key, `${r},${c}`);
      queue.push([nr, nc]);
      if (nr !== end[0] || nc !== end[1]) {
        const newGrid = grid.map((row) => [...row]);
        newGrid[nr][nc] = 'visited';
        grid[nr][nc] = 'visited';
        yield { grid: newGrid };
      }
    }
  }

  // Trace path
  let cur = `${end[0]},${end[1]}`;
  const path: string[] = [];
  while (parent.has(cur)) {
    path.push(cur);
    cur = parent.get(cur)!;
  }
  path.push(cur);
  path.reverse();

  for (const p of path) {
    const [pr, pc] = p.split(',').map(Number);
    if ((pr !== start[0] || pc !== start[1]) && (pr !== end[0] || pc !== end[1])) {
      const newGrid = grid.map((row) => [...row]);
      newGrid[pr][pc] = 'path';
      grid[pr][pc] = 'path';
      yield { grid: newGrid };
    }
  }
}

function* dfs(grid: Grid, start: [number, number], end: [number, number]): Generator<Step> {
  const visited = new Set<string>();
  const stack: [number, number][] = [start];
  const parent = new Map<string, string>();

  while (stack.length > 0) {
    const [r, c] = stack.pop()!;
    const key = `${r},${c}`;
    if (visited.has(key)) continue;
    visited.add(key);

    if (r === end[0] && c === end[1]) break;

    if ((r !== start[0] || c !== start[1]) && (r !== end[0] || c !== end[1])) {
      const newGrid = grid.map((row) => [...row]);
      newGrid[r][c] = 'visited';
      grid[r][c] = 'visited';
      yield { grid: newGrid };
    }

    for (const [nr, nc] of getNeighbors(r, c)) {
      const nk = `${nr},${nc}`;
      if (!visited.has(nk) && grid[nr][nc] !== 'wall') {
        parent.set(nk, key);
        stack.push([nr, nc]);
      }
    }
  }

  let cur = `${end[0]},${end[1]}`;
  const path: string[] = [];
  while (parent.has(cur)) {
    path.push(cur);
    cur = parent.get(cur)!;
  }
  path.push(cur);
  path.reverse();
  for (const p of path) {
    const [pr, pc] = p.split(',').map(Number);
    if ((pr !== start[0] || pc !== start[1]) && (pr !== end[0] || pc !== end[1])) {
      const newGrid = grid.map((row) => [...row]);
      newGrid[pr][pc] = 'path';
      grid[pr][pc] = 'path';
      yield { grid: newGrid };
    }
  }
}

function* dijkstra(grid: Grid, start: [number, number], end: [number, number]): Generator<Step> {
  const dist = new Map<string, number>();
  const parent = new Map<string, string>();
  const visited = new Set<string>();
  const key = (r: number, c: number) => `${r},${c}`;

  dist.set(key(...start), 0);
  const pq: { r: number; c: number; d: number }[] = [{ r: start[0], c: start[1], d: 0 }];

  while (pq.length > 0) {
    pq.sort((a, b) => a.d - b.d);
    const { r, c, d } = pq.shift()!;
    const k = key(r, c);
    if (visited.has(k)) continue;
    visited.add(k);

    if (r === end[0] && c === end[1]) break;

    if ((r !== start[0] || c !== start[1]) && (r !== end[0] || c !== end[1])) {
      const newGrid = grid.map((row) => [...row]);
      newGrid[r][c] = 'visited';
      grid[r][c] = 'visited';
      yield { grid: newGrid };
    }

    for (const [nr, nc] of getNeighbors(r, c)) {
      const nk = key(nr, nc);
      if (visited.has(nk) || grid[nr][nc] === 'wall') continue;
      const nd = d + 1;
      if (!dist.has(nk) || nd < dist.get(nk)!) {
        dist.set(nk, nd);
        parent.set(nk, k);
        pq.push({ r: nr, c: nc, d: nd });
      }
    }
  }

  let cur = key(...end);
  const path: string[] = [];
  while (parent.has(cur)) {
    path.push(cur);
    cur = parent.get(cur)!;
  }
  path.push(cur);
  path.reverse();
  for (const p of path) {
    const [pr, pc] = p.split(',').map(Number);
    if ((pr !== start[0] || pc !== start[1]) && (pr !== end[0] || pc !== end[1])) {
      const newGrid = grid.map((row) => [...row]);
      newGrid[pr][pc] = 'path';
      grid[pr][pc] = 'path';
      yield { grid: newGrid };
    }
  }
}

function* astar(grid: Grid, start: [number, number], end: [number, number]): Generator<Step> {
  const gScore = new Map<string, number>();
  const fScore = new Map<string, number>();
  const parent = new Map<string, string>();
  const visited = new Set<string>();
  const key = (r: number, c: number) => `${r},${c}`;

  gScore.set(key(...start), 0);
  fScore.set(key(...start), heuristic(start[0], start[1], end[0], end[1]));
  const pq: { r: number; c: number; f: number }[] = [{ r: start[0], c: start[1], f: fScore.get(key(...start))! }];

  while (pq.length > 0) {
    pq.sort((a, b) => a.f - b.f);
    const { r, c } = pq.shift()!;
    const k = key(r, c);
    if (visited.has(k)) continue;
    visited.add(k);

    if (r === end[0] && c === end[1]) break;

    if ((r !== start[0] || c !== start[1]) && (r !== end[0] || c !== end[1])) {
      const newGrid = grid.map((row) => [...row]);
      newGrid[r][c] = 'visited';
      grid[r][c] = 'visited';
      yield { grid: newGrid };
    }

    for (const [nr, nc] of getNeighbors(r, c)) {
      const nk = key(nr, nc);
      if (visited.has(nk) || grid[nr][nc] === 'wall') continue;
      const tentG = (gScore.get(k) ?? Infinity) + 1;
      if (tentG < (gScore.get(nk) ?? Infinity)) {
        gScore.set(nk, tentG);
        fScore.set(nk, tentG + heuristic(nr, nc, end[0], end[1]));
        parent.set(nk, k);
        pq.push({ r: nr, c: nc, f: fScore.get(nk)! });
      }
    }
  }

  let cur = key(...end);
  const path: string[] = [];
  while (parent.has(cur)) {
    path.push(cur);
    cur = parent.get(cur)!;
  }
  path.push(cur);
  path.reverse();
  for (const p of path) {
    const [pr, pc] = p.split(',').map(Number);
    if ((pr !== start[0] || pc !== start[1]) && (pr !== end[0] || pc !== end[1])) {
      const newGrid = grid.map((row) => [...row]);
      newGrid[pr][pc] = 'path';
      grid[pr][pc] = 'path';
      yield { grid: newGrid };
    }
  }
}

function getPFGenerator(algo: PFAlgorithm, grid: Grid, start: [number, number], end: [number, number]) {
  switch (algo) {
    case 'BFS': return bfs(grid, start, end);
    case 'DFS': return dfs(grid, start, end);
    case 'Dijkstra': return dijkstra(grid, start, end);
    case 'A*': return astar(grid, start, end);
  }
}

export default function PathfindingVisualizer() {
  const [grid, setGrid] = useState<Grid>(() => {
    const g = createGrid();
    g[10][4] = 'start';
    g[10][25] = 'end';
    return g;
  });
  const [algorithm, setAlgorithm] = useState<PFAlgorithm>('BFS');
  const [running, setRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState(60);

  const generatorRef = useRef<Generator<Step> | null>(null);
  const startRef = useRef<[number, number]>([10, 4]);
  const endRef = useRef<[number, number]>([10, 25]);
  const isMouseDownRef = useRef(false);
  const drawActionRef = useRef<'paint' | 'erase' | 'move-start' | 'move-end' | null>(null);

  // Global mouseup listener to terminate drag operations
  useEffect(() => {
    const handleGlobalMouseUp = () => {
      isMouseDownRef.current = false;
      drawActionRef.current = null;
    };
    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, []);

  // Simulation execution loop
  useEffect(() => {
    if (!running || isPaused) return;

    const runStep = () => {
      if (!generatorRef.current) return;
      const result = generatorRef.current.next();
      if (result.done) {
        setRunning(false);
        generatorRef.current = null;
        return;
      }
      setGrid(result.value.grid);
    };

    // Calculate speed timer delay
    const intervalTime = Math.max(5, 120 - speed * 1.1);
    const timer = setInterval(runStep, intervalTime);

    return () => clearInterval(timer);
  }, [running, isPaused, speed]);

  const findCell = useCallback((state: CellState): [number, number] | null => {
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (grid[r][c] === state) return [r, c];
      }
    }
    return null;
  }, [grid]);

  // Execute solver
  const handleRun = useCallback(() => {
    if (running) {
      setIsPaused((p) => !p);
      return;
    }

    // Clear previous visited/path markers
    const cleanedGrid = grid.map((row) =>
      row.map((cell) => (cell === 'visited' || cell === 'path' ? 'empty' : cell))
    );
    setGrid(cleanedGrid);
    setRunning(true);
    setIsPaused(false);

    const start = findCell('start') || startRef.current;
    const end = findCell('end') || endRef.current;
    const searchGrid = cleanedGrid.map((row) => [...row]);

    const gen = getPFGenerator(algorithm, searchGrid, start, end);
    generatorRef.current = gen;
  }, [running, grid, algorithm, findCell]);

  // Clear path/visited nodes only, preserving walls and anchors
  const handleClearPath = useCallback(() => {
    setRunning(false);
    setIsPaused(false);
    generatorRef.current = null;
    setGrid((prev) =>
      prev.map((row) =>
        row.map((cell) => (cell === 'visited' || cell === 'path' ? 'empty' : cell))
      )
    );
  }, []);

  // Clear walls only
  const handleClearWalls = useCallback(() => {
    setGrid((prev) =>
      prev.map((row) =>
        row.map((cell) => (cell === 'wall' ? 'empty' : cell))
      )
    );
  }, []);

  // Full reset to default layout
  const handleReset = useCallback(() => {
    setRunning(false);
    setIsPaused(false);
    generatorRef.current = null;
    const g = createGrid();
    g[10][4] = 'start';
    g[10][25] = 'end';
    setGrid(g);
    startRef.current = [10, 4];
    endRef.current = [10, 25];
  }, []);

  // Mouse drag action handlers
  const handleMouseDown = (r: number, c: number, e: React.MouseEvent) => {
    if (running) return;
    e.preventDefault();
    isMouseDownRef.current = true;

    const cell = grid[r][c];
    if (cell === 'start') {
      drawActionRef.current = 'move-start';
    } else if (cell === 'end') {
      drawActionRef.current = 'move-end';
    } else if (cell === 'wall') {
      drawActionRef.current = 'erase';
      updateCellState(r, c, 'empty');
    } else {
      drawActionRef.current = 'paint';
      updateCellState(r, c, 'wall');
    }
  };

  const handleMouseEnter = (r: number, c: number) => {
    if (running || !isMouseDownRef.current || !drawActionRef.current) return;

    const cell = grid[r][c];
    const action = drawActionRef.current;

    if (action === 'paint' && cell !== 'start' && cell !== 'end' && cell !== 'wall') {
      updateCellState(r, c, 'wall');
    } else if (action === 'erase' && cell === 'wall') {
      updateCellState(r, c, 'empty');
    } else if (action === 'move-start' && cell !== 'end' && cell !== 'wall') {
      moveStartOrEnd('start', r, c);
    } else if (action === 'move-end' && cell !== 'start' && cell !== 'wall') {
      moveStartOrEnd('end', r, c);
    }
  };

  const updateCellState = (r: number, c: number, state: CellState) => {
    setGrid((prev) => {
      const newGrid = prev.map((row) => [...row]);
      newGrid[r][c] = state;
      return newGrid;
    });
  };

  const moveStartOrEnd = (type: 'start' | 'end', targetR: number, targetC: number) => {
    setGrid((prev) => {
      const newGrid = prev.map((row, r) =>
        row.map((cell, c) => {
          if (cell === type) return 'empty';
          if (r === targetR && c === targetC) return type;
          return cell;
        })
      );
      return newGrid;
    });
    if (type === 'start') startRef.current = [targetR, targetC];
    else endRef.current = [targetR, targetC];
  };

  return (
    <div>
      {/* Scope Keyframe Animations Block */}
      <style>{`
        .cell-empty {
          background-color: #060814;
          border: 1px solid rgba(255, 255, 255, 0.04);
          transition: background-color 0.2s ease;
        }
        .cell-empty:hover {
          background-color: rgba(78, 154, 241, 0.15);
          border-color: rgba(78, 154, 241, 0.3);
        }
        .cell-wall {
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: inset 0 0 6px rgba(0,0,0,0.5);
          animation: wallAnimation 0.2s ease-out forwards;
        }
        .cell-start {
          background: radial-gradient(circle, #00ffc4 0%, #00d4aa 100%);
          border: 1px solid #00ffc4;
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(0, 255, 196, 0.6);
        }
        .cell-end {
          background: radial-gradient(circle, #ff6b6b 0%, #ef4444 100%);
          border: 1px solid #ff6b6b;
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(239, 68, 68, 0.6);
        }
        .cell-visited {
          animation: visitedAnimation 1.0s cubic-bezier(0.175, 0.885, 0.32, 1.2) forwards;
        }
        .cell-path {
          animation: pathAnimation 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.2) forwards;
        }

        @keyframes wallAnimation {
          0% { transform: scale(0.6); }
          100% { transform: scale(1.0); }
        }

        @keyframes visitedAnimation {
          0% {
            transform: scale(0.3);
            background-color: rgba(0, 0, 66, 0.8);
            border-radius: 100%;
          }
          50% {
            background-color: rgba(17, 104, 217, 0.75);
          }
          75% {
            transform: scale(1.15);
            background-color: rgba(0, 217, 159, 0.6);
          }
          100% {
            transform: scale(1.0);
            background-color: rgba(0, 212, 170, 0.25);
            border: 1px solid rgba(0, 212, 170, 0.15);
          }
        }

        @keyframes pathAnimation {
          0% {
            transform: scale(0.5);
            background-color: #ff6b6b;
          }
          50% {
            background-color: #4e9af1;
            box-shadow: 0 0 12px #4e9af1;
          }
          100% {
            transform: scale(1.0);
            background-color: #4e9af1;
            border: 1px solid #82baff;
            box-shadow: 0 0 8px rgba(78, 154, 241, 0.6);
          }
        }
      `}</style>

      {/* Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          alignItems: 'center',
          marginBottom: '20px',
        }}
      >
        {/* Algorithm Selection */}
        <select
          value={algorithm}
          onChange={(e) => setAlgorithm(e.target.value as PFAlgorithm)}
          disabled={running}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
            padding: '6px 12px',
            background: 'rgba(14, 16, 24, 0.8)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: running ? '#555' : '#e4e4e7',
            cursor: running ? 'not-allowed' : 'pointer',
            outline: 'none',
            borderRadius: '4px',
            height: '32px',
          }}
        >
          {ALGORITHMS.map((a) => (
            <option key={a} value={a}>{a} Algorithm</option>
          ))}
        </select>

        {/* Speed slider */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(255,255,255,0.01)',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '4px',
            padding: '0 10px',
            height: '32px',
          }}
        >
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '10px',
              color: '#555',
            }}
          >
            SPEED:
          </span>
          <input
            type="range"
            min="10"
            max="100"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            style={{ width: '80px', accentColor: '#4e9af1', cursor: 'pointer' }}
          />
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '9px',
              color: '#888',
              width: '28px',
              textAlign: 'right',
            }}
          >
            {speed}%
          </span>
        </div>

        {/* Control Buttons */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            onClick={handleClearPath}
            className="box-corner-sm"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
              height: '32px',
              padding: '0 14px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: '#e4e4e7',
              cursor: 'pointer',
              borderRadius: '4px',
              transition: 'all 0.2s',
            }}
          >
            Clear Path
          </button>
          <button
            onClick={handleClearWalls}
            disabled={running}
            className="box-corner-sm"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
              height: '32px',
              padding: '0 14px',
              background: running ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: running ? '#444' : '#e4e4e7',
              cursor: running ? 'not-allowed' : 'pointer',
              borderRadius: '4px',
              transition: 'all 0.2s',
            }}
          >
            Clear Walls
          </button>
          <button
            onClick={handleReset}
            className="box-corner-sm"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
              height: '32px',
              padding: '0 14px',
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              color: '#ef4444',
              cursor: 'pointer',
              borderRadius: '4px',
              transition: 'all 0.2s',
            }}
          >
            Reset Grid
          </button>

          <button
            onClick={handleRun}
            className="btn-glow box-corner-sm"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
              height: '32px',
              padding: '0 18px',
              background: running
                ? isPaused
                  ? 'linear-gradient(135deg, #4e9af1, #3b7dd8)'
                  : 'rgba(234, 179, 8, 0.15)'
                : 'linear-gradient(135deg, #4e9af1, #3b7dd8)',
              border: running && !isPaused ? '1px solid #eab308' : 'none',
              color: running && !isPaused ? '#eab308' : '#fff',
              cursor: 'pointer',
              fontWeight: 600,
              borderRadius: '4px',
              transition: 'all 0.2s',
            }}
          >
            {running ? (isPaused ? '▶ Resume' : '⏸ Pause') : '▶ Run Path'}
          </button>
        </div>
      </div>

      {/* Grid Container */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${COLS}, 16px)`,
          gridTemplateRows: `repeat(${ROWS}, 16px)`,
          gap: '0px',
          background: '#04060e',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '4px',
          width: 'fit-content',
          margin: '0 auto',
          padding: '1px',
          boxShadow: 'inset 0 0 15px rgba(0,0,0,0.9)',
        }}
      >
        {grid.map((row, r) =>
          row.map((cell, c) => {
            let className = 'cell-empty';
            if (cell === 'wall') className = 'cell-wall';
            else if (cell === 'start') className = 'cell-start';
            else if (cell === 'end') className = 'cell-end';
            else if (cell === 'visited') className = 'cell-visited';
            else if (cell === 'path') className = 'cell-path';

            return (
              <div
                key={`${r}-${c}`}
                className={className}
                onMouseDown={(e) => handleMouseDown(r, c, e)}
                onMouseEnter={() => handleMouseEnter(r, c)}
                style={{
                  width: '16px',
                  height: '16px',
                  cursor: running ? 'default' : 'pointer',
                }}
              />
            );
          })
        )}
      </div>

      {/* Instructions */}
      <div
        style={{
          marginTop: '12px',
          fontSize: '10px',
          color: '#555',
          fontFamily: "'JetBrains Mono', monospace",
          lineHeight: 1.5,
          textAlign: 'center',
        }}
      >
        <span style={{ color: '#888', fontWeight: 600 }}>Interactive Guide:</span> Click and drag on empty spaces to paint walls. Click and drag on existing walls to erase them. Drag and drop the <span style={{ color: '#00d4aa' }}>Start</span> and <span style={{ color: '#ef4444' }}>End</span> nodes directly to position them.
      </div>

      {/* Legend */}
      <div
        style={{
          display: 'flex',
          gap: '16px',
          marginTop: '12px',
          justifyContent: 'center',
          flexWrap: 'wrap',
        }}
      >
        {[
          { color: '#1e293b', label: 'Wall', shape: 'square' },
          { color: '#00d4aa', label: 'Start', shape: 'circle' },
          { color: '#ef4444', label: 'End', shape: 'circle' },
          { color: 'rgba(0, 212, 170, 0.28)', label: 'Visited', shape: 'square' },
          { color: '#4e9af1', label: 'Path', shape: 'square' },
        ].map((item) => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <div
              style={{
                width: '10px',
                height: '10px',
                background: item.color,
                borderRadius: item.shape === 'circle' ? '50%' : '2px',
                border: item.label === 'Wall' ? '1px solid rgba(255,255,255,0.08)' : 'none',
                boxShadow: item.label === 'Start'
                  ? '0 0 6px #00ffc4'
                  : item.label === 'End'
                    ? '0 0 6px #ff6b6b'
                    : item.label === 'Path'
                      ? '0 0 6px #4e9af1'
                      : 'none',
              }}
            />
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '9px',
                color: '#666',
              }}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
