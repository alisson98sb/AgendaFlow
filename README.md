# AgendaFlow AI

AgendaFlow AI e uma plataforma multiempresa de agendamento por WhatsApp para negocios que trabalham com horarios marcados, como barbearias, clinicas, saloes, consultorios, oficinas, estudios e profissionais autonomos.

O produto recebe mensagens de clientes pelo WhatsApp, interpreta pedidos de agendamento com IA local via Ollama + Llama, valida regras no backend Laravel, cria compromissos no PostgreSQL e apresenta a operacao no painel administrativo React.

## Arquitetura

```text
Nginx
  |-- /api/* -> Laravel API + PHP-FPM
  `-- /*     -> React Admin via Vite

WhatsApp Gateway -> Nginx -> Laravel API
Laravel API -> PostgreSQL
Laravel API -> Ollama
```

Laravel e o nucleo da aplicacao. O gateway WhatsApp e um adaptador tecnico. O painel React consome a API administrativa.

## Como iniciar

Pre-requisitos: Docker Desktop com Docker Compose.

```powershell
Copy-Item .env.example .env
docker compose up --build
```

URLs locais padrao:

- Web: `http://localhost:5173`
- API health: `http://localhost:8000/api/health`
- Database health: `http://localhost:8000/api/health/database`
- Servicos: `http://localhost:5173/services`
- Profissionais: `http://localhost:5173/professionals`
- WhatsApp Gateway: `http://localhost:3001/health`
- Gateway -> API: `http://localhost:3001/health/api`
- Ollama: `http://localhost:11434/api/version`

O PostgreSQL usa a porta externa `5433` por padrao para evitar conflito com instalacoes locais; dentro da rede Docker, a API usa `postgres:5432`.

## Fluxo vertical atual

A TASK-003 adicionou CRUD inicial de servicos e profissionais, vinculo profissional-servico, tenant demo `barbearia-demo`, isolamento por `X-Tenant-Slug` e telas React com React Router e TanStack Query.

O header de tenant e temporario para desenvolvimento local e sera substituido por autenticacao real em tarefa futura.

## Comandos uteis

```powershell
docker compose config
docker compose build
docker compose up -d
docker compose ps
docker compose logs -f
docker compose down
docker compose down -v
```

Tambem ha scripts equivalentes em `package.json`, por exemplo `npm run up`, `npm run down`, `npm run build`, `npm run test` e `npm run lint`.

## Ollama

O container do Ollama inicia sem baixar modelo automaticamente. Para baixar o modelo configurado:

```powershell
docker compose exec ollama ollama pull llama3.2:1b
```

## Documentacao

- [Indice da documentacao](docs/README.md)
- [Getting started](docs/development/getting-started.md)
- [Ambiente local](docs/development/local-environment.md)
- [Troubleshooting](docs/development/troubleshooting.md)
- [Arquitetura geral](docs/architecture/overview.md)
- [Tenant de desenvolvimento](docs/architecture/development-tenant-context.md)
- [Servicos e profissionais](docs/domain/services-and-professionals.md)
- [ADRs](docs/adr/README.md)

## Licenca

Consulte [LICENSE](LICENSE).
