'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { addConsoleLog } from '@/components/ConsoleWidget';

interface Vector2D {
  x: number;
  y: number;
}

interface Obstacle {
  x: number;
  y: number;
  w: number;
  h: number;
}

class DNA {
  genes: Vector2D[];

  constructor(length: number, genes?: Vector2D[]) {
    if (genes) {
      this.genes = genes;
    } else {
      this.genes = Array(length).fill(0).map(() => {
        const angle = Math.random() * Math.PI * 2;
        // Small random force vector
        return {
          x: Math.cos(angle) * 0.5,
          y: Math.sin(angle) * 0.5,
        };
      });
    }
  }

  crossover(partner: DNA): DNA {
    const childGenes: Vector2D[] = [];
    const midpoint = Math.floor(Math.random() * this.genes.length);
    for (let i = 0; i < this.genes.length; i++) {
      if (i > midpoint) {
        childGenes.push(this.genes[i]);
      } else {
        childGenes.push(partner.genes[i]);
      }
    }
    return new DNA(this.genes.length, childGenes);
  }

  mutate(rate: number) {
    for (let i = 0; i < this.genes.length; i++) {
      if (Math.random() < rate) {
        const angle = Math.random() * Math.PI * 2;
        this.genes[i] = {
          x: Math.cos(angle) * 0.5,
          y: Math.sin(angle) * 0.5,
        };
      }
    }
  }
}

class Agent {
  x: number;
  y: number;
  vx = 0;
  vy = 0;
  ax = 0;
  ay = 0;
  dna: DNA;
  fitness = 0;
  dead = false;
  reachedTarget = false;
  reachedTime = 0;
  color: string;

  constructor(startX: number, startY: number, dna: DNA, color = 'rgba(0, 212, 170, 0.65)') {
    this.x = startX;
    this.y = startY;
    this.dna = dna;
    this.color = color;
  }

  applyForce(force: Vector2D) {
    this.ax += force.x;
    this.ay += force.y;
  }

  update(step: number, target: Vector2D, targetRadius: number, obstacles: Obstacle[], width: number, height: number) {
    if (this.dead || this.reachedTarget) return;

    // Apply current gene force
    if (step < this.dna.genes.length) {
      this.applyForce(this.dna.genes[step]);
    }

    // Physics update
    this.vx += this.ax;
    this.vy += this.ay;
    
    // Limit maximum speed
    const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
    const maxSpeed = 4;
    if (speed > maxSpeed) {
      this.vx = (this.vx / speed) * maxSpeed;
      this.vy = (this.vy / speed) * maxSpeed;
    }

    this.x += this.vx;
    this.y += this.vy;
    
    // Reset acceleration
    this.ax = 0;
    this.ay = 0;

    // Check collision with boundaries
    if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
      this.dead = true;
    }

    // Check collision with target
    const dx = this.x - target.x;
    const dy = this.y - target.y;
    const distToTarget = Math.sqrt(dx * dx + dy * dy);
    if (distToTarget < targetRadius) {
      this.reachedTarget = true;
      this.reachedTime = step;
    }

    // Check collision with obstacles
    for (const obs of obstacles) {
      if (
        this.x > obs.x &&
        this.x < obs.x + obs.w &&
        this.y > obs.y &&
        this.y < obs.y + obs.h
      ) {
        this.dead = true;
        break;
      }
    }
  }

  calcFitness(target: Vector2D, lifespan: number) {
    const dx = this.x - target.x;
    const dy = this.y - target.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    // Closer is better
    let score = 1 / (dist + 1);

    if (this.reachedTarget) {
      // Massive bonus for reaching, scaled by speed
      score = 10 + (lifespan - this.reachedTime) * 2;
    } else if (this.dead) {
      // Penalty for hitting obstacles
      score *= 0.1;
    }

    this.fitness = score * score; // Square to amplify selection
  }
}

