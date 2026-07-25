# TASK-009 - Dashboard de monitoramento da IA

- ID: TASK-009
- Status: TO DO
- Tipo: FEATURE
- Prioridade: MEDIUM
- Dependencias: TASK-006, TASK-007
- Responsavel: A definir
- Criada em: 2026-07-25
- Atualizada em: 2026-07-25

## Contexto

Com classificacoes e ferramentas de IA em execucao, operadores precisam visualizar qualidade, erros e resultados.

## Objetivo

Criar dashboard inicial para monitorar interacoes de IA, intencoes, ferramentas, erros e conversao de agendamentos.

## Valor para o produto

Monitoramento permite depurar IA, avaliar confianca e identificar oportunidades de melhoria.

## Escopo incluido

- Listagem de interacoes de IA.
- Filtros por data, status, intencao e conversa.
- Detalhe de uma interacao.
- Exibicao de chamadas de ferramentas.
- Indicadores simples de erro e sucesso.

## Fora de escopo

- BI avancado.
- Alertas em tempo real.
- Exportacao.
- Avaliacao humana detalhada.

## Regras de negocio

- Dados exibidos devem respeitar tenant.
- Informacoes sensiveis devem ser exibidas com cuidado.
- Erros de IA devem ser rastreaveis.

## Requisitos funcionais

- Visualizar volume de interacoes.
- Visualizar taxa de erro.
- Filtrar por intencao.
- Abrir detalhe com prompt, resposta, ferramenta e resultado quando permitido.

## Requisitos tecnicos

- Criar endpoints de leitura para metricas e interacoes.
- Criar tela React de monitoramento.
- Reutilizar dados de `ai_interactions` e `ai_tool_calls`.
- Adicionar testes de API.

## Contratos de API previstos

- `GET /api/ai/interactions`
- `GET /api/ai/interactions/{interaction}`
- `GET /api/ai/metrics`

## Alteracoes de banco previstas

- Preferencialmente nenhuma, usando tabelas criadas em TASK-006 e TASK-007.
- Indices adicionais podem ser avaliados.

## Alteracoes de frontend previstas

- Tela de dashboard de IA.
- Tabela de interacoes.
- Painel de detalhes.
- Filtros.

## Seguranca e multi-tenancy

- Dados filtrados por tenant.
- Futuramente, acesso restrito por papel administrativo.
- Nao expor segredos ou tokens.

## Observabilidade

- A propria tela consome dados de observabilidade da IA.
- Erros de consulta devem ser logados.

## Riscos

- Exposicao excessiva de dados de conversa.
- Consultas lentas sem indices.
- Metricas prematuras induzirem interpretacoes erradas.

## Dependencias tecnicas

- TASK-006 concluida.
- TASK-007 concluida.

## Estrategia de testes

- Testes de endpoints de metricas.
- Testes de filtros.
- Testes de isolamento por tenant.
- Lint e build do frontend.

## Criterios de aceite

- Operador consegue visualizar interacoes e erros.
- Filtros basicos funcionam.
- Detalhe de interacao exibe dados relevantes.
- Dados respeitam tenant.

## Definition of Ready

- Campos de IA disponiveis.
- Escopo de dados sensiveis revisado.
- Dependencias validadas.
- Status alterado para `READY`.

## Plano sugerido de implementacao

1. Definir metricas iniciais.
2. Criar endpoints de consulta.
3. Criar tela de monitoramento.
4. Adicionar filtros e detalhe.
5. Atualizar documentacao.

## Arquivos provaveis

- `apps/api/app/Http/Controllers/`
- `apps/api/tests/Feature/`
- `apps/web/src/`
- `docs/architecture/observability.md`

## Documentacao a atualizar

- `docs/architecture/observability.md`
- `docs/architecture/ai-agent.md`
- `docs/ai-assisted-development/TASK-009.md`

## Decisoes pendentes

- Quais campos podem aparecer no detalhe.
- Metricas minimas da primeira versao.

## Historico

- 2026-07-25: Tarefa criada em `todo/`.

