import type { SkillCategory } from '@/types';

const SKILL_DATA: SkillCategory[] = [
  {
    category: 'Programming',
    color: '#4e9af1',
    gradientFrom: 'rgba(78, 154, 241, 0.4)',
    gradientTo: '#4e9af1',
    skills: [
      { name: 'Python', proficiency: 98, projects: ['Samsung PRISM', 'UNDP AI Report Platform', 'Adaptive ARC AGI'] },
      { name: 'Java', proficiency: 85, projects: ['College Management System'] },
      { name: 'C++', proficiency: 78, projects: ['Academic Algorithms'] },
      { name: 'C', proficiency: 72, projects: ['Embedded Systems'] },
      { name: 'HTML/CSS', proficiency: 88, projects: ['Summit Management Platform'] },
      { name: 'JavaScript', proficiency: 85, projects: ['Summit Management Platform', 'Legal Practice Platform'] },
    ],
  },
  {
    category: 'Frameworks & Libraries',
    color: '#a855f7',
    gradientFrom: 'rgba(168, 85, 247, 0.4)',
    gradientTo: '#a855f7',
    skills: [
      { name: 'PyTorch', proficiency: 95, projects: ['Samsung PRISM', 'Adaptive ARC AGI', 'Stable Diffusion 3'] },
      { name: 'TensorFlow', proficiency: 80, projects: ['Samsung PRISM', 'Image Classifiers'] },
      { name: 'LangChain', proficiency: 92, projects: ['Kode Tech LLM Agents'] },
      { name: 'LangGraph', proficiency: 90, projects: ['Kode Tech Multi-Step Pipelines'] },
      { name: 'OpenCV', proficiency: 85, projects: ['Samsung PRISM', 'Trojan Horse Hunt'] },
      { name: 'supervision', proficiency: 80, projects: ['Computer Vision Detection'] },
      { name: 'NumPy / Pandas', proficiency: 95, projects: ['Samsung PRISM', 'European Space Agency Hunt'] },
      { name: 'Matplotlib / Sklearn', proficiency: 90, projects: ['Samsung PRISM', 'ESA Time Series Forecasting'] },
    ],
  },
  {
    category: 'AI & ML',
    color: '#00d4aa',
    gradientFrom: 'rgba(0, 212, 170, 0.4)',
    gradientTo: '#00d4aa',
    skills: [
      { name: 'Machine Learning', proficiency: 95, projects: ['NeurIPS Polymer Prediction', 'ESA Trojan Horse Hunt'] },
      { name: 'Deep Learning', proficiency: 92, projects: ['Samsung PRISM', 'Grand X-Ray Slam'] },
      { name: 'Computer Vision', proficiency: 90, projects: ['Grand X-Ray Slam', 'Stable Diffusion 3'] },
      { name: 'Reinforcement Learning', proficiency: 88, projects: ['Adaptive ARC AGI', 'Decentralized Urban Logistics'] },
      { name: 'RAG', proficiency: 92, projects: ['Kode Tech LLM Agents', 'UNDP Platform'] },
      { name: 'Diffusion Models', proficiency: 95, projects: ['Samsung PRISM', 'Stable Diffusion 3'] },
      { name: 'LLM Agents', proficiency: 92, projects: ['Kode Tech LLM Agents'] },
    ],
  },
  {
    category: 'Web & Backend',
    color: '#ec4899',
    gradientFrom: 'rgba(236, 72, 153, 0.4)',
    gradientTo: '#ec4899',
    skills: [
      { name: 'REST APIs', proficiency: 92, projects: ['UNDP Platform', 'Legal Practice Platform'] },
      { name: 'Node.js', proficiency: 88, projects: ['Summit Platform', 'Legal Practice Platform'] },
      { name: 'Flask', proficiency: 82, projects: ['UNDP AI Report Platform'] },
      { name: 'React', proficiency: 90, projects: ['Summit Platform', 'Legal Practice Platform'] },
      { name: 'SQL', proficiency: 88, projects: ['College Management System', 'Legal Practice Platform'] },
      { name: 'NoSQL', proficiency: 82, projects: ['Summit Platform', 'Real-Time Chat'] },
      { name: 'Firebase', proficiency: 80, projects: ['Summit Platform'] },
    ],
  },
  {
    category: 'Tools & Platforms',
    color: '#f5a623',
    gradientFrom: 'rgba(245, 166, 35, 0.4)',
    gradientTo: '#f5a623',
    skills: [
      { name: 'Git', proficiency: 95, projects: ['All Repositories'] },
      { name: 'Docker', proficiency: 85, projects: ['CurveUp Edge Deployment'] },
      { name: 'Azure (Certified)', proficiency: 90, projects: ['Summit Platform Deployment'] },
      { name: 'AWS', proficiency: 75, projects: ['Serverless Deployment'] },
      { name: 'MCP Servers', proficiency: 92, projects: ['Kode Tech AI Agents'] },
      { name: 'OpenAI API', proficiency: 95, projects: ['Kode Tech LLM Agents'] },
      { name: 'HuggingFace', proficiency: 90, projects: ['Stable Diffusion 3', 'LLM Fine-Tuning'] },
    ],
  },
];

export default SKILL_DATA;
