Perfeito — vou te entregar um **CLI completo e funcional** para você usar como base do seu `create-gas-project`, já preparado para:

* TypeScript + clasp
* Seleção de features (Boot, libs, repos, etc)
* Reuso do seu template atual
* Build cross-platform (sem `find`)
* Estrutura escalável

---

# 🧱 Estrutura do projeto (CLI)

```
create-gas-project/
├─ package.json
├─ bin/
│  └─ index.js
├─ src/
│  ├─ prompts.js
│  ├─ generator.js
│  ├─ utils.js
├─ templates/
│  ├─ base/
│  ├─ features/
│  │  ├─ boot/
│  │  ├─ repositories/
│  │  ├─ libs/
```

---

# 📦 1. package.json (CLI)

```json
{
  "name": "create-gas-project",
  "version": "1.0.0",
  "bin": {
    "create-gas-project": "./bin/index.js"
  },
  "type": "module",
  "scripts": {
    "start": "node ./bin/index.js"
  },
  "dependencies": {
    "chalk": "^5.3.0",
    "fs-extra": "^11.2.0",
    "inquirer": "^9.2.7",
    "ora": "^8.0.1"
  }
}
```

---

# 🚀 2. Entrada CLI (`bin/index.js`)

```js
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
```

---

# ❓ 3. Prompt interativo (`src/prompts.js`)

```js
import inquirer from 'inquirer';

export async function promptUser() {
  return inquirer.prompt([
    {
      name: 'projectName',
      message: 'Nome do projeto:',
      default: 'gas-project'
    },
    {
      type: 'confirm',
      name: 'useBoot',
      message: 'Usar Boot Framework?',
      default: false
    },
    {
      type: 'confirm',
      name: 'useRepositories',
      message: 'Usar camada de repositórios?',
      default: true
    },
    {
      type: 'confirm',
      name: 'useLibs',
      message: 'Incluir libs utilitárias?',
      default: true
    }
  ]);
}
```

---

# ⚙️ 4. Gerador (`src/generator.js`)

```js
import fs from 'fs-extra';
import path from 'path';
import ora from 'ora';

const TEMPLATE_DIR = path.resolve('templates');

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
```

---

# 🧩 5. Templates

Agora entra o ponto chave: **reusar o seu projeto atual**

---

## 📁 `templates/base/`

Aqui você coloca diretamente:

* seu `tsconfig.json` ✔️
* seu `package.json` ✔️
* seu `.clasp.json` ✔️
* seu `appsscript.json` ✔️
* estrutura `src/`

👉 Ou seja: literalmente copie o que você já tem.

---

## 🔧 Melhor ajuste no seu build (IMPORTANTE)

Substitua seu script atual por algo cross-platform:

```json
"scripts": {
  "clean": "rm -rf dist",
  "build": "npm run clean && tsc && cpy \"src/**/*.html\" dist --parents && cp appsscript.json dist/",
  "push": "npm run build && clasp push"
}
```

👉 E adicione:

```bash
npm install cpy-cli --save-dev
```

---

## 📁 `templates/features/boot/`

Aqui você pode:

* integrar o template do Boot
* OU criar um wrapper mínimo

Exemplo:

```
src/framework/
src/controllers/
```

---

## 📁 `templates/features/repositories/`

Coloque sua base:

```
src/repositories/
  BaseRepository.ts
  Mapper.ts
```

---

## 📁 `templates/features/libs/`

```
src/libs/
  Utils.ts
  DateUtils.ts
```

---

# 🧠 Evoluções futuras (muito recomendado)

## 1. Substituição dinâmica de conteúdo

Exemplo: trocar nome do projeto

```js
await replaceInFile('package.json', '__PROJECT_NAME__', options.projectName);
```

---

## 2. Suporte a `.env`

Para configs de APIs externas

---

## 3. Bundler (nível avançado)

Trocar `tsc` por:

* esbuild → reduz MUITO arquivos
* elimina `filePushOrder`

---

## 4. Presets

```bash
create-gas-project --preset=complex
```

---

# 🚀 Como usar

```bash
npm link
create-gas-project
```

---

# 💡 Resultado final

Você passa a ter:

✔ 1 template único
✔ Configurável
✔ Escalável
✔ Reutilizável
✔ Compatível com seus projetos atuais

---

Se quiser, no próximo passo posso:

* adaptar isso **100% ao seu repositório atual**
* já integrar com Boot corretamente
* ou migrar seu build para **esbuild (vale MUITO a pena no GAS)**
