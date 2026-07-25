# TASK-004 - Agenda manual e disponibilidade

- ID: TASK-004
- Status: TO DO
- Tipo: FEATURE
- Prioridade: HIGH
- Dependencias: TASK-003
- Responsavel: A definir
- Criada em: 2026-07-25
- Atualizada em: 2026-07-25

## Contexto

O AgendaFlow AI ja possui a base de servicos e profissionais. A proxima capacidade de produto e permitir que um estabelecimento organize agenda, disponibilidade, clientes e compromissos manualmente antes de automatizar o atendimento por WhatsApp e IA.

## Objetivo

Criar o primeiro fluxo de agenda manual com disponibilidade de profissionais, clientes, bloqueios e compromissos visiveis em calendario.

## Valor para o produto

Esta tarefa cria o nucleo operacional do produto: horarios disponiveis, conflitos, clientes e agenda real.

## Escopo incluido

- Cadastro basico de clientes.
- Configuracao de disponibilidade por profissional.
- Bloqueios de agenda.
- Criacao manual de compromissos.
- Listagem de compromissos em calendario.
- Validacao inicial de conflito de horario.
- Uso dos servicos e profissionais criados na TASK-003.

## Fora de escopo

- WhatsApp real.
- IA para agendamento.
- Pagamentos.
- Recorrencia avancada.
- Sincronizacao com Google Calendar ou Outlook.
- Autenticacao real.

## Regras de negocio

- Um compromisso pertence a um tenant.
- Um compromisso deve estar associado a cliente, profissional e servico.
- O horario do compromisso nao pode conflitar com outro compromisso ativo do mesmo profissional.
- Bloqueios de agenda impedem criacao de compromissos no periodo bloqueado.
- A duracao padrao deve vir do servico, com possibilidade de ajuste se documentado.
- Horarios devem respeitar timezone definido para o tenant ou padrao local documentado.

## Requisitos funcionais

- CRUD basico de clientes.
- CRUD ou configuracao inicial de disponibilidade semanal do profissional.
- CRUD de bloqueios de agenda.
- Criacao, listagem, edicao simples e cancelamento de compromissos.
- Visualizacao de agenda por dia, semana ou mes.
- Feedback claro quando houver conflito de horario.

## Requisitos tecnicos

- Criar models, migrations, policies, requests, resources e testes no Laravel.
- Manter isolamento por tenant.
- Expor endpoints REST consistentes com os padroes da TASK-003.
- Adicionar componentes React para agenda, clientes e formularios.
- Usar biblioteca de calendario adequada no frontend se aprovada durante revisao.

## Contratos de API previstos

- `GET /api/customers`
- `POST /api/customers`
- `PATCH /api/customers/{customer}`
- `GET /api/appointments`
- `POST /api/appointments`
- `PATCH /api/appointments/{appointment}`
- `POST /api/appointments/{appointment}/cancel`
- `GET /api/professionals/{professional}/availability`
- `PUT /api/professionals/{professional}/availability`
- `GET /api/schedule-blocks`
- `POST /api/schedule-blocks`
- `DELETE /api/schedule-blocks/{scheduleBlock}`

## Alteracoes de banco previstas

- `customers`
- `professional_availabilities`
- `schedule_blocks`
- `appointments`
- Indices por `tenant_id`, `professional_id`, datas e status.

## Alteracoes de frontend previstas

- Tela de agenda.
- Tela ou painel de clientes.
- Formulario de compromisso.
- Formulario de disponibilidade.
- Estados de carregamento, erro e vazio.

## Seguranca e multi-tenancy

- Todas as consultas devem ser filtradas por tenant.
- Nenhum recurso de outro tenant pode ser lido ou alterado.
- Deve seguir o contexto temporario de tenant ate a TASK-010 substituir por autenticacao real.

## Observabilidade

- Logs de criacao, cancelamento e conflito de compromisso.
- Mensagens de erro padronizadas para conflitos.

## Riscos

- Modelagem de disponibilidade pode ficar complexa rapidamente.
- Calendario no frontend pode exigir dependencia nova.
- Regras de timezone precisam ser simples e explicitas.

## Dependencias tecnicas

- TASK-003 concluida.
- Decisao sobre biblioteca de calendario.
- Decisao sobre modelo inicial de timezone.

## Estrategia de testes

- Testes de API para clientes, disponibilidade, bloqueios e compromissos.
- Testes de conflito por compromisso existente.
- Testes de conflito por bloqueio.
- Testes de isolamento por tenant.
- Testes de build e lint do frontend.

## Criterios de aceite

- Usuario consegue criar cliente, configurar disponibilidade, criar bloqueio e criar compromisso manual.
- Compromisso aparece no calendario.
- Conflitos sao bloqueados.
- Recursos respeitam tenant.
- Documentacao de dominio, API e desenvolvimento e atualizada.

## Definition of Ready

- Revisao humana do escopo concluida.
- Biblioteca de calendario definida ou explicitamente descartada.
- Decisao de timezone documentada.
- Tarefa movida para `docs/backlog/ready/`.
- Status alterado para `READY`.

## Plano sugerido de implementacao

1. Modelar entidades e migrations.
2. Implementar regras de conflito no backend.
3. Criar endpoints e testes.
4. Criar tela de calendario e formularios.
5. Atualizar documentacao.
6. Registrar execucao em `docs/ai-assisted-development/TASK-004.md`.

## Arquivos provaveis

- `apps/api/app/Models/`
- `apps/api/app/Http/Controllers/`
- `apps/api/database/migrations/`
- `apps/api/tests/Feature/`
- `apps/web/src/`
- `docs/domain/`
- `docs/api/`

## Documentacao a atualizar

- `docs/domain/appointment-rules.md`
- `docs/domain/availability-rules.md`
- `docs/database/tables.md`
- `docs/api/public-endpoints.md`
- `docs/ai-assisted-development/TASK-004.md`

## Decisoes pendentes

- Biblioteca de calendario.
- Regra inicial de timezone.
- Granularidade minima de agenda.

## Historico

- 2026-07-25: Tarefa criada em `todo/`.

