# BACKLOG-SETUP - Organizacao do backlog

- Status: DONE
- Tipo: DOCUMENTATION
- Data: 2026-07-25

## Objetivo

Organizar o backlog documental do AgendaFlow AI antes da execucao das proximas tarefas.

## Escopo executado

- Criacao de `docs/backlog/`.
- Criacao de board consolidado.
- Criacao de convencoes e template de tarefa.
- Registro das tarefas concluidas TASK-001, TASK-002 e TASK-003.
- Criacao previa das tarefas TASK-004 a TASK-010 com `Status: TO DO`.
- Atualizacao de roadmap, workflow Codex e indices de documentacao.

## Decisoes

- `docs/backlog/` passa a ser a fonte detalhada de tarefas.
- `docs/roadmap/` permanece como visao de fases e marcos.
- `docs/ai-assisted-development/` permanece como log historico de execucoes.
- Codex so pode implementar tarefas com `Status: READY`.
- Nenhuma tarefa futura foi movida para `READY` nesta organizacao.

## Arquivos criados

- `docs/backlog/README.md`
- `docs/backlog/board.md`
- `docs/backlog/conventions.md`
- `docs/backlog/task-template.md`
- `docs/backlog/completed/TASK-001-monorepo-and-documentation.md`
- `docs/backlog/completed/TASK-002-functional-docker-environment.md`
- `docs/backlog/completed/TASK-003-services-and-professionals.md`
- `docs/backlog/todo/TASK-004-manual-scheduling-and-availability.md`
- `docs/backlog/todo/TASK-005-whatsapp-gateway-and-conversations.md`
- `docs/backlog/todo/TASK-006-llama-intent-classification.md`
- `docs/backlog/todo/TASK-007-ai-scheduling-tools.md`
- `docs/backlog/todo/TASK-008-conversation-memory.md`
- `docs/backlog/todo/TASK-009-ai-monitoring-dashboard.md`
- `docs/backlog/todo/TASK-010-authentication-and-authorization.md`

## Arquivos alterados

- `docs/README.md`
- `docs/roadmap/backlog.md`
- `docs/roadmap/milestones.md`
- `docs/development/codex-workflow.md`
- `docs/ai-assisted-development/README.md`

## Validacoes planejadas

- `git diff --check`
- `git status --short`
- Conferencia de arquivos vazios.
- Conferencia de links internos.
- Conferencia de status e dependencias das tarefas.
- Conferencia de IDs duplicados.
- Conferencia entre board e pastas.

## Limitacoes

- Esta tarefa nao implementa funcionalidades de produto.
- TASK-004 permanece em `TO DO` e precisa de revisao humana antes de implementacao.

## Proximo passo

Revisar a documentacao da TASK-004.
