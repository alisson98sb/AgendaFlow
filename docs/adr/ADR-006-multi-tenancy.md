# ADR-006 - Multi-tenancy por tenant_id

## Status

Aceita.

## Contexto

O AgendaFlow AI deve atender varias empresas na mesma plataforma com isolamento logico.

## Decisao

Usar `tenant_id` nas entidades de negocio como estrategia inicial de multi-tenancy.

## Consequencias positivas

- Uma aplicacao para varias empresas.
- Isolamento logico simples.
- Menor complexidade operacional inicial.
- Possibilidade de evolucao futura.

## Consequencias negativas

- Todas as consultas precisam ser cuidadosamente filtradas.
- Bugs de autorizacao podem causar vazamento entre tenants se Policies e escopos forem ignorados.

## Alternativas consideradas

- Banco por tenant.
- Schema por tenant.
- Aplicacao separada por empresa.
