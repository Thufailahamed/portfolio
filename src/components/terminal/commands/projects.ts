import type { CommandDefinition } from '@/types';
import projects from '@/data/projects';

const projectsCommand: CommandDefinition = {
  name: 'projects',
  description: 'List projects or view project details',
  usage: 'projects [number]',
  execute(args: string[]) {
    if (args[0]) {
      const idx = parseInt(args[0], 10) - 1;
      if (isNaN(idx) || idx < 0 || idx >= projects.length) {
        return {
          output: `\x1b[31mInvalid project number. Use 'projects' to list all.\x1b[0m`,
          isError: true,
        };
      }
      const p = projects[idx];
      let out = `\x1b[34m╭${'─'.repeat(55)}\x1b[0m
\x1b[1m\x1b[37m  ${p.title}\x1b[0m
\x1b[34m╰${'─'.repeat(55)}\x1b[0m

\x1b[33m  Category:\x1b[0m  ${p.category}`;
      if (p.client) out += `\n\x1b[33m  Client:\x1b[0m     ${p.client}`;
      if (p.period) out += `\n\x1b[33m  Period:\x1b[0m     ${p.period}`;
      out += `\n
\x1b[37m  ${p.description}\x1b[0m`;

      if (p.longDescription) {
        out += `\n\n\x1b[90m  ${p.longDescription}\x1b[0m`;
      }

      out += `\n\n\x1b[36m  Tech:\x1b[0m ${p.tech.map((t) => `\x1b[37m${t}\x1b[0m`).join(', ')}`;

      if (p.tags.length) {
        out += `\n\x1b[36m  Tags:\x1b[0m ${p.tags.map((t) => `\x1b[90m${t}\x1b[0m`).join(', ')}`;
      }

      if (p.githubUrl) {
        out += `\n\x1b[36m  GitHub:\x1b[0m  ${p.githubUrl}`;
      }

      if (p.metrics?.length) {
        out += `\n\n\x1b[32m  Metrics:\x1b[0m`;
        for (const m of p.metrics) {
          out += `\n    • ${m}`;
        }
      }

      return { output: out };
    }

    const header = `\x1b[34m╔══════════════════════════════════════════════════════════╗\x1b[0m
\x1b[34m║\x1b[0m  \x1b[1m\x1b[36mProjects\x1b[0m                                                \x1b[34m║\x1b[0m
\x1b[34m╠══════════════════════════════════════════════════════════╣\x1b[0m`;

    const rows = projects
      .map((p, i) => {
        const num = `\x1b[32m${String(i + 1).padStart(2)}\x1b[0m`;
        const cat = `\x1b[90m[${p.category.padEnd(10)}]\x1b[0m`;
        const title = `\x1b[37m${p.title}\x1b[0m`;
        return `\x1b[34m║\x1b[0m  ${num}. ${cat} ${title}`;
      })
      .join('\n');

    const footer = `\x1b[34m╚══════════════════════════════════════════════════════════╝\x1b[0m
\x1b[90mTip: Type 'projects <number>' for details.\x1b[0m`;

    return { output: `${header}\n${rows}\n${footer}` };
  },
};

export default projectsCommand;