export default function GeneticAgentPlayground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Simulation configuration states
  const [popSize, setPopSize] = useState(50);
  const [mutationRate, setMutationRate] = useState(0.02);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  // Simulation stats states
  const [generation, setGeneration] = useState(1);
  const [successRate, setSuccessRate] = useState(0);
  const [bestFitness, setBestFitness] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  // Drawing obstacle state variables
  const [drawingStart, setDrawingStart] = useState<Vector2D | null>(null);
  const [currentDragPos, setCurrentDragPos] = useState<Vector2D | null>(null);

  // Refs for tracking mutable simulation objects without re-running effects
  const populationRef = useRef<Agent[]>([]);
  const obstaclesRef = useRef<Obstacle[]>([
    { x: 100, y: 160, w: 400, h: 20 }, // Default middle barrier
  ]);
  const stepRef = useRef(0);

  const target = { x: 300, y: 40 };
  const targetRadius = 12;
  const startPos = { x: 300, y: 310 };
  const lifespan = 250;
  const canvasWidth = 600;
  const canvasHeight = 350;

  // Initialize population
  const initializePopulation = useCallback((size: number) => {
    const agents: Agent[] = [];
    for (let i = 0; i < size; i++) {
      agents.push(new Agent(startPos.x, startPos.y, new DNA(lifespan)));
    }
    populationRef.current = agents;
    setGeneration(1);
    setSuccessRate(0);
    setBestFitness(0);
    setCurrentStep(0);
    stepRef.current = 0;
  }, []);

  // Initialize once on mount
  useEffect(() => {
    initializePopulation(popSize);
  }, [initializePopulation, popSize]);

  // Evolve to the next generation
  const evolve = useCallback(() => {
    const population = populationRef.current;
    
    // Calculate fitness
    let maxFit = 0;
    let reachedCount = 0;
    
    for (const agent of population) {
      agent.calcFitness(target, lifespan);
      if (agent.fitness > maxFit) {
        maxFit = agent.fitness;
      }
      if (agent.reachedTarget) {
        reachedCount++;
      }
    }

    // Set stats
    setSuccessRate(Math.round((reachedCount / population.length) * 100));
    setBestFitness(Math.round(maxFit * 100) / 100);

    // Selection & Reproduction
    const nextGeneration: Agent[] = [];
    
    // Elitism: Find the absolute best agent and carry its exact DNA over
    let bestAgent = population[0];
    for (const agent of population) {
      if (agent.fitness > bestAgent.fitness) {
        bestAgent = agent;
      }
    }
    nextGeneration.push(new Agent(startPos.x, startPos.y, new DNA(lifespan, bestAgent.dna.genes), '#a855f7')); // Purple color for elite

    // Tournament Selection helper
    const selectParent = (): Agent => {
      const tournamentSize = 5;
      let winner = population[Math.floor(Math.random() * population.length)];
      for (let i = 0; i < tournamentSize - 1; i++) {
        const contender = population[Math.floor(Math.random() * population.length)];
        if (contender.fitness > winner.fitness) {
          winner = contender;
        }
      }
      return winner;
    };

    // Fill remaining population slots
    for (let i = 1; i < population.length; i++) {
      const parentA = selectParent();
      const parentB = selectParent();
      
      const childDNA = parentA.dna.crossover(parentB.dna);
      childDNA.mutate(mutationRate);
      
      nextGeneration.push(new Agent(startPos.x, startPos.y, childDNA));
    }

    populationRef.current = nextGeneration;
    setGeneration((g) => g + 1);
    setCurrentStep(0);
    stepRef.current = 0;
  }, [mutationRate]);

  // Core simulation ticks & canvas render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrameId: number;

    const tick = () => {
      if (isPaused) {
        draw();
        animFrameId = requestAnimationFrame(tick);
        return;
      }

      // Handle multiple updates per frame for accelerated simulations
      let stepVal = stepRef.current;
      for (let k = 0; k < speedMultiplier; k++) {
        const population = populationRef.current;
        const obstacles = obstaclesRef.current;

        for (const agent of population) {
          agent.update(stepVal, target, targetRadius, obstacles, canvasWidth, canvasHeight);
        }

        stepVal++;
        if (stepVal >= lifespan) {
          evolve();
          stepVal = 0;
          break;
        }
      }

      stepRef.current = stepVal;
      setCurrentStep(stepVal);
      draw();
      animFrameId = requestAnimationFrame(tick);
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);

      // 1. Draw grid background lines
      ctx.strokeStyle = 'rgba(255,255,255,0.02)';
      ctx.lineWidth = 1;
      const spacing = 20;
      for (let x = 0; x < canvasWidth; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvasHeight);
        ctx.stroke();
      }
      for (let y = 0; y < canvasHeight; y += spacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvasWidth, y);
        ctx.stroke();
      }

      // 2. Draw Start Point Portal
      ctx.fillStyle = 'rgba(78, 154, 241, 0.15)';
      ctx.strokeStyle = 'rgba(78, 154, 241, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(startPos.x, startPos.y, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#4e9af1';
      ctx.font = '7px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('START', startPos.x, startPos.y + 25);

      // 3. Draw Target
      const pulse = 10 + Math.sin(Date.now() / 200) * 3;
      ctx.fillStyle = 'rgba(0, 212, 170, 0.12)';
      ctx.beginPath();
      ctx.arc(target.x, target.y, pulse * 1.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(0, 212, 170, 0.25)';
      ctx.beginPath();
      ctx.arc(target.x, target.y, pulse * 1.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#00d4aa';
      ctx.strokeStyle = '#00d4aa';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(target.x, target.y, targetRadius - 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.font = '8px monospace';
      ctx.fillText('TARGET', target.x, target.y - 18);

      // 4. Draw Obstacles
      ctx.lineWidth = 1;
      for (const obs of obstaclesRef.current) {
        // Red glowing obstacles
        ctx.fillStyle = 'rgba(239, 68, 68, 0.15)';
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.4)';
        ctx.fillRect(obs.x, obs.y, obs.w, obs.h);
        ctx.strokeRect(obs.x, obs.y, obs.w, obs.h);
      }

      // 5. Draw obstacle currently being dragged/drawn by user
      if (drawingStart && currentDragPos) {
        const x = Math.min(drawingStart.x, currentDragPos.x);
        const y = Math.min(drawingStart.y, currentDragPos.y);
        const w = Math.abs(drawingStart.x - currentDragPos.x);
        const h = Math.abs(drawingStart.y - currentDragPos.y);

        ctx.fillStyle = 'rgba(239, 68, 68, 0.25)';
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 1.5;
        ctx.fillRect(x, y, w, h);
        ctx.strokeRect(x, y, w, h);
      }

      // 6. Draw Agents
      const population = populationRef.current;
      for (const agent of population) {
        if (agent.reachedTarget) continue; // reached target is hidden or rendered differently
        
        ctx.save();
        ctx.translate(agent.x, agent.y);
        
        // Calculate angle of motion
        const angle = Math.atan2(agent.vy, agent.vx);
        ctx.rotate(angle);

        ctx.fillStyle = agent.dead ? 'rgba(113, 113, 122, 0.3)' : agent.color;
        ctx.beginPath();
        // Triangle shape pointing right
        ctx.moveTo(7, 0);
        ctx.lineTo(-5, -4);
        ctx.lineTo(-5, 4);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
      }
    };

    tick();

    return () => {
      cancelAnimationFrame(animFrameId);
    };
  }, [isPaused, speedMultiplier, evolve]);

  // Click & Drag Obstacle Drawing Handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setDrawingStart({ x, y });
    setCurrentDragPos({ x, y });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!drawingStart) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setCurrentDragPos({ x, y });
  };

  const handleMouseUp = () => {
    if (!drawingStart || !currentDragPos) return;

    const x = Math.min(drawingStart.x, currentDragPos.x);
    const y = Math.min(drawingStart.y, currentDragPos.y);
    const w = Math.abs(drawingStart.x - currentDragPos.x);
    const h = Math.abs(drawingStart.y - currentDragPos.y);

    // Limit minimal size to prevent registering stray clicks
    if (w > 8 && h > 8) {
      obstaclesRef.current.push({ x, y, w, h });
      addConsoleLog('System', `Custom obstacle added: [x:${Math.round(x)}, y:${Math.round(y)}, w:${Math.round(w)}, h:${Math.round(h)}]`);
    }

    setDrawingStart(null);
    setCurrentDragPos(null);
  };

  return (
    <div style={{ color: '#ccc', fontFamily: "'Inter', sans-serif" }}>
      {/* Simulation Controls Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
          gap: '12px',
          marginBottom: '20px',
        }}
      >
        <div>
          <label style={{ fontSize: '10px', color: '#555', fontFamily: "'JetBrains Mono', monospace", display: 'block', marginBottom: '4px' }}>
            POPULATION ({popSize})
          </label>
          <input
            type="range"
            min="10"
            max="100"
            step="5"
            value={popSize}
            onChange={(e) => {
              const val = Number(e.target.value);
              setPopSize(val);
              initializePopulation(val);
            }}
            style={{ width: '100%', accentColor: '#4e9af1' }}
          />
        </div>

        <div>
          <label style={{ fontSize: '10px', color: '#555', fontFamily: "'JetBrains Mono', monospace", display: 'block', marginBottom: '4px' }}>
            MUTATION RATE ({Math.round(mutationRate * 100)}%)
          </label>
          <input
            type="range"
            min="0.01"
            max="0.2"
            step="0.01"
            value={mutationRate}
            onChange={(e) => setMutationRate(Number(e.target.value))}
            style={{ width: '100%', accentColor: '#a855f7' }}
          />
        </div>

        <div>
          <label style={{ fontSize: '10px', color: '#555', fontFamily: "'JetBrains Mono', monospace", display: 'block', marginBottom: '4px' }}>
            SIMULATION SPEED
          </label>
          <div style={{ display: 'flex', gap: '4px' }}>
            {[1, 2, 4, 8].map((mult) => (
              <button
                key={mult}
                onClick={() => setSpeedMultiplier(mult)}
                style={{
                  flex: 1,
                  background: speedMultiplier === mult ? 'rgba(78, 154, 241, 0.2)' : 'rgba(255,255,255,0.02)',
                  border: speedMultiplier === mult ? '1px solid #4e9af1' : '1px solid rgba(255,255,255,0.06)',
                  color: speedMultiplier === mult ? '#4e9af1' : '#777',
                  fontSize: '10px',
                  fontFamily: "'JetBrains Mono', monospace",
                  padding: '4px 0',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                {mult}x
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px' }}>
          <button
            onClick={() => setIsPaused((p) => !p)}
            style={{
              flex: 1,
              background: isPaused ? 'rgba(234, 179, 8, 0.15)' : 'rgba(0, 212, 170, 0.15)',
              border: isPaused ? '1px solid #eab308' : '1px solid #00d4aa',
              color: isPaused ? '#eab308' : '#00d4aa',
              fontSize: '10px',
              fontFamily: "'JetBrains Mono', monospace",
              padding: '6px 0',
              borderRadius: '3px',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            {isPaused ? 'PLAY' : 'PAUSE'}
          </button>
          <button
            onClick={() => {
              obstaclesRef.current = [];
              addConsoleLog('System', 'All custom obstacles cleared');
            }}
            style={{
              flex: 1,
              background: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid #ef4444',
              color: '#ef4444',
              fontSize: '10px',
              fontFamily: "'JetBrains Mono', monospace",
              padding: '6px 0',
              borderRadius: '3px',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            CLEAR BARRIERS
          </button>
        </div>
      </div>

      {/* Simulator Statistics Header */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '8px',
          padding: '8px 12px',
          background: 'rgba(255,255,255,0.01)',
          border: '1px solid rgba(255,255,255,0.04)',
          borderRadius: '4px',
          marginBottom: '10px',
          fontSize: '11px',
          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        <div>
          <span style={{ color: '#555' }}>GENERATION:</span> <span style={{ color: '#fff', fontWeight: 600 }}>{generation}</span>
        </div>
        <div>
          <span style={{ color: '#555' }}>STEP:</span> <span style={{ color: '#4e9af1', fontWeight: 600 }}>{currentStep} / {lifespan}</span>
        </div>
        <div>
          <span style={{ color: '#555' }}>SUCCESS RATE:</span> <span style={{ color: '#00d4aa', fontWeight: 600 }}>{successRate}%</span>
        </div>
        <div>
          <span style={{ color: '#555' }}>BEST FITNESS:</span> <span style={{ color: '#a855f7', fontWeight: 600 }}>{bestFitness}</span>
        </div>
      </div>

      {/* Interactive 2D Canvas Container */}
      <div
        style={{
          background: '#06070a',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '6px',
          overflow: 'hidden',
          display: 'flex',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        <canvas
          ref={canvasRef}
          width={canvasWidth}
          height={canvasHeight}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          style={{
            display: 'block',
            cursor: drawingStart ? 'crosshair' : 'default',
          }}
        />
      </div>

      {/* Instructions footer */}
      <div
        style={{
          marginTop: '12px',
          fontSize: '10.5px',
          color: '#555',
          fontFamily: "'JetBrains Mono', monospace",
          lineHeight: 1.5,
        }}
      >
        <span style={{ color: '#888', fontWeight: 600 }}>Interactive Feature:</span> Click and drag on the black screen above to draw custom barrier obstacles. Watch subsequent generations of agents mutate, crossover, and adapt to steer around your new maze!
      </div>
    </div>
  );
}
