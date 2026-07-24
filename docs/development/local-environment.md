# Ambiente local

## Servicos

O ambiente local usa Docker Compose com:

- `nginx`: entrada principal para API e web.
- `api`: Laravel 12 em PHP-FPM.
- `web`: React + TypeScript + Vite + Tailwind CSS.
- `whatsapp-gateway`: Node.js + TypeScript + Express + Pino.
- `postgres`: PostgreSQL oficial com volume persistente.
- `ollama`: runtime local para modelos Llama.

## Portas

- API via Nginx: `API_PORT`, padrao `8000`.
- Web via Vite: `WEB_PORT`, padrao `5173`.
- Gateway WhatsApp: `WHATSAPP_GATEWAY_PORT`, padrao `3001`.
- PostgreSQL no host: `POSTGRES_PORT`, padrao `5433`.
- Ollama no host: `OLLAMA_PORT`, padrao `11434`.

Dentro da rede Docker, a API usa `postgres:5432` e `http://ollama:11434`. O gateway chama a API por `API_INTERNAL_URL=http://nginx`.

## Variaveis

Variaveis usadas no host:

- `API_PORT`, `WEB_PORT`, `WHATSAPP_GATEWAY_PORT`, `POSTGRES_PORT`, `OLLAMA_PORT`.
- `VITE_API_BASE_URL`, usada pelo browser para chamar a API.
- `CORS_ALLOWED_ORIGINS`, usada pela API para permitir o frontend local.

Variaveis usadas dentro da rede Docker:

- `DB_HOST=postgres`, `DB_PORT=5432`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`.
- `API_INTERNAL_URL=http://nginx`.
- `OLLAMA_BASE_URL=http://ollama:11434`.
- `WHATSAPP_AUTH_DIR=/app/auth`.

Variaveis futuras ou ainda limitadas:

- `WHATSAPP_API_INTERNAL_TOKEN` esta reservado para proteger endpoints internos futuros.
- `WHATSAPP_GATEWAY_API_URL` documenta o endereco interno do gateway para evolucoes.
- `OLLAMA_MODEL` define o modelo a baixar, mas a TASK-002 nao executa inferencia.

## Banco de dados

As migrations rodam automaticamente no entrypoint da API depois que o PostgreSQL fica saudavel. Para conferir:

```powershell
docker compose exec api php artisan migrate:status
```

## CORS

No ambiente local, `CORS_ALLOWED_ORIGINS` permite `http://localhost:5173` e `http://localhost:8000`. Em ambientes futuros, configure origens explicitas em vez de liberar qualquer origem.

## Redis

Redis nao faz parte desta etapa. Filas, workers e scheduler dedicados serao adicionados quando houver casos de uso reais.
