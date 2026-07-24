# ADR-004 - Gateway Node.js com Baileys

## Status

Aceita.

## Contexto

A integracao WhatsApp exige uma camada especializada para conexao, sessao e eventos do Baileys.

## Decisao

Criar `apps/whatsapp-gateway` em Node.js, preferencialmente TypeScript, usando Baileys.

## Consequencias positivas

- Reaproveitamento do conhecimento do `ged-wpp-agent`.
- Isolamento da integracao WhatsApp.
- Gateway sem regras de negocio.
- Reduz acoplamento do Laravel com detalhes do Baileys.

## Consequencias negativas

- Mais uma aplicacao para operar.
- Requer contrato interno bem documentado.

## Alternativas consideradas

- Integrar Baileys diretamente no Laravel por processo externo improvisado.
- Usar provider oficial de WhatsApp desde o inicio.
