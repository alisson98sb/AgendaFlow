# Getting started

## Pre-requisitos

- Docker Desktop com Docker Compose.
- PowerShell no Windows.
- Node.js LTS e Composer sao opcionais no host; os containers instalam as dependencias necessarias.

## Configuracao inicial

Na raiz do repositorio:

```powershell
Copy-Item .env.example .env
```

O `APP_KEY` pode ficar vazio no ambiente Docker local. O entrypoint da API gera uma chave efemera quando a variavel nao estiver definida. Para fixar uma chave local:

```powershell
docker compose run --rm api php artisan key:generate --show
```

Copie o valor para `APP_KEY` no `.env`.

## Inicializacao

```powershell
docker compose up --build
```

Para rodar em segundo plano:

```powershell
docker compose up -d --build
docker compose ps
```

## URLs locais

- Web: `http://localhost:5173`
- API: `http://localhost:8000/api/health`
- Banco: `http://localhost:8000/api/health/database`
- Gateway: `http://localhost:3001/health`
- Gateway chamando API: `http://localhost:3001/health/api`
- Ollama: `http://localhost:11434/api/version`

## Comandos de validacao

```powershell
docker compose config
docker compose build
docker compose up -d
docker compose exec api php artisan test
docker compose exec api php artisan migrate:status
docker compose exec web npm run lint
docker compose exec web npm run build
docker compose exec whatsapp-gateway npm run lint
docker compose exec whatsapp-gateway npm run build
```

Para criar ou atualizar o tenant demo da TASK-003:

```powershell
docker compose exec api php artisan migrate --seed
```

O painel envia `X-Tenant-Slug` usando `VITE_DEVELOPMENT_TENANT_SLUG`, com valor padrao `barbearia-demo`.

## Parada e limpeza

```powershell
docker compose down
docker compose down -v
```

Use `down -v` apenas quando quiser apagar dados locais do PostgreSQL e modelos do Ollama.

## Modelo Ollama

O modelo nao e baixado no build. Para baixar o modelo configurado:

```powershell
docker compose exec ollama ollama pull llama3.2:1b
```
