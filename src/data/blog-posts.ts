import type { BlogPost } from '@/types';

const blogPosts: BlogPost[] = [
  {
    slug: 'getting-started-with-diffusion-models',
    title: 'Getting Started with Diffusion Models',
    excerpt: 'A practical guide to understanding and implementing diffusion models for image generation, from noise to stunning visuals.',
    date: '2025-03-15',
    tags: ['Diffusion Models', 'Deep Learning', 'Computer Vision', 'PyTorch'],
    readingTime: '8 min read',
  },
  {
    slug: 'building-ai-agents-with-langchain',
    title: 'Building AI Agents with LangChain & LangGraph',
    excerpt: 'How to build modular, multi-step AI agent pipelines using LangChain and LangGraph for production workflows.',
    date: '2025-04-22',
    tags: ['LangChain', 'LLM Agents', 'LangGraph', 'AI'],
    readingTime: '10 min read',
  },
  {
    slug: 'multi-agent-reinforcement-learning',
    title: 'Multi-Agent Reinforcement Learning: A Practical Survey',
    excerpt: 'Exploring MARL approaches for decentralized decision-making in urban logistics and smart city applications.',
    date: '2024-11-08',
    tags: ['MARL', 'Reinforcement Learning', 'Smart Cities', 'Research'],
    readingTime: '12 min read',
  },
];

export default blogPosts;
