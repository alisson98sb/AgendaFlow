# Tabelas previstas

- `tenants`
- `users`
- `professionals`
- `services`
- `professional_services`
- `customers`
- `business_hours`
- `professional_availabilities`
- `schedule_blocks`
- `appointments`
- `conversations`
- `messages`
- `ai_interactions`

## Indices iniciais esperados

- `tenants.slug`
- `users.tenant_id`
- `users.email`
- `professionals.tenant_id`
- `services.tenant_id`
- `customers.tenant_id, customers.phone`
- `appointments.tenant_id, starts_at`
- `appointments.professional_id, starts_at, ends_at`
- `messages.conversation_id`
- `messages.external_id`
- `ai_interactions.tenant_id, created_at`
