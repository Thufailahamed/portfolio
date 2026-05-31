import type { CommandDefinition } from '@/types';
import navigation from '@/data/navigation';

const cdCommand: CommandDefinition = {
  name: 'cd',
  description: 'Navigate to a page',
  usage: 'cd <page>',
  execute(args: string[]) {
    const target = args[0];
    if (!target) {
      return { output: `\x1b[33mUsage: cd <page>\x1b[0m\n\x1b[90mUse 'ls' to see available pages.\x1b[0m` };
    }

    // Exact match, href match, or keyword match
    const page = navigation.find(
      (n) =>
        n.label.toLowerCase() === target.toLowerCase() ||
        n.href === target ||
        n.href === `/${target}` ||
        n.keywords.some((k) => k.toLowerCase() === target.toLowerCase())
    );

    if (!page) {
      return {
        output: `\x1b[31mPage not found: ${target}\x1b[0m\n\x1b[90mUse 'ls' to see available pages.\x1b[0m`,
        isError: true,
      };
    }

    // Special marker: the Terminal component intercepts this
    return { output: `__NAVIGATE__:${page.href}` };
  },
};

const lsCommand: CommandDefinition = {
  name: 'ls',
  description: 'List all pages',
  execute() {
    const rows = navigation
      .map((n) => {
        const label = `\x1b[37m${n.label.padEnd(12)}\x1b[0m`;
        const href = `\x1b[34m${n.href.padEnd(12)}\x1b[0m`;
        const desc = `\x1b[90m${n.description}\x1b[0m`;
        return `  ${label} ${href} ${desc}`;
      })
      .join('\n');

    return {
      output: `\x1b[34m╭── Pages ──\x1b[0m
${rows}
\x1b[34m╰${'─'.repeat(60)}\x1b[0m
\x1b[90mTip: Use 'cd <page>' to navigate.\x1b[0m`,
    };
  },
};

const runCommand: CommandDefinition = {
  name: 'run',
  description: 'Execute a notebook cell on the home page',
  usage: 'run <cell_number>',
  execute(args: string[]) {
    const target = args[0];
    if (!target || isNaN(Number(target))) {
      return { output: `\x1b[33mUsage: run <cell_number>\x1b[0m\n\x1b[90mExample: run 4\x1b[0m` };
    }
    const cellNum = Number(target);
    if (cellNum < 1 || cellNum > 10) {
      return { output: `\x1b[31mCell number must be between 1 and 10.\x1b[0m`, isError: true };
    }
    return { output: `__RUN_CELL__:${cellNum}` };
  },
};

const themeCommand: CommandDefinition = {
  name: 'theme',
  description: 'Change visual theme of the website',
  usage: 'theme <light|dark>',
  execute(args: string[]) {
    const mode = args[0]?.toLowerCase();
    if (mode !== 'light' && mode !== 'dark') {
      return { output: `\x1b[33mUsage: theme <light|dark>\x1b[0m` };
    }

    if (typeof window !== 'undefined') {
      if (mode === 'light') {
        document.documentElement.classList.add('light');
        window.dispatchEvent(new CustomEvent('themeChanged', { detail: 'light' }));
      } else {
        document.documentElement.classList.remove('light');
        window.dispatchEvent(new CustomEvent('themeChanged', { detail: 'dark' }));
      }
    }

    return { output: `\x1b[32mTheme successfully changed to ${mode} mode.\x1b[0m` };
  },
};

export { cdCommand, lsCommand, runCommand, themeCommand };
