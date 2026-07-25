# TASK-006 - Classificacao de intencoes com Llama

- ID: TASK-006
- Status: TO DO
- Tipo: FEATURE
- Prioridade: HIGH
- Dependencias: TASK-005
- Responsavel: A definir
- Criada em: 2026-07-25
- Atualizada em: 2026-07-25

## Contexto

Com conversas persistidas, o produto precisa interpretar mensagens e identificar intencoes antes de executar ferramentas de agenda.

## Objetivo

Usar Ollama/Llama para classificar intencoes e extrair entidades basicas de mensagens recebidas.

## Valor para o produto

Esta tarefa cria a primeira camada de inteligencia conversacional do AgendaFlow AI.

## Escopo incluido

- Cliente Ollama no backend.
- Prompt versionado para classificacao.
- Contrato JSON de resposta.
- Intencoes iniciais: agendar, remarcar, cancelar, consultar, saudacao, desconhecida.
- Registro de interacoes de IA.
- Tratamento de resposta invalida.

## Fora de escopo

- Execucao de ferramentas de agendamento.
- Memoria longa de conversa.
- Fine-tuning.
- Dashboard completo.

## Regras de negocio

- A IA deve retornar resposta estruturada.
- Falhas de IA nao devem quebrar o recebimento da mensagem.
- Intencoes desconhecidas devem ser tratadas de forma segura.

## Requisitos funcionais

- Classificar mensagem recebida.
- Extrair entidades iniciais como servico, profissional, data e horario quando existirem.
- Registrar prompt, modelo, resposta e latencia.
- Permitir fallback quando o modelo estiver indisponivel.

## Requisitos tecnicos

- Criar servico Laravel para Ollama.
- Configurar host e modelo por variavel de ambiente.
- Validar JSON retornado.
- Criar testes com fake do cliente Ollama.

## Contratos de API previstos

- Uso interno a partir do processamento de mensagens.
- Possivel endpoint interno de diagnostico apenas se aprovado na revisao.

## Alteracoes de banco previstas

- `ai_interactions`
- Campos para provider, model, prompt_version, input, output, status, latency e error.

## Alteracoes de frontend previstas

- Nenhuma interface obrigatoria.

## Seguranca e multi-tenancy

- Interacoes de IA devem pertencer ao tenant.
- Dados sensiveis devem ser minimizados nos logs.

## Observabilidade

- Latencia da chamada de IA.
- Status de sucesso, fallback e erro.
- Versao do prompt usada.

## Riscos

- Respostas nao deterministicas do modelo.
- Modelo local indisponivel.
- JSON invalido ou incompleto.

## Dependencias tecnicas

- TASK-005 concluida.
- Modelo Ollama disponivel manualmente no ambiente local.

## Estrategia de testes

- Testes de classificacao com cliente fake.
- Testes de JSON invalido.
- Testes de fallback.
- Testes de persistencia de `ai_interactions`.

## Criterios de aceite

- Mensagem recebida pode ser classificada por intencao.
- Entidades basicas sao extraidas quando presentes.
- Interacao de IA fica registrada.
- Falha do modelo gera fallback controlado.

## Definition of Ready

- Contrato JSON revisado.
- Prompt inicial aprovado.
- Dependencia TASK-005 validada.
- Status alterado para `READY`.

## Plano sugerido de implementacao

1. Definir prompt e contrato JSON.
2. Implementar cliente Ollama.
3. Persistir interacoes de IA.
4. Integrar classificacao ao processamento de mensagens.
5. Documentar comportamento e falhas.

## Arquivos provaveis

- `apps/api/app/Services/`
- `apps/api/database/migrations/`
- `apps/api/tests/Feature/`
- `docs/prompts/`
- `docs/domain/ai-intents.md`

## Documentacao a atualizar

- `docs/architecture/ai-agent.md`
- `docs/domain/ai-intents.md`
- `docs/prompts/appointment-agent-initial-prompt.md`
- `docs/ai-assisted-development/TASK-006.md`

## Decisoes pendentes

- Modelo Ollama padrao.
- Formato final do JSON.
- Politica de fallback.

## Historico

- 2026-07-25: Tarefa criada em `todo/`.

