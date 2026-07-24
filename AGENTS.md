# Repository Guidelines

## Project Structure & Module Organization

AgendaFlow AI is a monorepo for a WhatsApp-based scheduling platform. Application code lives under `apps/`: `apps/api-scaffold/` is the Laravel 12 API scaffold, `apps/web-scaffold/` is the React + TypeScript + Vite admin scaffold, and `apps/whatsapp-gateway/` is reserved for the Node.js WhatsApp gateway. Product, architecture, API, database, and development guidance lives in `docs/`. Deployment and local service notes belong in `infrastructure/`, with root-level `docker-compose.yml` for shared services.

## Build, Test, and Development Commands

- `cp .env.example .env`: create the root environment file from documented defaults.
- `docker compose up --build`: start the planned local stack from the repository root.
- `cd apps/api-scaffold && composer install`: install Laravel dependencies.
- `cd apps/api-scaffold && composer run dev`: run Laravel, queue worker, logs, and Vite concurrently.
- `cd apps/api-scaffold && composer test`: clear config and run Laravel tests.
- `cd apps/web-scaffold && npm install`: install frontend dependencies.
- `cd apps/web-scaffold && npm run dev`: start the Vite development server.
- `cd apps/web-scaffold && npm run build`: type-check and build the frontend.
- `cd apps/web-scaffold && npm run lint`: run Oxlint.

## Coding Style & Naming Conventions

Use UTF-8, LF line endings, final newlines, and spaces per `.editorconfig`; PHP uses 4-space indentation and other files use 2 spaces. For Laravel, keep controllers small, use Form Requests for validation, API Resources for responses, Policies for authorization, Actions for use cases, and transactions for critical writes. For React, prefer TypeScript, small flow-oriented components, React Hook Form + Zod for forms, TanStack Query for remote data, and React Router for navigation.

## Testing Guidelines

Backend tests live in `apps/api-scaffold/tests/Feature` and `apps/api-scaffold/tests/Unit`; use PHPUnit through `composer test`. Cover domain Actions, endpoint behavior, and overlapping appointment cases. Frontend tests are expected for critical components, forms, and error states as the web app grows. Gateway work should include event normalization, idempotency, and mocked internal API calls.

## Commit & Pull Request Guidelines

Git history has no commits yet, so follow `docs/development/commits.md`: use Conventional Commits such as `feat(api): add appointment creation use case` or `fix(api): prevent overlapping appointments`. Pull requests should follow `.github/pull_request_template.md`, including context, implementation summary, technical decisions, main files, test steps, evidence, risks, pending work, AI usage, and the checklist.

## Security & Configuration Tips

Never commit real credentials. Use `.env.example` for required keys and document new configuration in `docs/development/local-environment.md` or the relevant app README.
