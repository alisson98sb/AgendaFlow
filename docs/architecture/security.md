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
