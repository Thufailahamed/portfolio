import type { LabExperiment } from '@/types';

const labExperiments: LabExperiment[] = [
  {
    slug: 'sorting-visualizer',
    title: 'Sorting Algorithm Visualizer',
    description: 'Watch sorting algorithms come alive — bubble sort, merge sort, quick sort, and more with animated bars and color-coded comparisons.',
    category: 'algorithms',
    tech: ['React', 'Framer Motion', 'TypeScript'],
  },
  {
    slug: 'pathfinding-visualizer',
    title: 'Pathfinding Visualizer',
    description: 'Visualize BFS, DFS, Dijkstra, and A* algorithms finding paths through a grid. Draw walls and watch algorithms navigate.',
    category: 'algorithms',
    tech: ['React', 'Canvas', 'TypeScript'],
  },
  {
    slug: 'neural-network-viz',
    title: 'Neural Network Playground',
    description: 'Interactive neural network diagram — add/remove neurons, adjust weights, watch activations propagate forward in real-time.',
    category: 'ai-ml',
    tech: ['React', 'Canvas', 'TypeScript'],
  },
  {
    slug: 'transformer-attention-viz',
    title: 'Transformer Attention Head Visualizer',
    description: 'Enter a custom query sentence and inspect self-attention head weights. Hover over token elements to trace attention connections dynamically.',
    category: 'ai-ml',
    tech: ['React', 'SVG', 'TypeScript'],
  },
  {
    slug: 'genetic-agent-playground',
    title: 'Evolutionary Agent Playground',
    description: 'Watch autonomous agents learn to navigate a maze using a genetic algorithm. Adjust population size, mutation rates, and draw custom obstacles.',
    category: 'ai-ml',
    tech: ['React', 'Canvas', 'Genetic Algorithm'],
  },
];

export default labExperiments;
