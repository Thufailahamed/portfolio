import type { MentorshipApp, MentorshipStat } from '@/types';

const mentorshipStats: MentorshipStat[] = [
  { value: 10, label: 'Apps Mentored', color: '#4e9af1' },
  { value: 5, label: 'Teams Guided', color: '#00d4aa' },
  { value: 4, label: 'Teams in Finals', color: '#f5a623', suffix: '/5' },
  { value: 12, label: 'Global Finalists', color: '#ce9178' },
];

const mentorshipApps: MentorshipApp[] = [
  { name: 'POP by Kwelio', domain: 'fintech', color: '#f5a623' },
  { name: 'Lia', domain: 'social', color: '#4e9af1' },
  { name: 'KAZNA', domain: 'fintech', color: '#f5a623' },
  { name: 'Jusoor App', domain: 'social', color: '#4e9af1' },
  { name: 'MediVault', domain: 'healthtech', color: '#00d4aa' },
  { name: 'Nedz', domain: 'fintech', color: '#f5a623' },
  { name: 'RadiRight', domain: 'healthtech', color: '#00d4aa' },
  { name: 'BloodLink', domain: 'healthtech', color: '#00d4aa' },
  { name: 'Tanmi Pay', domain: 'fintech', color: '#f5a623' },
  { name: 'Protected Signals', domain: 'social', color: '#4e9af1' },
];

export { mentorshipStats, mentorshipApps };
