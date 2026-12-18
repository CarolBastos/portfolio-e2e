---
name: seguranca-e2e
description: Use antes de qualquer mudança neste repositório público de testes e2e, ao mexer em workflow, artefatos, mocks, BASE_URL ou dados de teste.
---

# Segurança do e2e público

Este repositório é público e testa um site em produção. Tudo que entra
aqui, código, histórico, log e artefato de CI, deve ser tratado como
visível para qualquer pessoa. O teste só lê páginas públicas; ele nunca
pode virar um caminho de escrita ou de vazamento contra o portfólio.

## Nunca entra neste repositório

- Segredo de qualquer tipo: token, chave de API, senha, cookie,
  `storageState`, arquivo HAR ou conta real de teste com credencial.
- Dado pessoal ou financeiro real, em teste, mock, fixture, screenshot
  ou descrição de PR. Dados de teste são fictícios, ex.:
  `teste@example.com`.
- Identificador de serviço de terceiro: endpoints são interceptados
  com curinga, ex.: `https://formspree.io/f/**`, nunca com o ID real
  do formulário. A URL do banco de dados do portfólio também não
  aparece aqui.
- Email pessoal em código, comentário ou dado de teste.

## Testes

- Somente leitura de páginas públicas. Nenhum teste escreve no
  portfólio, no banco ou em serviço de terceiro: envio de formulário
  é sempre interceptado com `page.route()` antes de sair do navegador,
  e o teste confere que houve exatamente um envio interceptado.
- `BASE_URL` só aceita a lista permitida do `playwright.config.ts`:
  produção, preview `*.vercel.app` e `localhost`. URL com credenciais
  ou query string é recusada; nunca cole URL de preview com token de
  bypass, porque ela pararia no relatório público.
- Asserções são estruturais, sem depender de conteúdo exato que possa
  virar inventário do site.

## CI e artefatos

- Artefato de CI é público: qualquer pessoa logada no GitHub baixa.
  Só o relatório HTML sobe, com retenção curta. Trace e vídeo ficam
  desligados no CI porque gravam a rede inteira, com headers e corpos
  de requisição e resposta; localmente continuam disponíveis.
- Workflow sempre com `permissions: contents: read`, sem secrets, sem
  `pull_request_target` e sem interpolar entrada do usuário direto no
  shell; entrada passa por variável de ambiente.
- Actions fixadas pelo SHA completo do commit, com a versão em
  comentário. Atualização chega via Dependabot, em PR revisada.
- Checkout com `persist-credentials: false`: o token não fica salvo
  no runner.

## Se algo vazar

Apagar o arquivo não basta: histórico git e artefato já baixado
continuam existindo. A ordem é revogar e rotacionar a credencial
primeiro, depois limpar o repositório e avaliar reescrever o
histórico. Avise a Carol imediatamente, sem repetir o valor vazado.
