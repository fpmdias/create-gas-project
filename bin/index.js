#!/usr/bin/env node
import { promptUser } from '../src/prompts.js';
import { generateProject } from '../src/generator.js';
import chalk from 'chalk';

async function main() {
  console.log(chalk.cyan('\n🚀 Create GAS Project\n'));

  const answers = await promptUser();
  await generateProject(answers);

  console.log(chalk.green('\n✅ Projeto criado com sucesso!\n'));
}

main();