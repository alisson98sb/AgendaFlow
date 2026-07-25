# TASK-008 - Memoria de conversa

- ID: TASK-008
- Status: TO DO
- Tipo: FEATURE
- Prioridade: MEDIUM
- Dependencias: TASK-005, TASK-007
- Responsavel: A definir
- Criada em: 2026-07-25
- Atualizada em: 2026-07-25

## Contexto

O fluxo de agendamento por WhatsApp pode exigir varias mensagens para coletar servico, profissional, data, horario e confirmacao.

## Objetivo

Persistir estado de conversa para permitir continuidade entre mensagens e reduzir repeticao de perguntas.

## Valor para o produto

Memoria de conversa torna o atendimento mais natural e viabiliza jornadas incompletas.

## Escopo incluido

- Estado persistido da conversa.
- Campos faltantes para agendamento.
- Horarios oferecidos e selecionados.
- Expiracao de contexto.
- Retomada de fluxo apos nova mensagem.

## Fora de escopo

- Memoria vetorial.
- Personalizacao avancada.
- Historico analitico completo.
- Treinamento de modelo.

## Regras de negocio

- Memoria pertence a uma conversa e a um tenant.
- Contexto expirado nao deve executar agendamento automaticamente.
- Dados confirmados devem substituir inferencias anteriores.
- Cliente pode mudar de intencao durante o fluxo.

## Requisitos funcionais

- Salvar estado atual da conversa.
- Identificar dados ausentes.
- Reaproveitar dados ja informados.
- Limpar ou expirar contexto.
- Continuar fluxo de agendamento com base no estado.

## Requisitos tecnicos

- Modelar estado de conversa no banco.
- Criar servico de leitura e escrita de contexto.
- Integrar memoria ao classificador e as ferramentas.
- Testar transicoes de estado.

## Contratos de API previstos

- Uso interno no processamento de mensagens.
- Possivel endpoint interno de debug apenas em desenvolvimento, se aprovado.

## Alteracoes de banco previstas

- `conversation_states` ou campos equivalentes em `conversations`.
- Campos JSON para dados coletados, slots oferecidos e expiracao.

## Alteracoes de frontend previstas

- Nenhuma interface obrigatoria.

## Seguranca e multi-tenancy

- Contexto deve ser isolado por tenant.
- Dados sensiveis devem ser minimizados.
- Expiracao deve reduzir retencao desnecessaria.

## Observabilidade

- Mudancas de estado.
- Motivos de expiracao.
- Fluxos reiniciados.

## Riscos

- Estado inconsistente entre mensagens.
- Fluxos antigos causarem acoes erradas.
- Excesso de dados em JSON sem validacao.

## Dependencias tecnicas

- TASK-005 concluida.
- TASK-007 concluida.

## Estrategia de testes

- Testes de criacao e atualizacao de estado.
- Testes de expiracao.
- Testes de troca de intencao.
- Testes de retomada de agendamento.

## Criterios de aceite

- Conversa consegue continuar entre mensagens.
- Dados faltantes sao identificados.
- Contexto expirado nao executa agendamento.
- Estado fica documentado e testado.

## Definition of Ready

- Modelo de estado revisado.
- Politica de expiracao definida.
- Dependencias validadas.
- Status alterado para `READY`.

## Plano sugerido de implementacao

1. Definir estados e transicoes.
2. Modelar persistencia.
3. Integrar ao processamento de mensagens.
4. Adicionar testes de fluxo.
5. Documentar memoria conversacional.

## Arquivos provaveis

- `apps/api/app/Services/`
- `apps/api/database/migrations/`
- `apps/api/tests/Feature/`
- `docs/domain/conversations.md`

## Documentacao a atualizar

- `docs/domain/conversations.md`
- `docs/architecture/ai-agent.md`
- `docs/ai-assisted-development/TASK-008.md`

## Decisoes pendentes

- Tempo de expiracao padrao.
- Formato do estado persistido.

## Historico

- 2026-07-25: Tarefa criada em `todo/`.

