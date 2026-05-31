import type { Experience } from '@/types';

const experiences: Experience[] = [
  {
    title: 'AI Engineer',
    company: 'CurveUp',
    location: 'Dubai (Hybrid)',
    period: 'January 2025 – Present',
    accent: '#00d4aa',
    summary:
      'Deep learning and generative models research — improving model efficiency, scalability, and edge deployment.',
    bullets: [
      'Conduct research on deep learning and generative models, improving model efficiency, scalability, and real-world applicability.',
      'Implemented pruning and quantization techniques, reducing inference latency by up to 40% and cutting memory footprint for deployment-ready systems.',
    ],
  },
  {
    title: 'AI Engineer Intern',
    company: 'Kode Tech',
    location: 'Sri Lanka (Hybrid)',
    period: 'May 2025 – July 2025',
    accent: '#4e9af1',
    summary:
      'Intelligent LLM agent systems — modular multi-step pipelines and Model Context Protocol servers.',
    bullets: [
      'Developed and deployed intelligent AI agents using OpenAI GPT-4o and LangChain, enabling task automation and natural language interaction across business workflows.',
      'Built modular, multi-step agent pipelines with LangGraph supporting real-time decision trees and dynamic memory handling.',
      'Configured and managed MCP (Model Context Protocol) servers for scalable, low-latency LLM inference across production environments.',
    ],
  },
  {
    title: 'PRISM Research Intern',
    company: 'Samsung R&D Institute India',
    location: 'Bangalore (Remote)',
    period: 'September 2024 – May 2025',
    accent: '#a855f7',
    summary:
      'Text-to-image diffusion models research — query-centric synthetic visual content generation.',
    bullets: [
      'Conducted advanced research on text-to-image diffusion models, delivering high-quality query-specific synthetic visual content for mobile platforms.',
      'Enhanced synthetic image generation pipelines for AI-assisted design, personalized content, and data augmentation use cases.',
      'Collaborated directly with Samsung R&D engineers to deploy generative AI models at production scale.',
    ],
  },
];

export default experiences;
