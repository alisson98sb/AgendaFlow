# ADR-003 - PostgreSQL

## Status

Aceita.

## Contexto

Agenda e disponibilidade exigem integridade transacional, indices eficientes e possibilidade de evoluir regras contra sobreposicao.

## Decisao

Usar PostgreSQL como banco relacional principal.

## Consequencias positivas

- Preferencia do projeto.
- Integridade transacional.
- Suporte forte a indices e constraints.
- Possibilidade futura de regras avancadas de sobreposicao.

## Consequencias negativas

- Operacao local precisa de container ou instalacao.
- Recursos avancados podem aumentar complexidade se usados cedo demais.

## Alternativas consideradas

- MySQL/MariaDB.
- SQLite para desenvolvimento inicial.
