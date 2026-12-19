# 2flex

Aplicação web em Angular com as telas de acesso de usuário (login e cadastro) do projeto 2flex.

> O projeto está em estágio inicial: as telas existem e validam os dados, mas ainda não há integração com um servidor de autenticação.

## Tecnologias

- [Angular](https://angular.io/) 15 e TypeScript
- [Angular Material](https://material.angular.io/) (campos, botões, diálogos e `snackbar`)
- [PrimeNG](https://primeng.org/) e PrimeIcons
- [RxJS](https://rxjs.dev/)
- [Karma](https://karma-runner.github.io) e Jasmine para os testes
- [Firebase Hosting](https://firebase.google.com/docs/hosting) para a publicação

## Pré-requisitos

- [Node.js](https://nodejs.org/) em uma versão compatível com o Angular 15 (14.20, 16.13, 18.10 ou superiores dessas linhas) e o `npm`
- Angular CLI, que já vem como dependência do projeto (`npx ng` ou `npm run ng`)

## Como executar

Na raiz do repositório:

```bash
npm install
npm start
```

A aplicação abre em `http://localhost:4200/` e recarrega sozinha a cada alteração nos arquivos.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm start` | Sobe o servidor de desenvolvimento (`ng serve`) |
| `npm run build` | Gera o build de produção em `dist/2flex` |
| `npm run watch` | Gera o build de desenvolvimento e o refaz a cada alteração |
| `npm test` | Executa os testes unitários com Karma (`ng test`) |

## Telas e rotas

| Rota | Tela |
| --- | --- |
| `/` | Redireciona para `/usuario/login` |
| `/usuario/login` | Login, com nome, CPF e e-mail |
| `/usuario/register` | Cadastro, com nome, CPF e e-mail |
| qualquer outra | Redireciona para `/usuario/login` |

Os formulários validam os campos antes do envio: nome obrigatório, e-mail em formato válido e CPF obrigatório com 14 caracteres (já formatado, como `000.000.000-00`). Os erros aparecem abaixo de cada campo, e os avisos gerais aparecem em um `snackbar`.

## Estrutura do projeto

```text
src/app/
├── app.module.ts, app-routing.module.ts   módulo e rotas principais
├── features/
│   └── usuario/                           módulo de usuário (carregado sob demanda)
│       ├── components/login               tela de login
│       ├── components/register            tela de cadastro
│       └── interface/                     tipos dos formulários
└── shared/
    ├── material-angular/                  módulo do Angular Material, diálogo e snackbar
    ├── prime-ng/                          módulo do PrimeNG
    └── pipes/cpf.pipe.ts                  formatação de CPF
```

- **`features/`** reúne cada área funcional da aplicação em um módulo próprio, carregado só quando a rota é acessada.
- **`shared/`** guarda o que pode ser usado em mais de um módulo: componentes de interface, serviços e `pipes`.

## Publicação

O repositório está configurado para o Firebase Hosting (`firebase.json` e `.firebaserc`), com o conteúdo de `dist/2flex` e todas as rotas redirecionadas para `index.html`. Para publicar:

```bash
npm run build
npx firebase deploy --only hosting
```

É preciso ter acesso ao projeto Firebase configurado em `.firebaserc`.

## Testes

Cada componente, serviço e `pipe` tem o seu arquivo `*.spec.ts` ao lado. Para executar todos:

```bash
npm test
```

Para outros recursos do Angular CLI, como gerar componentes (`ng generate`), consulte a [documentação do Angular CLI](https://angular.io/cli).
