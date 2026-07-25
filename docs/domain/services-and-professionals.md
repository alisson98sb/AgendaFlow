# Servicos e profissionais

## Entidades

`Service` representa um servico agendavel do tenant, com nome, descricao, duracao, preco e status.

`Professional` representa uma pessoa que presta servicos. Nesta fase, `user_id` e opcional e nao existe login de profissional.

`ProfessionalService` relaciona profissionais e servicos, com campos futuros para duracao e preco customizados.

## Regras

- Servicos pertencem a um tenant.
- Nome de servico e unico dentro do tenant.
- Profissionais pertencem a um tenant.
- Um profissional so pode receber servicos do mesmo tenant.
- A combinacao `professional_id + service_id` e unica.
- Exclusao fisica foi omitida nesta etapa; ativacao e desativacao sao o caminho seguro.

## Endpoints

- `GET /api/services`
- `POST /api/services`
- `GET /api/services/{service}`
- `PATCH /api/services/{service}`
- `PATCH /api/services/{service}/status`
- `GET /api/professionals`
- `POST /api/professionals`
- `GET /api/professionals/{professional}`
- `PATCH /api/professionals/{professional}`
- `PATCH /api/professionals/{professional}/status`
- `PUT /api/professionals/{professional}/services`

## Fluxo no painel

O painel possui navegacao para Dashboard, Servicos e Profissionais. As listagens suportam busca, filtro de status, paginacao, loading, erro e estado vazio. Formularios criam e editam registros sem recarregar a pagina.

## Precos e duracoes

Precos usam `decimal(10, 2)`. Duracao usa minutos inteiros positivos entre 5 e 720. O pivot aceita campos customizados, mas a UI inicial sincroniza apenas a lista de servicos.

## Isolamento por tenant

O tenant e resolvido pelo `TenantContext`; requests publicos nao aceitam `tenant_id` no body. Recursos de outro tenant retornam `404`.
