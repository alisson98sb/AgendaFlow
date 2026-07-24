# ADR-002 - Laravel como nucleo

## Status

Aceita.

## Contexto

O sistema precisa centralizar regras de negocio, autorizacao, persistencia, API e integracoes.

## Decisao

Usar Laravel como nucleo da aplicacao.

## Consequencias positivas

- Foco de aprendizado.
- Centralizacao de regras.
- APIs consistentes.
- Autenticacao com Sanctum.
- ORM e migrations.
- Filas, scheduler e testes quando necessario.

## Consequencias negativas

- O backend concentra responsabilidade e precisa de boa organizacao modular.
- Exige disciplina para manter controllers pequenos.

## Alternativas consideradas

- Backend Node.js.
- Backend dividido em microservicos desde o inicio.
