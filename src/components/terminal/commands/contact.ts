import type { CommandDefinition } from '@/types';
import personal from '@/data/personal';

const contactCommand: CommandDefinition = {
  name: 'contact',
  description: 'Show contact information',
  execute() {
    const socials = personal.socials
      .map((s) => `  \x1b[36m${s.label.padEnd(14)}\x1b[0m ${s.href}`)
      .join('\n');

    return {
      output: `\x1b[34m╭── Contact Information ──\x1b[0m

  \x1b[33mName:\x1b[0m      ${personal.nameShort}
  \x1b[33mRole:\x1b[0m      ${personal.role}
  \x1b[33mEmail:\x1b[0m     ${personal.email}
  \x1b[33mLocation:\x1b[0m  ${personal.location}

  \x1b[33mPhones:\x1b[0m
${personal.phones.map((p) => `    ${p}`).join('\n')}

  \x1b[33mSocials:\x1b[0m
${socials}

\x1b[34m╰${'─'.repeat(50)}\x1b[0m`,
    };
  },
};

export default contactCommand;
