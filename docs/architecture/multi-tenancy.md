# Multi-tenancy

O sistema sera multiempresa desde o inicio. A estrategia inicial usa `tenant_id` nas entidades de negocio.

## Regras

- Um tenant nunca pode acessar dados de outro tenant.
- Consultas de negocio devem sempre considerar o tenant atual.
- Entidades compartilhadas devem ser evitadas ate que exista necessidade clara.
- Policies devem validar acesso por tenant.
- Actions devem receber contexto de tenant explicitamente ou por um contexto autenticado confiavel.

## Entidades com tenant_id

- User.
- Professional.
- Service.
- Customer.
- BusinessHour.
- ScheduleBlock.
- Appointment.
- Conversation.
- Message.
- AIInteraction.

`ProfessionalService` deriva o tenant pelo profissional e servico relacionados.

## Contexto provisiorio de desenvolvimento

Na TASK-003, o tenant atual e resolvido por `X-Tenant-Slug` ou, em ambiente `local`/`testing`, por `DEVELOPMENT_TENANT_SLUG`.

Esse mecanismo nao usa `tenant_id` do body, nao escolhe o primeiro tenant do banco e nao representa autenticacao real. Ele sera substituido por usuario autenticado associado ao tenant.
