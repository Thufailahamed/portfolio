import type { CommandDefinition } from '@/types';
import personal from '@/data/personal';
import SKILL_DATA from '@/data/skills';
import projects from '@/data/projects';
import experiences from '@/data/experience';
import achievements from '@/data/achievements';
import education from '@/data/education';
import research from '@/data/research';

const clearCommand: CommandDefinition = {
  name: 'clear',
  aliases: ['cls'],
  description: 'Clear the terminal',
  execute() {
    return { output: '' };
  },
};

const dateCommand: CommandDefinition = {
  name: 'date',
  description: 'Show current date and time',
  execute() {
    return {
      output: `\x1b[36m${new Date().toLocaleString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZoneName: 'short',
      })}\x1b[0m`,
    };
  },
};

const echoCommand: CommandDefinition = {
  name: 'echo',
  description: 'Echo arguments',
  usage: 'echo <text>',
  execute(args: string[]) {
    return { output: args.join(' ') || '' };
  },
};

const whoamiCommand: CommandDefinition = {
  name: 'whoami',
  description: 'Show current user',
  execute() {
    return { output: '\x1b[32mvisitor\x1b[0m@\x1b[34mthufail-portfolio\x1b[0m' };
  },
};

const catCommand: CommandDefinition = {
  name: 'cat',
  description: 'Display virtual file contents',
  usage: 'cat <filename>',
  execute(args: string[]) {
    const filename = args[0];
    if (!filename) {
      return {
        output: '\x1b[31mUsage: cat <filename>\x1b[0m',
        isError: true,
      };
    }

    const files: Record<string, () => string> = {
      'about.txt': () => `${personal.nameShort} — ${personal.role}\n\n${personal.bio}`,
      'skills.json': () => JSON.stringify(
        SKILL_DATA.map((c) => ({
          category: c.category,
          skills: c.skills.map((s) => ({ name: s.name, proficiency: s.proficiency })),
        })),
        null,
        2
      ),
      'projects.json': () => JSON.stringify(
        projects.map((p) => ({
          title: p.title,
          category: p.category,
          tech: p.tech,
          description: p.description,
        })),
        null,
        2
      ),
      'resume.txt': () => {
        const exp = experiences.map((e) => `${e.title} @ ${e.company} (${e.period})`).join('\n');
        return `${personal.nameShort}\n${personal.role}\n\nExperience:\n${exp}`;
      },
      'contact.txt': () =>
        `${personal.email}\n${personal.location}\n${personal.socials.map((s) => `${s.label}: ${s.href}`).join('\n')}`,
      'achievements.json': () => JSON.stringify(achievements, null, 2),
      'education.json': () => JSON.stringify(education, null, 2),
      'research.json': () => JSON.stringify(research, null, 2),
    };

    const fn = files[filename];
    if (!fn) {
      return {
        output: `\x1b[31mcat: ${filename}: No such file\x1b[0m\n\x1b[90mAvailable: ${Object.keys(files).join(', ')}\x1b[0m`,
        isError: true,
      };
    }

    return { output: fn() };
  },
};

export {
  clearCommand,
  dateCommand,
  echoCommand,
  whoamiCommand,
  catCommand,
};
