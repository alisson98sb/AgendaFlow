# Contrato WhatsApp Gateway -> Laravel

## Payload inicial

```json
{
  "eventId": "wpp-event-123",
  "connectionId": "connection-1",
  "message": {
    "externalId": "ABC123",
    "from": "5514999999999",
    "to": "5514888888888",
    "type": "text",
    "text": "Quero cortar o cabelo amanha a tarde",
    "timestamp": "2026-07-24T13:40:00Z"
  }
}
```

## Resposta inicial prevista

```json
{
  "messages": [
    {
      "type": "text",
      "text": "Claro! Encontrei horarios as 14h, 15h30 e 17h. Qual voce prefere?"
    }
  ]
}
```

## Fluxo principal

```text
Cliente envia mensagem
  -> Baileys recebe
  -> Gateway normaliza
  -> Gateway envia para endpoint interno Laravel
  -> Laravel identifica tenant
  -> Laravel identifica ou cria cliente
  -> Laravel identifica ou cria conversa
  -> Laravel verifica external_id
  -> Laravel salva mensagem
  -> Laravel recupera contexto
  -> Laravel consulta Llama via Ollama
  -> IA retorna intencao e ferramenta sugerida
  -> Laravel valida argumentos
  -> Laravel executa Action
  -> Laravel gera resposta
  -> Gateway envia resposta pelo WhatsApp
  -> Laravel registra mensagem enviada
```

Qualquer mudanca futura neste contrato deve ser documentada neste arquivo.
