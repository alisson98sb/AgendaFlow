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

- `GET /api/customers`
- `GET /api/professionals`
- `GET /api/services`
- `GET /api/business-hours`

## Conversas e IA

- `GET /api/conversations`
- `GET /api/conversations/{conversation}`
- `GET /api/ai-interactions`

Esta lista e inicial e devera evoluir junto com as implementacoes.
