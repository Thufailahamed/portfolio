import type { CommandDefinition } from '@/types';
import personal from '@/data/personal';

const aboutCommand: CommandDefinition = {
  name: 'about',
  description: 'About Thufail Ahamed',
  execute() {
    const art = `\x1b[34m
  ████████╗██╗  ██╗██╗   ██╗██╗  ██╗
  ╚══██╔══╝██║  ██║██║   ██║██║ ██╔╝
     ██║   ███████║██║   ██║█████╔╝
     ██║   ██╔══██║██║   ██║██╔═██╗
     ██║   ██║  ██║╚██████╔╝██║  ██╗
     ╚═╝   ╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═╝\x1b[0m

\x1b[36m  ─────────────────────────────────────────\x1b[0m

\x1b[1m\x1b[37m  ${personal.name}\x1b[0m
\x1b[34m  ${personal.role}\x1b[0m

\x1b[90m  ${'─'.repeat(43)}\x1b[0m

\x1b[37m  ${personal.bio}\x1b[0m

\x1b[36m  ─────────────────────────────────────────\x1b[0m

\x1b[33m  Location:\x1b[0m  ${personal.location}
\x1b[33m  Email:\x1b[0m     ${personal.email}
\x1b[33m  Roles:\x1b[0m     ${personal.roles.join(' | ')}
\x1b[33m  Tagline:\x1b[0m   ${personal.tagline}`;

    return { output: art };
  },
};

export default aboutCommand;
