# portfolio-e2e

[![E2E Smoke](https://github.com/CarolBastos/portfolio-e2e/actions/workflows/playwright.yml/badge.svg)](https://github.com/CarolBastos/portfolio-e2e/actions/workflows/playwright.yml)

Testes end-to-end com [Playwright](https://playwright.dev/) para o meu portfólio, [carolbastos.dev.br](https://carolbastos.dev.br).

Este repositório é separado do código do portfólio de propósito: os testes são caixa-preta e conversam com o site publicado apenas pela URL, pelas rotas e pelo que aparece no navegador. Não há importação de código entre os dois projetos.

## O que o MVP cobre

A suíte inicial é um smoke de produção, ou seja, uma checagem rápida dos caminhos críticos para responder se o site está de pé e o básico funciona:

- Home carrega com nome, cargo, chamada para Sobre Mim e cards de projetos
- Links sociais do rodapé apontam para LinkedIn e GitHub
- Menu desktop navega entre Início, Sobre Mim e Fale Comigo
- Menu mobile volta para a home tocando na linha inteira do item, não só no texto
- Página Sobre Mim mostra foto e bio
- Formulário valida campos obrigatórios sem enviar nada
- Envio do formulário com sucesso, com o Formspree interceptado no navegador
- Erro do servidor no formulário, também interceptado, sem email real

Os testes rodam em Chromium desktop e em viewport mobile (Pixel 7), com seletores acessíveis (`getByRole`, `getByLabel`) e os textos esperados centralizados num dicionário por idioma em `e2e/support/textos.ts`, já pensando na internacionalização PT/EN do portfólio.

## Decisões de desenho

**Projetos vêm do Firebase real.** O caminho principal do portfólio usa o SDK do Realtime Database, então mockar só o fallback HTTP não daria um teste determinístico e rápido. Como este é um smoke de produção, o teste lê os projetos públicos de verdade e valida a estrutura do card (título, capa, link seguro), sem depender de títulos exatos que mudam a cada projeto novo. Isso também monitora a integração real.

**Formspree é sempre interceptado.** Com `page.route()`, o POST de envio é respondido pelo próprio teste, com sucesso ou erro, e nenhum email real é enviado. O padrão de URL usa curinga para não publicar o ID do formulário neste repositório.

**Nada de dados reais em fixtures.** Nomes, emails e mensagens dos testes são fictícios.

## Como rodar

Pré-requisitos: Node.js 20 ou mais novo.

```bash
npm ci
npx playwright install chromium
npm run test:smoke
```

Outros comandos:

```bash
npm test            # suíte completa
npm run test:ui     # modo interativo do Playwright
npm run test:headed # navegador visível
npm run test:report # abre o relatório HTML da última execução
npm run typecheck   # confere os tipos TypeScript
```

## Testar outra URL, como um preview

Por padrão, os testes apontam para produção. Para apontar para um preview da Vercel ou para o site rodando localmente:

```bash
BASE_URL=https://url-do-preview.vercel.app npm run test:smoke
```

No GitHub Actions, o workflow aceita a URL alvo no disparo manual (`workflow_dispatch`), além de rodar a cada push e PR neste repositório e diariamente contra produção. Quando um teste quebra, o relatório HTML, screenshots, vídeos e traces ficam salvos como artefato da execução.

## Estrutura

```text
portfolio-e2e/
├── .github/workflows/playwright.yml
├── e2e/
│   ├── home.spec.ts
│   ├── navegacao.spec.ts
│   ├── contato.spec.ts
│   └── support/
│       ├── textos.ts      # textos esperados por idioma
│       └── formspree.ts   # mock do envio do formulário
├── playwright.config.ts
└── package.json
```

## Próximos passos

- Parametrizar os testes por idioma quando a internacionalização PT/EN entrar
- Adicionar Firefox e WebKit
- Testes de acessibilidade com axe
- Regressão visual das páginas principais
- Disparo automático a partir do repositório do portfólio ao gerar preview
