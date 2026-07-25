# TASK-002 - Ambiente Docker local funcional

- ID: TASK-002
- Status: DONE
- Tipo: TECH
- Prioridade: HIGH
- Dependencias: TASK-001
- Responsavel: Codex
- Criada em: 2026-07-25
- Atualizada em: 2026-07-25

## Objetivo

Disponibilizar um ambiente local Docker com aplicacoes reais para API, web, gateway WhatsApp, PostgreSQL, Ollama e Nginx.

## Principais entregas

- API Laravel com health checks.
- Web React com Vite e Tailwind CSS.
- Gateway Node.js com Express e Pino.
- Nginx local roteando `/api/*` para Laravel e `/*` para Vite.
- PostgreSQL e Ollama no `docker compose`.
- Documentacao de troubleshooting e ADR do ambiente local.

## Registro detalhado

O registro completo esta em [docs/ai-assisted-development/TASK-002.md](../../ai-assisted-development/TASK-002.md).

## Limitacoes remanescentes

- Baileys, WhatsApp real, QR Code, dominio, autenticacao e IA funcional ficaram fora do escopo.
- Modelo Ollama ainda precisa ser baixado manualmente quando necessario.
- Vulnerabilidades transitivas do gateway foram documentadas para revisao humana.

## Historico

- 2026-07-25: Tarefa registrada no backlog como concluida.

