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