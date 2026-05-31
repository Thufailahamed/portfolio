import type { CommandDefinition } from '@/types';

const neofetchCommand: CommandDefinition = {
  name: 'neofetch',
  description: 'System info about this portfolio',
  execute() {
    return {
      output: `\x1b[34m       ██████\x1b[0m       \x1b[1mvisitor\x1b[0m@\x1b[1mthufail-portfolio\x1b[0m
\x1b[34m     ██      ██\x1b[0m     ─────────────────────────
\x1b[34m    ██  ████  ██\x1b[0m    \x1b[33mOS:\x1b[0m        PortfolioOS 2.0
\x1b[34m    ██  ████  ██\x1b[0m    \x1b[33mHost:\x1b[0m      thufail.dev
\x1b[34m    ██  ████  ██\x1b[0m    \x1b[33mKernel:\x1b[0m    Next.js 16
\x1b[34m     ██      ██\x1b[0m     \x1b[33mShell:\x1b[0m     Notebook Terminal
\x1b[34m       ██████\x1b[0m       \x1b[33mResolution:\x1b[0m ∞×∞
\x1b[34m    ██  ████  ██\x1b[0m    \x1b[33mUI:\x1b[0m        Jupyter Dark
\x1b[34m    ██  ████  ██\x1b[0m    \x1b[33mCPU:\x1b[0m       Thufail Ahamed @ 9.04 CGPA
\x1b[34m     ██      ██\x1b[0m     \x1b[33mMemory:\x1b[0m    250+ DSA Problems Solved
\x1b[34m       ██████\x1b[0m       \x1b[33mUptime:\x1b[0m    Since 2022

\x1b[36m    ▂▃▅▆█▆▅▃▂\x1b[0m     \x1b[31m██\x1b[0m\x1b[32m██\x1b[0m\x1b[33m██\x1b[0m\x1b[34m██\x1b[0m\x1b[35m██\x1b[0m\x1b[36m██\x1b[0m\x1b[37m██\x1b[0m`,
    };
  },
};

export default neofetchCommand;
