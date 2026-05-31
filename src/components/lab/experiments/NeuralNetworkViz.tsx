'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { addConsoleLog } from '@/components/ConsoleWidget';

interface Layer {
  neurons: number;
}

const LAYER_COLORS = ['#4e9af1', '#a855f7', '#00d4aa', '#ec4899', '#f5a623', '#10b981'];

export default function NeuralNetworkViz() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Architecture State
  const [layers, setLayers] = useState<Layer[]>([
    { neurons: 4 }, // Input
    { neurons: 5 }, // Hidden 1
    { neurons: 5 }, // Hidden 2
    { neurons: 3 }, // Output
  ]);
  const [activation, setActivation] = useState<'ReLU' | 'Sigmoid' | 'Tanh' | 'Linear'>('ReLU');
  const [animating, setAnimating] = useState(true);
  const [runningTraining, setRunningTraining] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const [loss, setLoss] = useState<number | null>(null);

  // Layout sizing state
  const [canvasWidth, setCanvasWidth] = useState(600);
  const [canvasHeight, setCanvasHeight] = useState(350);

  // Refs for tracking mutable simulation objects
  const progressRef = useRef(0);
  const animFrameRef = useRef<number>(0);
  const weightsRef = useRef<number[][][]>([]); // 3D weight matrix [layerIndex][fromNeuron][toNeuron]
  const lossHistoryRef = useRef<number[]>([]);
  const trainingTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Initialize weights based on current layer architecture
  const initializeWeights = useCallback((currentLayers: Layer[]) => {
    const weights: number[][][] = [];
    for (let l = 0; l < currentLayers.length - 1; l++) {
      const layerWeights: number[][] = [];
      const fromCount = currentLayers[l].neurons;
      const toCount = currentLayers[l + 1].neurons;
      for (let i = 0; i < fromCount; i++) {
        const neuronWeights: number[] = [];
        for (let j = 0; j < toCount; j++) {
          // Initial random weights between -1 and 1
          neuronWeights.push((Math.random() - 0.5) * 2);
        }
        layerWeights.push(neuronWeights);
      }
      weights.push(layerWeights);
    }
    weightsRef.current = weights;
  }, []);

  // Initialize weights on mount and on architecture changes
  useEffect(() => {
    initializeWeights(layers);
  }, [layers, initializeWeights]);

  // Handle container resize to keep canvas sharp
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      setCanvasWidth(rect.width);
      setCanvasHeight(rect.height);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Master drawing function
  const draw = useCallback((progress: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = canvasWidth * dpr;
    canvas.height = canvasHeight * dpr;
    ctx.scale(dpr, dpr);

    const w = canvasWidth;
    const h = canvasHeight;

    ctx.clearRect(0, 0, w, h);

    // 1. Draw Dot Grid Background
    ctx.fillStyle = 'rgba(255,255,255,0.015)';
    const spacing = 16;
    for (let x = 0; x < w; x += spacing) {
      for (let y = 0; y < h; y += spacing) {
        ctx.beginPath();
        ctx.arc(x, y, 1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const paddingX = 60;
    const paddingY = 60;
    const layerSpacing = (w - paddingX * 2) / Math.max(layers.length - 1, 1);

    // Compute neuron positions
    const positions: { x: number; y: number }[][] = layers.map((layer, li) => {
      const x = paddingX + li * layerSpacing;
      const neuronSpacing = (h - paddingY * 2) / Math.max(layer.neurons + 1, 1);
      return Array.from({ length: layer.neurons }, (_, ni) => ({
        x,
        y: paddingY + (ni + 1) * neuronSpacing,
      }));
    });

    // 2. Draw Connections (Weights)
    const weights = weightsRef.current;
    for (let li = 0; li < positions.length - 1; li++) {
      const from = positions[li];
      const to = positions[li + 1];
      const layerWeights = weights[li] || [];

      for (let fIdx = 0; fIdx < from.length; fIdx++) {
        for (let tIdx = 0; tIdx < to.length; tIdx++) {
          const f = from[fIdx];
          const t = to[fIdx] ? to[tIdx] : { x: f.x + layerSpacing, y: f.y }; // Fallback protection
          if (!f || !t) continue;

          const weightVal = layerWeights[fIdx]?.[tIdx] ?? 0.5;
          const absWeight = Math.abs(weightVal);
          const alpha = 0.04 + absWeight * 0.15;

          ctx.beginPath();
          ctx.moveTo(f.x, f.y);
          ctx.lineTo(t.x, t.y);

          // Weight colors: Cyan for positive, Purple for negative
          ctx.strokeStyle = weightVal > 0 
            ? `rgba(0, 212, 170, ${alpha})` 
            : `rgba(168, 85, 247, ${alpha})`;
          ctx.lineWidth = Math.max(0.5, absWeight * 1.8);
          ctx.stroke();
        }
      }
    }

    // 3. Draw Firing Signal Particles (Sequential Flow)
    if (animating && progress > 0) {
      const activeLayer = Math.floor(progress); // Which layer is currently sending
      const travelProgress = progress % 1; // Animation ratio along connection lines

      if (activeLayer < positions.length - 1) {
        const from = positions[activeLayer];
        const to = positions[activeLayer + 1];
        const layerWeights = weights[activeLayer] || [];

        for (let fIdx = 0; fIdx < from.length; fIdx++) {
          for (let tIdx = 0; tIdx < to.length; tIdx++) {
            const f = from[fIdx];
            const t = to[tIdx];
            if (!f || !t) continue;

            const weightVal = layerWeights[fIdx]?.[tIdx] ?? 0.5;
            if (Math.abs(weightVal) < 0.2) continue; // Weak connections don't fire signals

            const signalX = f.x + (t.x - f.x) * travelProgress;
            const signalY = f.y + (t.y - f.y) * travelProgress;

            // Signal color matches weight sign
            const pulseColor = weightVal > 0 ? '#00ffc4' : '#c084fc';
            ctx.beginPath();
            ctx.arc(signalX, signalY, 3, 0, Math.PI * 2);
            ctx.fillStyle = pulseColor;
            ctx.shadowColor = pulseColor;
            ctx.shadowBlur = 6;
            ctx.fill();
            ctx.shadowBlur = 0; // Reset shadow glow
          }
        }
      }
    }

    // 4. Draw Neurons and Ripple Rings
    for (let li = 0; li < positions.length; li++) {
      const color = LAYER_COLORS[li % LAYER_COLORS.length];
      
      // Determine if this layer is firing/activating
      const activeLayer = Math.floor(progress);
      const isFiring = animating && activeLayer === li;
      const fireIntensity = isFiring ? 1 - (progress % 1) : 0;

      for (let ni = 0; ni < positions[li].length; ni++) {
        const node = positions[li][ni];
        if (!node) continue;
        const { x, y } = node;
        const radius = 9;

        // Firing expanding ripple rings
        if (fireIntensity > 0) {
          ctx.beginPath();
          ctx.arc(x, y, radius + fireIntensity * 12, 0, Math.PI * 2);
          ctx.strokeStyle = color + Math.round(fireIntensity * 160).toString(16).padStart(2, '0');
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        // Neuron glow
        ctx.beginPath();
        ctx.arc(x, y, radius + 4, 0, Math.PI * 2);
        const glow = ctx.createRadialGradient(x, y, radius, x, y, radius + 4);
        glow.addColorStop(0, color + '22');
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.fill();

        // Node fill
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = isFiring ? color : '#070913';
        ctx.fill();

        ctx.strokeStyle = color;
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }

      // Layer Title
      const titleY = h - 16;
      ctx.font = "8px 'JetBrains Mono', monospace";
      ctx.fillStyle = '#555';
      ctx.textAlign = 'center';
      const label = li === 0 ? 'INPUT' : li === positions.length - 1 ? 'OUTPUT' : `HIDDEN ${li}`;
      ctx.fillText(label, positions[li][0]?.x || 0, titleY);
    }

    // 5. Draw Real-time Scrolling Loss Chart in Canvas Corner
    const lossHistory = lossHistoryRef.current;
    if (lossHistory.length > 0) {
      const chartW = 120;
      const chartH = 60;
      const chartX = w - chartW - 20;
      const chartY = h - chartH - 35;

      // Draw chart background card
      ctx.fillStyle = 'rgba(14, 16, 24, 0.75)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(chartX - 6, chartY - 14, chartW + 12, chartH + 20, 4);
      ctx.fill();
      ctx.stroke();

      // Chart Label
      ctx.font = "8px 'JetBrains Mono', monospace";
      ctx.fillStyle = '#666';
      ctx.textAlign = 'left';
      ctx.fillText('TRAINING LOSS', chartX, chartY - 4);

      // Grid line
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.beginPath();
      ctx.moveTo(chartX, chartY + chartH / 2);
      ctx.lineTo(chartX + chartW, chartY + chartH / 2);
      ctx.stroke();

      // Plot loss curve
      ctx.strokeStyle = '#00d4aa';
      ctx.lineWidth = 1.5;
      ctx.beginPath();

      const maxLossVal = 1.0;
      for (let i = 0; i < lossHistory.length; i++) {
        const val = lossHistory[i];
        const lx = chartX + (i / Math.max(lossHistory.length - 1, 1)) * chartW;
        const ly = chartY + chartH - (val / maxLossVal) * chartH;
        if (i === 0) ctx.moveTo(lx, ly);
        else ctx.lineTo(lx, ly);
      }
      ctx.stroke();
    }
  }, [layers, canvasWidth, canvasHeight, animating]);

  // Loop feedforward signals sequentially
  useEffect(() => {
    if (animating) {
      progressRef.current = 0;
      const maxProgress = layers.length - 1;

      const animate = () => {
        // Increment progress speed
        progressRef.current += 0.015;
        if (progressRef.current >= maxProgress) {
          progressRef.current = 0;
        }
        draw(progressRef.current);
        animFrameRef.current = requestAnimationFrame(animate);
      };
      animFrameRef.current = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(animFrameRef.current);
    } else {
      draw(progressRef.current);
    }
  }, [animating, layers.length, draw]);

  // Force redraw on manual structural state changes
  useEffect(() => {
    draw(progressRef.current);
  }, [layers, draw]);

  // Neural Network Simulated Training Loop
  const handleTrainNetwork = () => {
    if (runningTraining) {
      // Pause training
      if (trainingTimerRef.current) clearInterval(trainingTimerRef.current);
      setRunningTraining(false);
      addConsoleLog('Kernel', 'Neural network training paused.');
      return;
    }

    setRunningTraining(true);
    addConsoleLog('Kernel', `Starting backpropagation training loop... Activation: ${activation}`);

    let currentEpoch = epoch;
    trainingTimerRef.current = setInterval(() => {
      currentEpoch += 1;
      setEpoch(currentEpoch);

      // Simulate exponential decay loss curve with noise
      const baseLoss = 0.82 * Math.exp(-currentEpoch / 80);
      const noise = (Math.random() - 0.5) * 0.02;
      const simulatedLoss = Math.max(0.01, parseFloat((baseLoss + 0.03 + noise).toFixed(4)));
      setLoss(simulatedLoss);

      // Store loss history (keep last 40 steps)
      lossHistoryRef.current.push(simulatedLoss);
      if (lossHistoryRef.current.length > 40) {
        lossHistoryRef.current.shift();
      }

      // Slightly fluctuate weights, guiding them towards a stable state
      const weights = weightsRef.current;
      for (let l = 0; l < weights.length; l++) {
        for (let i = 0; i < weights[l].length; i++) {
          for (let j = 0; j < weights[l][i].length; j++) {
            // Weights gradually drift towards a target configured structure as epochs advance
            const targetWeight = Math.sin(l * i + j) * 1.5;
            const learningRate = 0.05;
            weights[l][i][j] += (targetWeight - weights[l][i][j]) * learningRate + (Math.random() - 0.5) * 0.05;
          }
        }
      }

      // Redraw if not animating signals
      if (!animating) {
        draw(progressRef.current);
      }

      // Terminate training after 250 epochs
      if (currentEpoch >= 250) {
        if (trainingTimerRef.current) clearInterval(trainingTimerRef.current);
        setRunningTraining(false);
        addConsoleLog('Kernel', `Training complete. Final loss: ${simulatedLoss} after 250 epochs.`);
      }
    }, 100);
  };

  // Clean up training timers
  useEffect(() => {
    return () => {
      if (trainingTimerRef.current) clearInterval(trainingTimerRef.current);
    };
  }, []);

  const handleAddLayer = () => {
    if (layers.length >= 6) return;
    setLayers((prev) => {
      const nextLayers = [...prev];
      // Insert hidden layer before the Output layer
      nextLayers.splice(nextLayers.length - 1, 0, { neurons: 5 });
      return nextLayers;
    });
    addConsoleLog('System', 'Added new hidden layer to neural network topology.');
  };

  const handleDeleteLayer = (idx: number) => {
    if (layers.length <= 3) return;
    setLayers((prev) => {
      const nextLayers = [...prev];
      nextLayers.splice(idx, 1);
      return nextLayers;
    });
    addConsoleLog('System', `Removed hidden layer L${idx} from topology.`);
  };

  const handleUpdateNeurons = (idx: number, delta: number) => {
    setLayers((prev) => {
      const nextLayers = [...prev];
      if (nextLayers[idx]) {
        const nextNeurons = Math.max(1, Math.min(8, nextLayers[idx].neurons + delta));
        nextLayers[idx] = { neurons: nextNeurons };
      }
      return nextLayers;
    });
  };

  const handleReset = () => {
    if (trainingTimerRef.current) clearInterval(trainingTimerRef.current);
    setRunningTraining(false);
    setEpoch(0);
    setLoss(null);
    lossHistoryRef.current = [];
    progressRef.current = 0;
    
    const defaultLayers = [
      { neurons: 4 },
      { neurons: 5 },
      { neurons: 5 },
      { neurons: 3 },
    ];
    setLayers(defaultLayers);
    initializeWeights(defaultLayers);
    addConsoleLog('Kernel', 'Neural network structure and weights reset.');
  };

  return (
    <div>
      {/* Controls Overlay Dashboard */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          alignItems: 'center',
          marginBottom: '20px',
        }}
      >
        {/* Activation dropdown */}
        <select
          value={activation}
          onChange={(e) => {
            const act = e.target.value as any;
            setActivation(act);
            addConsoleLog('Kernel', `Swapped hidden activation function to: ${act}`);
          }}
          disabled={runningTraining}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
            padding: '6px 12px',
            background: 'rgba(14, 16, 24, 0.8)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: runningTraining ? '#555' : '#e4e4e7',
            cursor: runningTraining ? 'not-allowed' : 'pointer',
            outline: 'none',
            borderRadius: '4px',
            height: '32px',
          }}
        >
          {['ReLU', 'Sigmoid', 'Tanh', 'Linear'].map((act) => (
            <option key={act} value={act}>{act} Function</option>
          ))}
        </select>

        {/* Buttons */}
        <button
          onClick={handleAddLayer}
          disabled={layers.length >= 6 || runningTraining}
          className="box-corner-sm"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
            height: '32px',
            padding: '0 14px',
            background: layers.length >= 6 || runningTraining ? 'rgba(255,255,255,0.02)' : 'rgba(168, 85, 247, 0.1)',
            border: '1px solid rgba(168, 85, 247, 0.3)',
            color: layers.length >= 6 || runningTraining ? '#444' : '#a855f7',
            cursor: layers.length >= 6 || runningTraining ? 'not-allowed' : 'pointer',
            borderRadius: '4px',
            transition: 'all 0.2s',
          }}
        >
          + Add Layer
        </button>

        <button
          onClick={handleReset}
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
          Reset
        </button>

        <button
          onClick={() => setAnimating(!animating)}
          className="box-corner-sm"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
            height: '32px',
            padding: '0 14px',
            background: animating ? 'rgba(78, 154, 241, 0.15)' : 'rgba(255,255,255,0.05)',
            border: animating ? '1px solid #4e9af1' : '1px solid rgba(255,255,255,0.08)',
            color: animating ? '#4e9af1' : '#888',
            cursor: 'pointer',
            borderRadius: '4px',
            transition: 'all 0.2s',
          }}
        >
          {animating ? 'Pause Pulses' : 'Animate Pulses'}
        </button>

        <button
          onClick={handleTrainNetwork}
          className="btn-glow box-corner-sm"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
            height: '32px',
            padding: '0 18px',
            background: runningTraining 
              ? 'rgba(234, 179, 8, 0.15)' 
              : 'linear-gradient(135deg, #00d4aa, #00b894)',
            border: runningTraining ? '1px solid #eab308' : 'none',
            color: runningTraining ? '#eab308' : '#fff',
            cursor: 'pointer',
            fontWeight: 600,
            borderRadius: '4px',
            transition: 'all 0.2s',
          }}
        >
          {runningTraining ? '⏸ Pause Training' : '▶ Train Network'}
        </button>

        {/* Network Stats Card */}
        <div
          style={{
            display: 'flex',
            gap: '12px',
            background: 'rgba(255,255,255,0.01)',
            border: '1px solid rgba(255,255,255,0.04)',
            borderRadius: '4px',
            padding: '0 12px',
            height: '32px',
            alignItems: 'center',
            fontSize: '10px',
            fontFamily: "'JetBrains Mono', monospace",
            color: '#666',
          }}
        >
          <div>
            EPOCH: <span style={{ color: '#fff', fontWeight: 600 }}>{epoch}</span>
          </div>
          <div>
            LOSS: <span style={{ color: '#00d4aa', fontWeight: 600 }}>{loss !== null ? loss : 'N/A'}</span>
          </div>
        </div>
      </div>

      {/* Main Graph Playground Frame */}
      <div
        ref={containerRef}
        style={{
          position: 'relative',
          width: '100%',
          height: '370px',
          background: '#04060e',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '6px',
          overflow: 'hidden',
          boxShadow: 'inset 0 0 15px rgba(0,0,0,0.9)',
        }}
      >
        {/* Layer Controls Column Overlay */}
        <div
          style={{
            position: 'absolute',
            top: '8px',
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'space-between',
            pointerEvents: 'none',
          }}
        >
          {layers.map((layer, li) => {
            const isInput = li === 0;
            const isOutput = li === layers.length - 1;
            
            // Derive absolute left coordinate to align with canvas columns
            const paddingX = 60;
            const layerSpacing = (canvasWidth - paddingX * 2) / Math.max(layers.length - 1, 1);
            const x = paddingX + li * layerSpacing;

            return (
              <div
                key={li}
                style={{
                  position: 'absolute',
                  left: `${x}px`,
                  transform: 'translateX(-50%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '2px',
                  width: '68px',
                  pointerEvents: 'auto',
                  textAlign: 'center',
                }}
              >
                <div style={{ display: 'flex', gap: '3px' }}>
                  <button
                    onClick={() => handleUpdateNeurons(li, 1)}
                    disabled={layer.neurons >= 8 || runningTraining}
                    title="Add Neuron"
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '3px',
                      color: layer.neurons >= 8 || runningTraining ? '#444' : '#fff',
                      fontSize: '8px',
                      fontWeight: 'bold',
                      width: '18px',
                      height: '16px',
                      cursor: layer.neurons >= 8 || runningTraining ? 'not-allowed' : 'pointer',
                    }}
                  >
                    +
                  </button>
                  <button
                    onClick={() => handleUpdateNeurons(li, -1)}
                    disabled={layer.neurons <= 1 || runningTraining}
                    title="Remove Neuron"
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '3px',
                      color: layer.neurons <= 1 || runningTraining ? '#444' : '#fff',
                      fontSize: '8px',
                      fontWeight: 'bold',
                      width: '18px',
                      height: '16px',
                      cursor: layer.neurons <= 1 || runningTraining ? 'not-allowed' : 'pointer',
                    }}
                  >
                    -
                  </button>
                </div>
                {!isInput && !isOutput && (
                  <button
                    onClick={() => handleDeleteLayer(li)}
                    disabled={runningTraining}
                    style={{
                      background: 'rgba(239, 68, 68, 0.1)',
                      border: '1px solid rgba(239, 68, 68, 0.25)',
                      borderRadius: '3px',
                      color: '#ef4444',
                      fontSize: '8px',
                      padding: '1px 5px',
                      cursor: runningTraining ? 'not-allowed' : 'pointer',
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    DEL
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Dynamic Canvas Component */}
        <canvas
          ref={canvasRef}
          style={{
            width: '100%',
            height: '100%',
            display: 'block',
          }}
        />
      </div>

      {/* Layer info tags footer */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          marginTop: '12px',
          justifyContent: 'center',
          flexWrap: 'wrap',
        }}
      >
        {layers.map((layer, i) => (
          <span
            key={i}
            className="box-corner-sm"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '9px',
              color: LAYER_COLORS[i % LAYER_COLORS.length],
              background: `${LAYER_COLORS[i % LAYER_COLORS.length]}12`,
              border: `1px solid ${LAYER_COLORS[i % LAYER_COLORS.length]}33`,
              padding: '2px 8px',
              borderRadius: '3px',
            }}
          >
            {i === 0 ? 'INPUT' : i === layers.length - 1 ? 'OUTPUT' : `HIDDEN L${i}`}
            : {layer.neurons}n
          </span>
        ))}
      </div>
    </div>
  );
}
