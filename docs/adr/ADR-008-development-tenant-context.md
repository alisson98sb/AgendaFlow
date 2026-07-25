# ADR-008 - Contexto de tenant de desenvolvimento

## Status

Aceita.

## Contexto

A autenticacao completa esta fora da TASK-003, mas o primeiro fluxo vertical ja precisa garantir isolamento por tenant.

## Decisao

Criar `TenantContext` e middleware `ResolveDevelopmentTenant`, resolvendo o tenant por `X-Tenant-Slug` ou fallback local `DEVELOPMENT_TENANT_SLUG`.

## Consequencias positivas

- Permite desenvolver regras multiempresa agora.
- Evita IDs fixos.
- Prepara uma abstracao reaproveitavel pela autenticacao futura.

## Consequencias negativas

- Header de tenant nao e autenticacao.
- Requer cuidado para nao promover o fallback local a producao.

## Riscos

Uso indevido em ambiente publico poderia permitir escolha arbitraria de tenant.

## Alternativas consideradas

- Criar usuario falso invisivel.
- Usar primeiro tenant do banco.
- Adiar multi-tenancy ate a autenticacao.

## Criterios de remocao

Remover quando Sanctum, usuario autenticado e associacao usuario-tenant estiverem implementados.
