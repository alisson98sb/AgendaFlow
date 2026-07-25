# Entidades

## Tenant

Representa uma empresa que utiliza a plataforma.

Campos: `id`, `name`, `slug`, `timezone`, `active`, `created_at`, `updated_at`.

## User

Usuario do painel administrativo.

Campos: `id`, `tenant_id`, `name`, `email`, `password`, `role`, `active`, `created_at`, `updated_at`.

Papeis iniciais: `ADMIN`, `ATTENDANT`, `PROFESSIONAL`.

## Professional

Profissional que presta servicos.

Campos: `id`, `tenant_id`, `user_id`, `name`, `description`, `active`, `created_at`, `updated_at`.

## Service

Servico agendavel.

Campos: `id`, `tenant_id`, `name`, `description`, `duration_minutes`, `price`, `active`, `created_at`, `updated_at`.

## ProfessionalService

Relaciona profissionais e servicos.

Campos: `id`, `professional_id`, `service_id`, `custom_duration_minutes`, `custom_price`, `created_at`, `updated_at`.

Na TASK-003, o relacionamento e sincronizado pela API de profissionais. A combinacao `professional_id + service_id` e unica, e os dois lados devem pertencer ao mesmo tenant.

## Customer

Cliente identificado pelo telefone do WhatsApp.

Campos: `id`, `tenant_id`, `name`, `phone`, `email`, `notes`, `created_at`, `updated_at`.

O telefone deve ser normalizado no padrao internacional, por exemplo `+5514999999999`.

## BusinessHour

Horario padrao de funcionamento da empresa.

Campos: `id`, `tenant_id`, `day_of_week`, `opens_at`, `closes_at`, `active`.

## ProfessionalAvailability

Disponibilidade recorrente de um profissional.

Campos: `id`, `professional_id`, `day_of_week`, `starts_at`, `ends_at`, `active`.

## ScheduleBlock

Bloqueio de agenda.

Campos: `id`, `tenant_id`, `professional_id`, `starts_at`, `ends_at`, `reason`, `created_by`.

## Appointment

Compromisso agendado.

Campos: `id`, `tenant_id`, `customer_id`, `professional_id`, `service_id`, `starts_at`, `ends_at`, `status`, `source`, `notes`, `created_by`, `cancelled_at`, `cancellation_reason`, `created_at`, `updated_at`.

Status iniciais: `PENDING`, `CONFIRMED`, `COMPLETED`, `CANCELLED`, `NO_SHOW`.

Origens: `WHATSAPP`, `DASHBOARD`, `API`.

## Conversation

Conversa de um cliente.

Campos: `id`, `tenant_id`, `customer_id`, `channel`, `status`, `last_message_at`, `assigned_user_id`, `created_at`, `updated_at`.

Status: `BOT`, `HUMAN`, `CLOSED`.

## Message

Mensagem recebida ou enviada.

Campos: `id`, `tenant_id`, `conversation_id`, `external_id`, `direction`, `type`, `content`, `status`, `sent_at`, `received_at`, `created_at`.

Direcoes: `INBOUND`, `OUTBOUND`.

Tipos iniciais: `TEXT`, `SYSTEM`.

Tipos futuros: `IMAGE`, `AUDIO`, `DOCUMENT`.

## AIInteraction

Registro de interacao com a IA.

Campos: `id`, `tenant_id`, `conversation_id`, `message_id`, `model`, `prompt_version`, `input_tokens`, `output_tokens`, `duration_ms`, `intent`, `tool_name`, `success`, `error_message`, `request_payload`, `response_payload`, `created_at`.
