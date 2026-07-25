# Seguranca

## Autenticacao

O painel administrativo devera usar Laravel Sanctum.

## Autorizacao

Autorizacao deve ser implementada com Policies. Regras por papel previstas:

- `ADMIN`: administra tenant, configuracoes e usuarios.
- `ATTENDANT`: opera agenda, clientes e conversas.
- `PROFESSIONAL`: consulta e gerencia itens relacionados a sua agenda conforme permissoes futuras.

## Endpoints internos

Endpoints do gateway WhatsApp devem exigir token interno configurado por `WHATSAPP_API_INTERNAL_TOKEN`. Esse token nao deve ser exposto ao frontend.

## Dados sensiveis

Credenciais reais nao devem ser versionadas. `.env.example` deve conter apenas placeholders.

## Tenant de desenvolvimento

O header `X-Tenant-Slug` e permitido temporariamente para desenvolvimento local. O React nao pode escolher livremente um tenant por formulario; o valor vem de `VITE_DEVELOPMENT_TENANT_SLUG`.

Em ambientes diferentes de `local` e `testing`, o fallback por variavel nao deve funcionar silenciosamente. Endpoints de negocio devem retornar `404` quando um recurso existir em outro tenant.
