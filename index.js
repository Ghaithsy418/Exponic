#!/usr/bin/env node

import { Command } from 'commander';
import { GenerateController } from './commands/generateController.js';

const program = new Command();

program
  .name('exponic')
  .description('A lightning-fast CLI for scaffolding Node.js projects.')
  .version('0.1.0');

const generateCommand = program
  .command('make')
  .description('Generate a new file (e.g., controller, model)');

const generateController = new GenerateController(generateCommand);

generateController.generateBasicController();

program.parse(process.argv);
