import type { NavItem } from '@/types';

const navigation: NavItem[] = [
  {
    label: 'Home',
    href: '/',
    icon: 'Home',
    description: 'Notebook portfolio — skills, experience, projects',
    keywords: ['home', 'notebook', 'portfolio', 'main', 'index'],
  },
  {
    label: 'Projects',
    href: '/projects',
    icon: 'FolderKanban',
    description: 'AI/ML, web, freelance, and research projects',
    keywords: ['projects', 'work', 'portfolio', 'code', 'github'],
  },
  {
    label: 'Blog',
    href: '/blog',
    icon: 'FileText',
    description: 'Technical articles and research insights',
    keywords: ['blog', 'articles', 'writing', 'posts', 'tutorials'],
  },
  {
    label: 'Lab',
    href: '/lab',
    icon: 'FlaskConical',
    description: 'Interactive experiments and demos',
    keywords: ['lab', 'experiments', 'demos', 'algorithms', 'visualizations'],
  },
  {
    label: 'Resume',
    href: '/resume',
    icon: 'FileUser',
    description: 'Interactive resume with PDF download',
    keywords: ['resume', 'cv', 'experience', 'education', 'download'],
  },
  {
    label: 'Gallery',
    href: '/gallery',
    icon: 'Image',
    description: 'Visual gallery — projects, events, certificates',
    keywords: ['gallery', 'photos', 'images', 'screenshots'],
  },
  {
    label: 'Stats',
    href: '/stats',
    icon: 'BarChart3',
    description: 'GitHub, skills, and activity dashboard',
    keywords: ['stats', 'dashboard', 'github', 'charts', 'analytics'],
  },
  {
    label: 'Chat',
    href: '/chat',
    icon: 'MessageSquare',
    description: 'AI assistant — ask about Thufail',
    keywords: ['chat', 'ai', 'assistant', 'gemini', 'ask'],
  },
  {
    label: 'Terminal',
    href: '/terminal',
    icon: 'Terminal',
    description: 'Interactive terminal emulator',
    keywords: ['terminal', 'console', 'cli', 'command', 'shell'],
  },
];

export default navigation;
