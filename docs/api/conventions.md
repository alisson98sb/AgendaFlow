# Convencoes de API

## Public API

Endpoints consumidos pelo painel React devem usar autenticacao via Sanctum, respostas JSON e autorizacao por Policies.

Enquanto a autenticacao completa nao existe, endpoints de negocio usam o header de desenvolvimento `X-Tenant-Slug`. Esse header e temporario, centralizado no front-end e documentado em `docs/architecture/development-tenant-context.md`.

## Internal API

Endpoints consumidos pelo gateway WhatsApp devem usar token interno e nao devem ser expostos ao navegador.

## Padroes Laravel

- Validacao por Form Requests.
- Respostas por API Resources.
- Controllers pequenos.
- Actions para casos de uso.
- Transacoes em operacoes criticas.
- JSON publico em `camelCase`.
- Nao retornar `tenant_id` em Resources publicos sem necessidade.

## Erros

Erros devem ser retornados em JSON com codigo HTTP apropriado e mensagem segura para o consumidor. Detalhes internos devem ir para logs.
