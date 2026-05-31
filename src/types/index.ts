// ── Portfolio Data Types ─────────────────────────────────────────────────────

export interface PersonalInfo {
  name: string;
  nameShort: string;
  role: string;
  roles: string[];
  tagline: string;
  phrases: string[];
  location: string;
  locationUrl: string;
  email: string;
  phones: string[];
  socials: SocialLink[];
  bio: string;
  resumeUrl?: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string; // lucide icon name
}

// ── Skills ────────────────────────────────────────────────────────────────────

export interface Skill {
  name: string;
  proficiency: number;
  projects: string[];
}

export interface SkillCategory {
  category: string;
  color: string;
  gradientFrom: string;
  gradientTo: string;
  skills: Skill[];
}

// ── Experience ────────────────────────────────────────────────────────────────

export interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  bullets: string[];
  accent: string;
}

// ── Projects ──────────────────────────────────────────────────────────────────

export interface Project {
  slug: string;
  title: string;
  category: 'ai-ml' | 'web' | 'freelance' | 'research';
  client?: string;
  period?: string;
  description: string;
  longDescription?: string;
  bullets: string[];
  tech: string[];
  tags: string[];
  accent: string;
  githubUrl?: string;
  liveUrl?: string;
  metrics?: string[];
  decoration?: string;
}

// ── Achievements ──────────────────────────────────────────────────────────────

export interface Achievement {
  emoji: string;
  title: string;
  subtitle: string;
  color: string;
}

// ── Education ─────────────────────────────────────────────────────────────────

export interface EducationEntry {
  comment: string;
  data: Record<string, string>;
}

// ── Research ──────────────────────────────────────────────────────────────────

export interface ResearchPaper {
  title: string;
  authors: string;
  abstract: string;
  tags: string[];
  status: string;
  url?: string;
}

// ── Mentorship ────────────────────────────────────────────────────────────────

export interface MentorshipApp {
  name: string;
  domain: string;
  color: string;
}

export interface MentorshipStat {
  value: number;
  label: string;
  color: string;
  suffix?: string;
}

// ── Navigation ────────────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  description: string;
  keywords: string[];
}

// ── Blog ──────────────────────────────────────────────────────────────────────

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  readingTime: string;
  coverImage?: string;
}

// ── Lab ───────────────────────────────────────────────────────────────────────

export interface LabExperiment {
  slug: string;
  title: string;
  description: string;
  category: 'algorithms' | 'ai-ml' | 'visualizations';
  tech: string[];
}

// ── Terminal ──────────────────────────────────────────────────────────────────

export interface TerminalHistoryEntry {
  command: string;
  output: string;
  isError?: boolean;
}

export interface CommandResult {
  output: string;
  isError?: boolean;
}

export interface CommandDefinition {
  name: string;
  aliases?: string[];
  description: string;
  usage?: string;
  execute: (args: string[]) => CommandResult;
}

// ── Chat ──────────────────────────────────────────────────────────────────────

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

// ── Stats ─────────────────────────────────────────────────────────────────────

export interface GitHubStats {
  publicRepos: number;
  stars: number;
  followers: number;
  languages: Record<string, number>;
  recentActivity: number;
}

export interface PortfolioStats {
  github: GitHubStats | null;
  totalProjects: number;
  totalSkills: number;
  experienceYears: number;
  certifications: number;
}
