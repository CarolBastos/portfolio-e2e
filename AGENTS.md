# AGENTS.md — portfolio-e2e

Instruções permanentes para agentes de código trabalhando neste
repositório. Skills específicas ficam em `.agents/skills/`; leia a
skill correspondente antes de começar a tarefa.

## O projeto

- Testes end-to-end com Playwright contra o portfólio em produção,
  https://carolbastos.dev.br, em desktop e mobile.
- Repositório público e caixa-preta: sem importação de código do
  portfólio. O contrato é URL pública, rotas e comportamento no
  navegador.
- O smoke roda no GitHub Actions em push, PR, disparo manual e uma
  vez por semana, às segundas 08:17 de Manaus. Ele não bloqueia
  merge no portfólio.

## Comandos

- Instalar: `npm ci`
- Testes: `npm run test:smoke`
- Tipos: `npm run typecheck`
- Relatório: `npm run test:report`

## Fluxo de trabalho (obrigatório)

- Toda mudança vai em branch própria e pull request para `main`.
  Nunca commite direto na `main`.
- A descrição da PR lista o que mudou e por quê, os arquivos alterados
  e como foi verificado.
- Quem faz o merge é a Carol, depois de revisar. O agente não faz
  merge.
- Antes de abrir a PR: `npm run typecheck` passando e, quando a rede
  permitir, `npm run test:smoke` verde.

## Segurança

- Este repositório é público: trate código, histórico, log e artefato
  de CI como visíveis para qualquer pessoa.
- Antes de qualquer mudança, leia `.agents/skills/seguranca-e2e/SKILL.md`
  e siga o checklist dela: nenhum segredo ou dado real, endpoints com
  curinga, artefato de CI mínimo, workflow com permissão mínima e
  actions fixadas por SHA.

## Skills deste repositório

- `.agents/skills/seguranca-e2e/SKILL.md` — regras de segurança do e2e
  público: segredos, dados de teste, artefatos e workflow.
