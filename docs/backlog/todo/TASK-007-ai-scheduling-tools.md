# TASK-007 - Ferramentas de agendamento por IA

- ID: TASK-007
- Status: TO DO
- Tipo: FEATURE
- Prioridade: HIGH
- Dependencias: TASK-004, TASK-006
- Responsavel: A definir
- Criada em: 2026-07-25
- Atualizada em: 2026-07-25

## Contexto

Apos classificar intencoes, a IA precisa consultar e executar acoes de agenda por meio de ferramentas controladas pelo backend.

## Objetivo

Criar ferramentas internas para listar servicos, listar profissionais, buscar horarios, criar, cancelar e reagendar compromissos.

## Valor para o produto

Esta tarefa transforma entendimento de mensagem em acoes reais na agenda.

## Escopo incluido

- Definicao de contrato de ferramentas.
- Ferramentas de leitura: servicos, profissionais e horarios disponiveis.
- Ferramentas de escrita: criar, cancelar e reagendar compromisso.
- Validacao deterministica no Laravel antes de qualquer alteracao.
- Registro de chamada de ferramenta.

## Fora de escopo

- Memoria conversacional avancada.
- Pagamentos.
- Confirmacao por operador humano.
- Multicanal alem de WhatsApp.

## Regras de negocio

- A IA nunca deve alterar agenda sem passar pelas regras do backend.
- Criacao de compromisso deve respeitar conflitos, bloqueios e disponibilidade.
- Cancelamento e reagendamento devem validar tenant e permissao.

## Requisitos funcionais

- Buscar servicos ativos.
- Buscar profissionais ativos.
- Buscar horarios disponiveis para servico e profissional.
- Criar compromisso a partir de dados suficientes.
- Cancelar ou reagendar compromisso existente.
- Retornar mensagens estruturadas para a camada conversacional.

## Requisitos tecnicos

- Criar camada de tool executor.
- Versionar contratos das ferramentas.
- Persistir chamadas e resultados.
- Testar ferramentas com dados controlados.

## Contratos de API previstos

- Uso interno pelo orquestrador de IA.
- Contratos de entrada e saida documentados por ferramenta.

## Alteracoes de banco previstas

- Possivel `ai_tool_calls`.
- Relacionamento opcional com `ai_interactions` e `conversation_messages`.

## Alteracoes de frontend previstas

- Nenhuma interface obrigatoria.

## Seguranca e multi-tenancy

- Todas as ferramentas devem operar dentro do tenant.
- Escritas devem reutilizar validacoes do dominio.
- Dados retornados para IA devem ser minimizados.

## Observabilidade

- Nome da ferramenta.
- Entrada sanitizada.
- Resultado.
- Latencia.
- Erro, quando houver.

## Riscos

- IA tentar executar ferramenta com dados incompletos.
- Regras de conflito divergirem do fluxo manual.
- Necessidade de confirmacao antes de escrita.

## Dependencias tecnicas

- TASK-004 concluida.
- TASK-006 concluida.
- Contratos de ferramenta revisados.

## Estrategia de testes

- Testes unitarios de cada ferramenta.
- Testes de conflito e disponibilidade.
- Testes de payload invalido.
- Testes de isolamento por tenant.

## Criterios de aceite

- Ferramentas consultam dados reais.
- Ferramentas de escrita respeitam regras da agenda.
- Chamadas ficam registradas.
- Contratos ficam documentados.

## Definition of Ready

- Contratos de ferramentas aprovados.
- Regras de confirmacao definidas.
- Dependencias TASK-004 e TASK-006 validadas.
- Status alterado para `READY`.

## Plano sugerido de implementacao

1. Definir contratos das ferramentas.
2. Implementar ferramentas de leitura.
3. Implementar ferramentas de escrita.
4. Integrar ao fluxo de IA.
5. Testar e documentar.

## Arquivos provaveis

- `apps/api/app/AI/`
- `apps/api/app/Services/`
- `apps/api/tests/Feature/`
- `docs/architecture/ai-agent.md`
- `docs/api/internal-endpoints.md`

## Documentacao a atualizar

- `docs/architecture/ai-agent.md`
- `docs/domain/appointment-rules.md`
- `docs/ai-assisted-development/TASK-007.md`

## Decisoes pendentes

- Se escrita exige confirmacao explicita do cliente.
- Formato de resposta das ferramentas.

## Historico

- 2026-07-25: Tarefa criada em `todo/`.

