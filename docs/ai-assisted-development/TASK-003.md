# TASK-003 - Primeiro fluxo vertical de servicos e profissionais

## Objetivo

Implementar CRUD inicial de servicos e profissionais, relacionamento profissional-servico, isolamento por tenant e telas React.

## Estado inicial

Repo funcional da TASK-002 com Laravel, React, gateway, PostgreSQL, Ollama e Docker saudaveis.

## Plano adotado

Banco e TenantContext, API Laravel, seeders/factories/testes, React, documentacao e validacoes.

## Arquivos criados

- Migrations de `tenants`, `services`, `professionals`, `professional_services`.
- Models `Tenant`, `Service`, `Professional`.
- Actions, Requests, Resources, Controllers e Policies.
- Factories e `DemoTenantSeeder`.
- Testes de tenant, servicos e profissionais.
- Estrutura React de app, components, features e APIs.
- Docs de tenant de desenvolvimento, servicos/profissionais e ADR-008.

## Arquivos alterados

- `README.md`, `.env.example`, `docker-compose.yml`.
- `apps/api/bootstrap/app.php`, `config/app.php`, `routes/api.php`, `DatabaseSeeder.php`, `AppServiceProvider.php`.
- `apps/web/package.json`, `package-lock.json`, `src/main.tsx`, `src/lib/api.ts`.
- Documentos em `docs`.

## Migrations

- `2026_07_24_170000_create_tenants_table.php`
- `2026_07_24_170100_create_services_table.php`
- `2026_07_24_170200_create_professionals_table.php`
- `2026_07_24_170300_create_professional_services_table.php`

## Endpoints

Servicos: `GET`, `POST`, `GET {id}`, `PATCH {id}`, `PATCH {id}/status`.

Profissionais: `GET`, `POST`, `GET {id}`, `PATCH {id}`, `PATCH {id}/status`, `PUT {id}/services`.

## Decisoes de dominio

Exclusao fisica omitida. Ativacao/desativacao e o mecanismo inicial seguro. Precos usam decimal, nao float binario.

## Decisao de tenant de desenvolvimento

`TenantContext` e resolvido por header `X-Tenant-Slug`, com fallback local/testing por `DEVELOPMENT_TENANT_SLUG`. Sem usuario falso.

## Decisoes de front-end

React Router e TanStack Query foram adicionados. Forms usam estado local tipado para evitar infraestrutura extra nesta fase.

## Comandos executados

- `npm install @tanstack/react-query react-router-dom`
- `npm run lint`
- `npm run build`
- `docker compose config`
- `docker compose build api web`
- `docker compose up -d --build`
- `docker compose build api`
- `docker compose up -d api nginx`
- `docker compose exec api php artisan migrate --seed`
- `docker compose exec api php artisan migrate:status`
- `docker compose exec api php artisan test`
- `docker compose exec api ./vendor/bin/pint`
- `docker compose exec api ./vendor/bin/pint --test`
- chamadas HTTP manuais para `GET`, `POST`, `PATCH`, `PATCH /status` e `PUT /services`
- `curl -I http://localhost:5173/services`
- `curl -I http://localhost:5173/professionals`

## Testes executados

- Laravel: `php artisan test` com 24 testes e 66 assertions.
- Laravel Pint: 64 arquivos passaram.
- React: `npm run lint` passou.
- React: `npm run build` passou.
- Docker: `docker compose config`, build, up e ps passaram.
- API externa via Nginx: endpoints de servicos e profissionais validados com `X-Tenant-Slug`.

## Resultados

Fluxo vertical implementado com isolamento por tenant, seed demo e UI administrativa inicial. Todos os containers ficaram saudaveis.

## Problemas encontrados

`TenantContext` precisava ser scoped para middleware e controllers compartilharem a instancia. `migrate:fresh --seed` foi bloqueado por risco de apagar banco local. Apos os testes com `RefreshDatabase`, foi necessario executar `migrate --seed` novamente para recriar o tenant demo no banco local.

## Solucoes aplicadas

`TenantContext` registrado com `$this->app->scoped`. Usado `migrate --seed` como alternativa nao destrutiva.

## Desvios do plano

Nao foi criada infraestrutura de testes front-end. Forms usam estado local em vez de React Hook Form/Zod para manter o escopo enxuto.

## Limitacoes

Sem login, Sanctum, usuarios reais, agenda, disponibilidade, WhatsApp ou IA funcional de dominio.

`migrate:fresh --seed` nao foi executado porque apaga dados locais; usar somente com aprovacao explicita para resetar o volume do PostgreSQL.

## Proximos passos

TASK-004 - Agenda manual e disponibilidade inicial.

## Revisao humana pendente

Aprovar o mecanismo temporario de tenant e decidir quando substituir por autenticacao real.
