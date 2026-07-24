# Conversas

Conversas guardam o estado contextual do atendimento por cliente e canal.

## Fluxo contextual

Exemplo:

```text
Cliente: Quero cortar amanha.
Bot: Com qual profissional?
Cliente: Carlos.
Bot: Temos 14h e 16h.
Cliente: 16h.
```

A ultima mensagem nao contem todas as informacoes necessarias. O sistema deve recuperar contexto anterior antes de consultar a IA ou executar ferramentas.

## Contexto previsto

```json
{
  "intent": "CREATE_APPOINTMENT",
  "serviceId": 1,
  "professionalId": 4,
  "date": "2026-07-25",
  "offeredSlots": [
    "2026-07-25T14:00:00-03:00",
    "2026-07-25T16:00:00-03:00"
  ],
  "awaiting": "slot_selection"
}
```

Inicialmente, esse contexto pode ser persistido no PostgreSQL. Redis sera considerado apenas posteriormente.

## Status

- `BOT`: conversa operada pelo agente.
- `HUMAN`: conversa assumida por atendente.
- `CLOSED`: conversa encerrada.
