# Tenant de desenvolvimento

## Objetivo

Permitir o desenvolvimento multiempresa antes da autenticacao completa.

## Por que existe

A TASK-003 precisa isolar servicos e profissionais por tenant, mas login, Sanctum e usuarios reais ainda estao fora do escopo.

## Resolucao

1. Ler `X-Tenant-Slug`.
2. Buscar tenant pelo slug.
3. Validar que o tenant esta ativo.
4. Registrar o tenant no `TenantContext`.

Se o header nao existir em `local` ou `testing`, usar `DEVELOPMENT_TENANT_SLUG`.

## Restricoes

- Nao usar `tenant_id` enviado no body.
- Nao confiar em `tenant_id` do React.
- Nao usar ID fixo.
- Nao escolher o primeiro tenant do banco.
- Nao representar autenticacao real.
- Nao permitir fallback silencioso fora de `local` e `testing`.

## Riscos

O header e conveniente para desenvolvimento, mas nao deve ser considerado seguro para producao. Ele precisa ser removido quando houver usuario autenticado.

## Futuro

O fluxo definitivo deve ser:

```text
usuario autenticado
  -> tenant associado ao usuario
  -> TenantContext
```

## Checklist de remocao

- Sanctum implementado.
- Usuario possui tenant confiavel.
- Middleware de desenvolvimento removido das rotas protegidas.
- Front-end para de enviar `X-Tenant-Slug`.
- Testes de isolamento por usuario adicionados.
