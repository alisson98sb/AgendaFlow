# Backend Laravel

O backend em Laravel e a fonte da verdade do AgendaFlow AI.

## Responsabilidades

- Aplicar regras de negocio.
- Garantir isolamento por tenant.
- Validar disponibilidade e conflitos.
- Persistir dados transacionais.
- Expor API REST para o painel.
- Expor endpoints internos para o gateway.
- Integrar com Ollama por contrato controlado.
- Registrar interacoes de IA.

## Organizacao esperada

- Controllers pequenos.
- Form Requests para validacao HTTP.
- API Resources para respostas.
- Policies para autorizacao.
- Actions para casos de uso.
- Services apenas quando representarem integracoes ou logica compartilhada real.
- Transacoes em operacoes criticas.

## Estado apos TASK-003

- `TenantContext` resolve o tenant atual por header ou fallback local.
- Servicos e profissionais usam Models, Form Requests, API Resources, Actions e Policies provisiorias de dominio.
- Consultas de negocio filtram por `tenant_id`.
- Vinculo profissional-servico e sincronizado em transacao.

## Regras criticas

A criacao de compromissos deve recalcular disponibilidade no momento da confirmacao, mesmo que um horario tenha sido oferecido anteriormente. Dois compromissos sobrepostos para o mesmo profissional devem ser impedidos.
