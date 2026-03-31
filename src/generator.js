import fs from 'fs-extra';
import path from 'path';
import ora from 'ora';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const TEMPLATE_DIR = path.resolve(__dirname, '..', 'templates');

export async function generateProject(options) {
  const spinner = ora('Gerando projeto...').start();

  const targetDir = path.resolve(options.projectName);

  if (await fs.pathExists(targetDir)) {
    throw new Error('Diretório já existe');
  }

  // 1. Base
  await fs.copy(
    path.join(TEMPLATE_DIR, 'base'),
    targetDir
  );

  // Normalizar nome do arquivo do clasp (templates não versionam arquivos "dot" tão bem)
  const claspFrom = path.join(targetDir, 'clasp.json');
  const claspTo = path.join(targetDir, '.clasp.json');
  if ((await fs.pathExists(claspFrom)) && !(await fs.pathExists(claspTo))) {
    await fs.move(claspFrom, claspTo);
  }

  // 2. Features
  if (options.useBoot) {
    await copyFeature('boot', targetDir);
  }

  if (options.useRepositories) {
    await copyFeature('repositories', targetDir);
  }

  if (options.useLibs) {
    await copyFeature('libs', targetDir);
  }

  // 3. Atualizar package.json
  const pkgPath = path.join(targetDir, 'package.json');
  const pkg = await fs.readJson(pkgPath);

  pkg.name = options.projectName;

  if (options.useBoot) {
    pkg.dependencies = {
      ...pkg.dependencies,
      'boot-gs': '^1.0.0'
    };
  }

  await fs.writeJson(pkgPath, pkg, { spaces: 2 });

  spinner.succeed('Projeto gerado');
}

async function copyFeature(feature, targetDir) {
  const featurePath = path.join(TEMPLATE_DIR, 'features', feature);

  if (await fs.pathExists(featurePath)) {
    await fs.copy(featurePath, targetDir);
  }
}
