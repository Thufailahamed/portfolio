import type { CommandDefinition } from '@/types';
import experiences from '@/data/experience';

const experienceCommand: CommandDefinition = {
  name: 'experience',
  aliases: ['exp'],
  description: 'Show work experience timeline',
  execute() {
    const entries = experiences
      .map((exp, i) => {
        const connector = i === 0 ? '┌' : i === experiences.length - 1 ? '└' : '├';
        const accent = exp.accent || '#4e9af1';
        const colorMap: Record<string, string> = {
          '#00d4aa': '\x1b[36m',
          '#4e9af1': '\x1b[34m',
          '#a855f7': '\x1b[35m',
        };
        const c = colorMap[accent] || '\x1b[34m';

        const header = `${c}${connector}── \x1b[1m${exp.title}\x1b[0m`;
        const company = `│   \x1b[33mCompany:\x1b[0m    ${exp.company}`;
        const location = `│   \x1b[33mLocation:\x1b[0m    ${exp.location}`;
        const period = `│   \x1b[33mPeriod:\x1b[0m      ${exp.period}`;
        const summary = `│   \x1b[37m${exp.summary}\x1b[0m`;
        const bullets = exp.bullets
          .map((b) => `│   \x1b[90m•\x1b[0m ${b}`)
          .join('\n');

        return `${header}\n${company}\n${location}\n${period}\n${summary}\n${bullets}`;
      })
      .join('\n│\n');

    return {
      output: `\x1b[34m╭── Experience Timeline ──\x1b[0m

${entries}

\x1b[34m╰${'─'.repeat(50)}\x1b[0m`,
    };
  },
};

export default experienceCommand;
