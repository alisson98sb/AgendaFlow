# Troubleshooting

## Permissao no Docker config.json

No Windows, o Docker pode exibir:

```text
Error loading config file: open C:\Users\Alisson\.docker\config.json: Acesso negado.
```

Se os comandos continuam funcionando, trate como aviso local de permissao. Caso bloqueie build ou execucao, abra o Docker Desktop, verifique permissoes da pasta `.docker` do usuario e execute o terminal com permissao adequada.

## Porta 5432 ocupada

O projeto usa `POSTGRES_PORT=5433` por padrao porque `5432` costuma estar ocupada por PostgreSQL local. A comunicacao entre containers continua usando `postgres:5432`.

## Recriar ambiente limpo

Use apenas quando quiser apagar dados locais:

```powershell
docker compose down -v
docker compose up -d --build
```

## Health check unhealthy

Verifique logs e status:

```powershell
docker compose ps
docker compose logs api
docker compose logs web
docker compose logs whatsapp-gateway
docker compose logs nginx
```

## Ollama sem modelo

O container pode estar saudavel mesmo sem modelo baixado. Baixe manualmente:

```powershell
docker compose exec ollama ollama pull llama3.2:1b
```
