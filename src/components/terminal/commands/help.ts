import type { CommandDefinition } from '@/types';
import { commandRegistry } from './index';

const helpCommand: CommandDefinition = {
  name: 'help',
  description: 'Show available commands',
  usage: 'help [command]',
  execute(args: string[]) {
    if (args[0]) {
      const cmd = commandRegistry.find(
        (c) => c.name === args[0] || c.aliases?.includes(args[0])
      );
      if (!cmd) {
        return { output: `\x1b[31mCommand not found: ${args[0]}\x1b[0m`, isError: true };
      }
      let out = `\x1b[32m${cmd.name}\x1b[0m  — ${cmd.description}`;
      if (cmd.aliases?.length) {
        out += `\n\x1b[33mAliases:\x1b[0m ${cmd.aliases.join(', ')}`;
      }
      if (cmd.usage) {
        out += `\n\x1b[33mUsage:\x1b[0m ${cmd.usage}`;
      }
      return { output: out };
    }

    const header = `\x1b[32m╔══════════════════════════════════════════════════════════════╗\x1b[0m
\x1b[32m║\x1b[0m  \x1b[1m\x1b[36mAvailable Commands\x1b[0m                                         \x1b[32m║\x1b[0m
\x1b[32m╠══════════════════════════════════════════════════════════════╣\x1b[0m`;

    const rows = commandRegistry
      .map((cmd) => {
        const name = `\x1b[37m${cmd.name.padEnd(14)}\x1b[0m`;
        const desc = `\x1b[90m${cmd.description}\x1b[0m`;
        return `\x1b[32m║\x1b[0m  ${name} ${desc}`;
      })
      .join('\n');

    const footer = `\x1b[32m╚══════════════════════════════════════════════════════════════╝\x1b[0m
\x1b[90mTip: Type 'help <command>' for detailed usage.\x1b[0m`;

    return { output: `${header}\n${rows}\n${footer}` };
  },
};

export default helpCommand;
