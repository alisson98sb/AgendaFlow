# TASK-005 - Gateway WhatsApp e conversas

- ID: TASK-005
- Status: TO DO
- Tipo: FEATURE
- Prioridade: HIGH
- Dependencias: TASK-004
- Responsavel: A definir
- Criada em: 2026-07-25
- Atualizada em: 2026-07-25

## Contexto

Depois da agenda manual existir, o produto precisa receber mensagens de WhatsApp e registrar conversas para preparar a automacao por IA.

## Objetivo

Integrar o gateway WhatsApp com o backend, normalizar mensagens recebidas e persistir conversas e mensagens.

## Valor para o produto

Esta tarefa conecta o canal principal de atendimento ao dominio de agenda.

## Escopo incluido

- Integracao inicial com Baileys.
- Exibicao ou registro de QR Code para pareamento.
- Normalizacao de mensagens recebidas.
- Endpoint interno Laravel para receber eventos do gateway.
- Persistencia de conversas e mensagens.
- Resposta fixa inicial para validar o ciclo.
- Idempotencia basica por identificador de mensagem.

## Fora de escopo

- Classificacao de intencao por IA.
- Agendamento automatico.
- Atendimento multi-instancia avancado.
- Dashboard completo de conversas.

## Regras de negocio

- Uma conversa pertence a um tenant.
- Uma mensagem pertence a uma conversa.
- Mensagens duplicadas nao devem criar registros duplicados.
- Eventos internos do gateway devem ser protegidos por segredo ou mecanismo equivalente.

## Requisitos funcionais

- Receber mensagem do WhatsApp.
- Criar ou localizar conversa.
- Persistir mensagem de entrada.
- Retornar resposta fixa de validacao.
- Registrar erros de processamento.

## Requisitos tecnicos

- Evoluir `apps/whatsapp-gateway` para usar Baileys.
- Criar contrato interno entre gateway e API.
- Criar models e migrations de conversas e mensagens.
- Adicionar testes de contrato no backend e no gateway.

## Contratos de API previstos

- `POST /api/internal/whatsapp/messages`
- Payload normalizado com tenant, telefone, mensagem, timestamp e id externo.

## Alteracoes de banco previstas

- `conversations`
- `conversation_messages`
- Indices por tenant, telefone, status e identificador externo.

## Alteracoes de frontend previstas

- Nenhuma interface obrigatoria nesta tarefa, exceto se a revisao humana decidir incluir painel simples de leitura.

## Seguranca e multi-tenancy

- Endpoint interno nao deve ser publico sem protecao.
- Mensagens devem ser isoladas por tenant.
- Segredos devem vir de variaveis de ambiente.

## Observabilidade

- Logs estruturados no gateway.
- Logs de recebimento e falha na API.
- Correlation id entre gateway e API, se viavel.

## Riscos

- Baileys pode exigir ajustes de persistencia de sessao.
- Eventos duplicados podem ocorrer.
- Reconexao pode aumentar complexidade.

## Dependencias tecnicas

- TASK-004 concluida.
- Decisao sobre estrategia de armazenamento de sessao Baileys.

## Estrategia de testes

- Testes unitarios de normalizacao no gateway.
- Testes de endpoint interno na API.
- Testes de idempotencia.
- Testes de contrato do payload.

## Criterios de aceite

- Gateway recebe mensagem e envia evento normalizado para API.
- API registra conversa e mensagem.
- Mensagem duplicada nao duplica registro.
- Resposta fixa inicial pode ser enviada.
- Documentacao do contrato WhatsApp e atualizada.

## Definition of Ready

- TASK-004 validada.
- Estrategia de sessao Baileys revisada.
- Contrato interno aprovado.
- Status alterado para `READY`.

## Plano sugerido de implementacao

1. Definir contrato interno.
2. Implementar persistencia de conversas na API.
3. Integrar Baileys no gateway.
4. Adicionar idempotencia.
5. Documentar operacao local.

## Arquivos provaveis

- `apps/whatsapp-gateway/src/`
- `apps/api/app/Models/`
- `apps/api/app/Http/Controllers/Internal/`
- `apps/api/database/migrations/`
- `docs/api/whatsapp-contract.md`

## Documentacao a atualizar

- `docs/domain/conversations.md`
- `docs/api/internal-endpoints.md`
- `docs/api/whatsapp-contract.md`
- `docs/ai-assisted-development/TASK-005.md`

## Decisoes pendentes

- Onde persistir sessao do Baileys.
- Formato final do payload interno.

## Historico

- 2026-07-25: Tarefa criada em `todo/`.

