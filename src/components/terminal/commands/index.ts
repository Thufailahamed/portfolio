import type { CommandDefinition } from '@/types';
import helpCommand from './help';
import aboutCommand from './about';
import skillsCommand from './skills';
import projectsCommand from './projects';
import experienceCommand from './experience';
import contactCommand from './contact';
import neofetchCommand from './neofetch';
import matrixCommand from './matrix';
import { cdCommand, lsCommand, runCommand, themeCommand } from './navigation';
import {
  clearCommand,
  dateCommand,
  echoCommand,
  whoamiCommand,
  catCommand,
} from './utils';

export const commandRegistry: CommandDefinition[] = [
  helpCommand,
  aboutCommand,
  skillsCommand,
  projectsCommand,
  experienceCommand,
  contactCommand,
  neofetchCommand,
  matrixCommand,
  cdCommand,
  lsCommand,
  runCommand,
  themeCommand,
  clearCommand,
  dateCommand,
  echoCommand,
  whoamiCommand,
  catCommand,
];

export function findCommand(name: string): CommandDefinition | undefined {
  return commandRegistry.find(
    (cmd) => cmd.name === name || cmd.aliases?.includes(name)
  );
}

export function getAutocompleteSuggestions(input: string): string[] {
  const partial = input.toLowerCase().trim();
  if (!partial) return [];
  return commandRegistry
    .filter(
      (cmd) =>
        cmd.name.startsWith(partial) ||
        cmd.aliases?.some((a) => a.startsWith(partial))
    )
    .map((cmd) => cmd.name);
}
