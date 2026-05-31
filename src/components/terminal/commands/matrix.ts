import type { CommandDefinition } from '@/types';

const matrixCommand: CommandDefinition = {
  name: 'matrix',
  description: 'Enter the matrix',
  execute() {
    return {
      output: `\x1b[32m
  Wake up, visitor...
  The Matrix has you...
  Follow the white rabbit.

  ╔════════════════════════════════════════╗
  ║  01001000 01100101 01101100 01101100  ║
  ║  01101111 00100000 01010111 01101111  ║
  ║  01110010 01101100 01100100            ║
  ╚════════════════════════════════════════╝

  Knock, knock, visitor.\x1b[0m`,
    };
  },
};

export default matrixCommand;
