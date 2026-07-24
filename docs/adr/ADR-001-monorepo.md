# ADR-001 - Uso de monorepo

## Status

Aceita.

## Contexto

O produto possui API, painel web, gateway WhatsApp, infraestrutura e documentacao fortemente relacionados.

## Decisao

Usar monorepo com `apps/api`, `apps/web`, `apps/whatsapp-gateway`, `docs` e `infrastructure`.

## Consequencias positivas

- Aplicacoes altamente relacionadas evoluem de forma coordenada.
- Documentacao centralizada.
- Facilidade para Codex entender o produto completo.
- Execucao conjunta por Docker Compose.

## Consequencias negativas

- Repositorio pode crescer bastante.
- Mudancas em areas diferentes exigem disciplina de escopo.

## Alternativas consideradas

- Repositorios separados por aplicacao.
- Monolito unico com frontend acoplado ao Laravel.
