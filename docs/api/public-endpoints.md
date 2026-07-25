# Endpoints publicos previstos

Endpoints publicos sao aqueles consumidos pelo painel administrativo autenticado.

## Autenticacao

- `POST /api/login`
- `POST /api/logout`
- `GET /api/me`

## Agenda

- `GET /api/appointments`
- `POST /api/appointments`
- `GET /api/appointments/{appointment}`
- `PATCH /api/appointments/{appointment}`
- `POST /api/appointments/{appointment}/cancel`

## Cadastros

- `GET /api/services`
- `POST /api/services`
- `GET /api/services/{service}`
- `PATCH /api/services/{service}`
- `PATCH /api/services/{service}/status`
- `GET /api/professionals`
- `POST /api/professionals`
- `GET /api/professionals/{professional}`
- `PATCH /api/professionals/{professional}`
- `PATCH /api/professionals/{professional}/status`
- `PUT /api/professionals/{professional}/services`
- `GET /api/customers`
- `GET /api/business-hours`

Listagens de servicos e profissionais aceitam `page`, `per_page`, `search` e `active`. Profissionais tambem aceitam `service_id`.

## Conversas e IA

- `GET /api/conversations`
- `GET /api/conversations/{conversation}`
- `GET /api/ai-interactions`

Esta lista e inicial e devera evoluir junto com as implementacoes.
