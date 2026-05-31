import type { CommandDefinition } from '@/types';
import SKILL_DATA from '@/data/skills';

const skillsCommand: CommandDefinition = {
  name: 'skills',
  description: 'List all skills with proficiency',
  usage: 'skills [category]',
  execute(args: string[]) {
    const barWidth = 20;

    const makeBar = (proficiency: number) => {
      const filled = Math.round((proficiency / 100) * barWidth);
      const empty = barWidth - filled;
      return `\x1b[32m${'█'.repeat(filled)}\x1b[90m${'░'.repeat(empty)}\x1b[0m ${proficiency}%`;
    };

    if (args[0]) {
      const category = SKILL_DATA.find(
        (c) => c.category.toLowerCase() === args[0].toLowerCase()
      );
      if (!category) {
        return {
          output: `\x1b[31mCategory not found: ${args[0]}\x1b[0m
\x1b[90mAvailable: ${SKILL_DATA.map((c) => c.category).join(', ')}\x1b[0m`,
          isError: true,
        };
      }

      const header = `\x1b[34m╭── ${category.category} ──\x1b[0m`;
      const rows = category.skills
        .map(
          (s) =>
            `  \x1b[37m${s.name.padEnd(22)}\x1b[0m ${makeBar(s.proficiency)}`
        )
        .join('\n');
      const footer = `\x1b[34m╰${'─'.repeat(60)}\x1b[0m`;
      return { output: `${header}\n${rows}\n${footer}` };
    }

    const sections = SKILL_DATA.map((cat) => {
      const header = `\x1b[34m╭── ${cat.category} ──\x1b[0m`;
      const rows = cat.skills
        .map(
          (s) =>
            `  \x1b[37m${s.name.padEnd(22)}\x1b[0m ${makeBar(s.proficiency)}`
        )
        .join('\n');
      const footer = `\x1b[34m╰${'─'.repeat(60)}\x1b[0m`;
      return `${header}\n${rows}\n${footer}`;
    }).join('\n\n');

    return { output: sections };
  },
};

export default skillsCommand;
