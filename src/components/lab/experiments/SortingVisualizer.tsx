'use client';

import { useState, useCallback, useRef, useEffect } from 'react';

type SortAlgorithm = 'Bubble' | 'Selection' | 'Insertion' | 'Merge' | 'Quick';

const ALGORITHMS: SortAlgorithm[] = ['Bubble', 'Selection', 'Insertion', 'Merge', 'Quick'];

interface SortStep {
  array: number[];
  comparing: number[];
  sorted: number[];
}

function generateArray(size: number): number[] {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 280) + 20);
}

function* bubbleSort(arr: number[]): Generator<SortStep> {
  const a = [...arr];
  const sorted: number[] = [];
  for (let i = a.length - 1; i > 0; i--) {
    for (let j = 0; j < i; j++) {
      yield { array: [...a], comparing: [j, j + 1], sorted: [...sorted] };
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
      }
    }
    sorted.push(i);
  }
  sorted.push(0);
  yield { array: [...a], comparing: [], sorted: [...sorted] };
}

function* selectionSort(arr: number[]): Generator<SortStep> {
  const a = [...arr];
  const sorted: number[] = [];
  for (let i = 0; i < a.length - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < a.length; j++) {
      yield { array: [...a], comparing: [minIdx, j], sorted: [...sorted] };
      if (a[j] < a[minIdx]) minIdx = j;
    }
    [a[i], a[minIdx]] = [a[minIdx], a[i]];
    sorted.push(i);
  }
  sorted.push(a.length - 1);
  yield { array: [...a], comparing: [], sorted: [...sorted] };
}

function* insertionSort(arr: number[]): Generator<SortStep> {
  const a = [...arr];
  const sorted: number[] = [0];
  for (let i = 1; i < a.length; i++) {
    let j = i;
    while (j > 0) {
      yield { array: [...a], comparing: [j - 1, j], sorted: [...sorted] };
      if (a[j - 1] > a[j]) {
        [a[j - 1], a[j]] = [a[j], a[j - 1]];
        j--;
      } else {
        break;
      }
    }
    sorted.push(i);
  }
  yield { array: [...a], comparing: [], sorted: Array.from({ length: a.length }, (_, i) => i) };
}

function* merge(arr: number[], lo: number, mid: number, hi: number): Generator<SortStep> {
  const temp = [];
  let i = lo;
  let j = mid + 1;

  while (i <= mid && j <= hi) {
    yield { array: [...arr], comparing: [i, j], sorted: [] };
    if (arr[i] <= arr[j]) {
      temp.push(arr[i++]);
    } else {
      temp.push(arr[j++]);
    }
  }

  while (i <= mid) {
    yield { array: [...arr], comparing: [i], sorted: [] };
    temp.push(arr[i++]);
  }
  while (j <= hi) {
    yield { array: [...arr], comparing: [j], sorted: [] };
    temp.push(arr[j++]);
  }

  for (let k = 0; k < temp.length; k++) {
    arr[lo + k] = temp[k];
    yield { array: [...arr], comparing: [lo + k], sorted: [] };
  }
}

function* mergeSortGen(arr: number[], lo = 0, hi = arr.length - 1): Generator<SortStep> {
  if (lo >= hi) return;
  const mid = Math.floor((lo + hi) / 2);
  yield* mergeSortGen(arr, lo, mid);
  yield* mergeSortGen(arr, mid + 1, hi);
  yield* merge(arr, lo, mid, hi);
}

function* quickSortGen(arr: number[], lo = 0, hi = arr.length - 1): Generator<SortStep> {
  if (lo >= hi) return;
  const pivot = arr[hi];
  let i = lo;
  for (let j = lo; j < hi; j++) {
    yield { array: [...arr], comparing: [j, hi], sorted: [] };
    if (arr[j] < pivot) {
      [arr[i], arr[j]] = [arr[j], arr[i]];
      i++;
    }
  }
  [arr[i], arr[hi]] = [arr[hi], arr[i]];
  yield { array: [...arr], comparing: [], sorted: [i] };
  yield* quickSortGen(arr, lo, i - 1);
  yield* quickSortGen(arr, i + 1, hi);
}

