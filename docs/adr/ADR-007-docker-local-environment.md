# ADR-007 - Ambiente Docker local

## Status

Aceita.

## Contexto

A TASK-002 transforma placeholders em aplicacoes reais e precisa de um ambiente local reproduzivel no Windows, com Laravel, React, gateway Node.js, PostgreSQL, Ollama e Nginx.

## Decisao

Usar Docker Compose com seis servicos: `nginx`, `api`, `web`, `whatsapp-gateway`, `postgres` e `ollama`. O Nginx e a entrada principal: `/api/*` segue para Laravel via PHP-FPM e `/*` segue para o Vite. A API chama PostgreSQL e Ollama por nomes de servico Docker. O gateway chama a API por `API_INTERNAL_URL=http://nginx`.

## Consequencias positivas

- Ambiente local sobe com um unico comando.
- PostgreSQL e Ollama ficam isolados em volumes Docker.
- O Nginx ja valida o roteamento esperado entre frontend e API.
- O gateway nao precisa conhecer detalhes de PHP-FPM.

## Consequencias negativas

- Builds locais dependem de rede para baixar imagens e pacotes.
- A imagem local da API inclui dependencias de desenvolvimento para permitir testes.
- O Vite continua sendo servidor de desenvolvimento, nao servidor de producao.

## Alternativas consideradas

- Expor `php artisan serve` diretamente, rejeitado porque a arquitetura pede PHP-FPM + Nginx.
- Servir build estatico do React por Nginx, adiado para evitar complexidade de producao nesta etapa.
- Adicionar Redis, workers e scheduler, rejeitado por falta de caso de uso atual.
