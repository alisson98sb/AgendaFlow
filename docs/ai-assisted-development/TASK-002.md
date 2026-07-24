# TASK-002 - Configuracao funcional do ambiente Docker

## Objetivo

Transformar placeholders em aplicacoes reais e entregar um ambiente Docker local funcional para API Laravel, web React, gateway Node.js, PostgreSQL, Ollama e Nginx.

## Estado inicial

O monorepo tinha documentacao, Docker Compose com comandos placeholder e diretorios `apps/api`, `apps/web` e `apps/whatsapp-gateway` sem aplicacoes funcionais. Tambem havia scaffolds paralelos em `apps/api-scaffold` e `apps/web-scaffold`.

## Plano adotado

Promover os scaffolds para os caminhos oficiais, criar o gateway em TypeScript, configurar Dockerfiles por app, usar Nginx como entrada local, adicionar health checks reais e atualizar a documentacao central.

## Arquivos criados

- `apps/api/Dockerfile`, `.dockerignore`, `docker/entrypoint.sh`, `routes/api.php`, `config/cors.php`.
- `apps/web/Dockerfile`, `.dockerignore`, `eslint.config.js`, `src/lib/api.ts`.
- `apps/whatsapp-gateway/*` com Express, Pino, TypeScript, ESLint e testes.
- `infrastructure/nginx/Dockerfile`, `infrastructure/nginx/default.conf`.
- `package.json` na raiz.
- `docs/development/troubleshooting.md`.
- `docs/adr/ADR-007-docker-local-environment.md`.

## Arquivos alterados

- `docker-compose.yml`, `.env.example`, `README.md`.
- Documentos em `docs/development`, `docs/architecture`, `docs/adr` e `docs/ai-assisted-development`.
- Testes Laravel em `apps/api/tests/Feature/HealthTest.php`.

## Decisoes tecnicas

- PHP 8.4 foi usado porque o `composer.lock` existente exige dependencias Symfony com PHP >= 8.4.1.
- Nginx encaminha `/api/*` para PHP-FPM e `/*` para Vite.
- O gateway usa Express por simplicidade nesta etapa.
- PostgreSQL usa porta externa `5433` por padrao para evitar conflito com PostgreSQL local.
- Ollama nao baixa modelo automaticamente.

## Comandos executados

- `docker compose config`
- `docker compose build`
- `docker compose up -d`
- `docker compose ps`
- `npm install` em `apps/web` e `apps/whatsapp-gateway`
- `npm run lint`, `npm run build`, `npm test`
- `docker compose exec api php artisan test`
- `docker compose exec api php artisan migrate:status`
- chamadas HTTP aos endpoints de health

## Testes executados

- API: `php artisan test`.
- API: `php artisan migrate:status`.
- Web: `npm run lint` e `npm run build`.
- Gateway: `npm run lint`, `npm run build` e `npm test`.
- Compose: `docker compose config`, `build`, `up -d`, `ps`.

## Resultados

Todos os containers obrigatorios ficaram ativos e saudaveis. Os endpoints `/api/health`, `/api/health/database`, `/health` e `/health/api` responderam com sucesso. A API acessou o endpoint interno do Ollama.

## Problemas encontrados

- Docker no sandbox nao tinha permissao para acessar `config.json` e o daemon.
- Porta host `5432` estava ocupada.
- Health checks com `localhost`/`wget` falharam em containers Alpine.
- O lock do Composer exigia PHP 8.4.
- Teste Laravel inicial usava sintaxe Pest sem Pest instalado.

## Solucoes aplicadas

- Comandos Docker foram executados com permissao elevada.
- Porta externa padrao do PostgreSQL mudou para `5433`.
- Health checks passaram a usar `127.0.0.1` ou `node fetch`.
- API passou para `php:8.4-fpm-alpine`.
- Testes Laravel foram convertidos para PHPUnit.

## Desvios do plano

O PostgreSQL nao ficou exposto por padrao em `5432` no host por conflito local. A porta interna Docker continua `5432`.

## Limitacoes

- O Vite e usado como servidor local de desenvolvimento.
- A imagem local da API inclui dependencias de desenvolvimento.
- O gateway ainda nao usa Baileys.
- O Ollama nao tem modelo baixado automaticamente.
- `npm audit` do gateway reportou vulnerabilidades transitivas que exigem avaliacao separada antes de aplicar correcoes com breaking changes.

## Proximos passos

TASK-003 deve iniciar o primeiro fluxo vertical do dominio com tenants, servicos, profissionais, migrations, models, API, seed e primeiras telas React.

## Revisao humana pendente

Validar se a porta externa `5433` para PostgreSQL deve permanecer como padrao do projeto e revisar os alertas de auditoria npm do gateway.