function getGenerator(algo: SortAlgorithm, arr: number[]) {
  const a = [...arr];
  switch (algo) {
    case 'Bubble': return bubbleSort(a);
    case 'Selection': return selectionSort(a);
    case 'Insertion': return insertionSort(a);
    case 'Merge': return mergeSortGen(a);
    case 'Quick': return quickSortGen(a);
  }
}

export default function SortingVisualizer() {
  const [array, setArray] = useState<number[]>(() => generateArray(30));
  const [algorithm, setAlgorithm] = useState<SortAlgorithm>('Bubble');
  const [speed, setSpeed] = useState(50);
  const [sorting, setSorting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [sweepRunning, setSweepRunning] = useState(false);
  const [comparing, setComparing] = useState<number[]>([]);
  const [sorted, setSorted] = useState<number[]>([]);

  const generatorRef = useRef<Generator<SortStep> | null>(null);
  const originalArrayRef = useRef<number[]>([]);

  const maxVal = Math.max(...array);

  // Clean completion sweep animation (green wave)
  const triggerCompletionSweep = useCallback((arrLength: number) => {
    setComparing([]);
    setSorted([]);
    setSweepRunning(true);
    let currentIdx = 0;

    const sweep = () => {
      if (currentIdx < arrLength) {
        setSorted((prev) => [...prev, currentIdx]);
        currentIdx++;
        setTimeout(sweep, 20);
      } else {
        setSorting(false);
        setSweepRunning(false);
      }
    };

    sweep();
  }, []);

  // Simulation loop using useEffect
  useEffect(() => {
    if (!sorting || isPaused || sweepRunning) return;

    const runStep = () => {
      if (!generatorRef.current) return;
      const result = generatorRef.current.next();
      if (result.done) {
        triggerCompletionSweep(array.length);
        generatorRef.current = null;
        return;
      }
      const { array: newArr, comparing: cmp, sorted: srt } = result.value;
      setArray(newArr);
      setComparing(cmp);
      setSorted(srt);
    };

    // Calculate speed interval time: faster speed means lower interval
    const intervalTime = Math.max(5, 250 - speed * 2.4);
    const timer = setInterval(runStep, intervalTime);

    return () => clearInterval(timer);
  }, [sorting, isPaused, sweepRunning, speed, array.length, triggerCompletionSweep]);

  // Click sort / pause / resume handler
  const handleSort = useCallback(() => {
    if (sorting) {
      setIsPaused((p) => !p);
      return;
    }

    setSorting(true);
    setIsPaused(false);
    setSorted([]);
    setComparing([]);
    originalArrayRef.current = [...array];

    const gen = getGenerator(algorithm, array);
    generatorRef.current = gen;
  }, [algorithm, array, sorting]);

  // Click stop handler - restores original pre-sorted array state
  const handleStop = useCallback(() => {
    setSorting(false);
    setIsPaused(false);
    setSweepRunning(false);
    generatorRef.current = null;
    setComparing([]);
    setSorted([]);
    if (originalArrayRef.current.length > 0) {
      setArray([...originalArrayRef.current]);
    }
  }, []);

  // Click new array / reset handler
  const handleReset = useCallback(() => {
    handleStop();
    setArray(generateArray(30));
  }, [handleStop]);

  return (
    <div>
      {/* Controls Panel */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          alignItems: 'center',
          marginBottom: '20px',
        }}
      >
        {/* Algorithm selector */}
        <select
          value={algorithm}
          onChange={(e) => setAlgorithm(e.target.value as SortAlgorithm)}
          disabled={sorting}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
            padding: '6px 12px',
            background: 'rgba(14, 16, 24, 0.8)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: sorting ? '#555' : '#e4e4e7',
            cursor: sorting ? 'not-allowed' : 'pointer',
            outline: 'none',
            borderRadius: '4px',
            height: '32px',
          }}
        >
          {ALGORITHMS.map((a) => (
            <option key={a} value={a}>{a} Sort</option>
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
            min="1"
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

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={handleReset}
            disabled={sweepRunning}
            className="box-corner-sm"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
              height: '32px',
              padding: '0 14px',
              background: sweepRunning ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: sweepRunning ? '#444' : '#e4e4e7',
              cursor: sweepRunning ? 'not-allowed' : 'pointer',
              borderRadius: '4px',
              transition: 'all 0.2s',
            }}
          >
            New Array
          </button>

          <button
            onClick={handleSort}
            disabled={sweepRunning}
            className="btn-glow box-corner-sm"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
              height: '32px',
              padding: '0 18px',
              background: sweepRunning
                ? 'rgba(255,255,255,0.02)'
                : sorting
                  ? isPaused
                    ? 'linear-gradient(135deg, #4e9af1, #3b7dd8)'
                    : 'rgba(234, 179, 8, 0.15)'
                  : 'linear-gradient(135deg, #4e9af1, #3b7dd8)',
              border: sorting && !isPaused && !sweepRunning ? '1px solid #eab308' : 'none',
              color: sweepRunning
                ? '#444'
                : sorting && !isPaused
                  ? '#eab308'
                  : '#fff',
              cursor: sweepRunning ? 'not-allowed' : 'pointer',
              fontWeight: 600,
              borderRadius: '4px',
              transition: 'all 0.2s',
            }}
          >
            {sweepRunning ? 'Done' : sorting ? (isPaused ? '▶ Resume' : '⏸ Pause') : '▶ Sort'}
          </button>

          {sorting && (
            <button
              onClick={handleStop}
              className="box-corner-sm"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '11px',
                height: '32px',
                padding: '0 16px',
                background: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid #ef4444',
                color: '#ef4444',
                cursor: 'pointer',
                fontWeight: 600,
                borderRadius: '4px',
                transition: 'all 0.2s',
              }}
            >
              ◼ Stop
            </button>
          )}
        </div>
      </div>

      {/* Visualizer Panel (Canvas grid style container) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: '3px',
          height: '300px',
          padding: '20px 16px 12px',
          background: '#070913',
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.02) 1px, transparent 0)',
          backgroundSize: '16px 16px',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '6px',
          boxShadow: 'inset 0 0 20px rgba(0,0,0,0.8)',
          position: 'relative',
        }}
      >
        {array.map((val, i) => {
          const isComparing = comparing.includes(i);
          const isSorted = sorted.includes(i);

          const bg = isComparing
            ? 'linear-gradient(to top, rgba(239, 68, 68, 0.9), rgba(239, 68, 68, 0.3))'
            : isSorted
              ? 'linear-gradient(to top, rgba(0, 212, 170, 0.9), rgba(0, 212, 170, 0.2))'
              : 'linear-gradient(to top, rgba(78, 154, 241, 0.8), rgba(78, 154, 241, 0.15))';

          const topCapColor = isComparing
            ? '#ef4444'
            : isSorted
              ? '#00f5c4'
              : '#82baff';

          const glowShadow = isComparing
            ? '0 -2px 10px rgba(239, 68, 68, 0.8)'
            : isSorted
              ? '0 -2px 8px rgba(0, 212, 170, 0.6)'
              : 'none';

          return (
            <div
              key={i}
              style={{
                flex: 1,
                height: `${(val / maxVal) * 100}%`,
                background: bg,
                borderTop: `2px solid ${topCapColor}`,
                boxShadow: glowShadow,
                borderTopLeftRadius: '3px',
                borderTopRightRadius: '3px',
                transition: 'height 0.1s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.2s ease',
                minHeight: '4px',
                position: 'relative',
              }}
            >
              {/* Highlight dot for comparing bars */}
              {isComparing && (
                <div
                  style={{
                    position: 'absolute',
                    top: '-4px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '4px',
                    height: '4px',
                    borderRadius: '50%',
                    backgroundColor: '#fff',
                    boxShadow: '0 0 8px #fff, 0 0 16px #ef4444',
                  }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div
        style={{
          display: 'flex',
          gap: '20px',
          marginTop: '14px',
          justifyContent: 'center',
        }}
      >
        {[
          { color: '#4e9af1', label: 'Unsorted' },
          { color: '#ef4444', label: 'Comparing / Swap' },
          { color: '#00d4aa', label: 'Sorted' },
        ].map((item) => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div
              style={{
                width: '10px',
                height: '10px',
                background: item.color,
                borderRadius: '2px',
                border: `1px solid ${item.color === '#4e9af1' ? '#82baff' : item.color === '#ef4444' ? '#ff6b6b' : '#00f5c4'}`,
                boxShadow: item.color !== '#4e9af1' ? `0 0 6px ${item.color}` : 'none',
              }}
            />
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '9.5px',
                color: '#555',
                letterSpacing: '0.5px',
              }}
            >
              {item.label.toUpperCase()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
