# Endpoints internos previstos

Endpoints internos sao consumidos pelo gateway WhatsApp e protegidos por token interno.

## WhatsApp inbound

`POST /internal/whatsapp/events`

Recebe eventos normalizados pelo gateway.

## WhatsApp delivery status

`POST /internal/whatsapp/messages/status`

Previsto para atualizacoes futuras de envio, entrega ou falha.

## Regras

- Exigir `WHATSAPP_API_INTERNAL_TOKEN`.
- Registrar `eventId` e `message.externalId`.
- Aplicar idempotencia.
- Nunca confiar em dados recebidos sem validacao.
