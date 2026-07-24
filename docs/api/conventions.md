# Convencoes de API

## Public API

Endpoints consumidos pelo painel React devem usar autenticacao via Sanctum, respostas JSON e autorizacao por Policies.

## Internal API

Endpoints consumidos pelo gateway WhatsApp devem usar token interno e nao devem ser expostos ao navegador.

## Padroes Laravel

- Validacao por Form Requests.
- Respostas por API Resources.
- Controllers pequenos.
- Actions para casos de uso.
- Transacoes em operacoes criticas.

## Erros

Erros devem ser retornados em JSON com codigo HTTP apropriado e mensagem segura para o consumidor. Detalhes internos devem ir para logs.
