# TASK-010 - Autenticacao e autorizacao

- ID: TASK-010
- Status: TO DO
- Tipo: FEATURE
- Prioridade: HIGH
- Dependencias: TASK-003
- Responsavel: A definir
- Criada em: 2026-07-25
- Atualizada em: 2026-07-25

## Contexto

O sistema usa contexto temporario de tenant para desenvolvimento. Antes de evoluir para uso real, e necessario substituir esse mecanismo por autenticacao e autorizacao adequadas.

## Objetivo

Implementar login, autenticacao de API e autorizacao por tenant e papel, removendo dependencia do tenant temporario em fluxos protegidos.

## Valor para o produto

Autenticacao e autorizacao tornam o produto seguro para uso por usuarios reais e reduzem risco de vazamento entre tenants.

## Escopo incluido

- Autenticacao com Laravel Sanctum ou alternativa aprovada.
- Login e logout.
- Usuario associado a tenant.
- Policies e middlewares de autorizacao.
- Papeis iniciais.
- Protecao dos endpoints existentes.
- Revisao do tenant de desenvolvimento.

## Fora de escopo

- SSO.
- Recuperacao avancada de senha.
- Billing.
- Convites complexos entre organizacoes.

## Regras de negocio

- Usuario so acessa dados dos tenants permitidos.
- Endpoints internos devem ter protecao separada.
- Papel administrativo pode gerenciar configuracoes do tenant.
- Papel operacional pode executar agenda, conforme definido em revisao.

## Requisitos funcionais

- Realizar login.
- Realizar logout.
- Obter usuario atual.
- Proteger endpoints de servicos, profissionais e agenda.
- Exibir estado autenticado no frontend.

## Requisitos tecnicos

- Configurar autenticacao na API.
- Criar seed seguro para desenvolvimento.
- Atualizar frontend para lidar com sessao.
- Revisar policies existentes.
- Atualizar ADR do tenant temporario.

## Contratos de API previstos

- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

## Alteracoes de banco previstas

- Possiveis tabelas de tokens e papeis.
- Relacionamento entre usuarios e tenants.
- Ajustes nas seeds.

## Alteracoes de frontend previstas

- Tela de login.
- Controle de sessao.
- Interceptor ou cliente HTTP autenticado.
- Estado de erro por sessao expirada.

## Seguranca e multi-tenancy

- Substituir fallback temporario por usuario autenticado.
- Garantir isolamento por tenant em todos os endpoints protegidos.
- Proteger endpoints internos com segredo ou credencial propria.

## Observabilidade

- Logs de login bem-sucedido e falha, sem senha.
- Logs de acesso negado.

## Riscos

- Quebra de fluxos locais existentes.
- Necessidade de migrar testes para usuario autenticado.
- Mistura entre autenticacao de usuario e endpoint interno.

## Dependencias tecnicas

- TASK-003 concluida.
- Revisao das tarefas que ainda dependem de tenant temporario.

## Estrategia de testes

- Testes de login e logout.
- Testes de usuario atual.
- Testes de acesso negado.
- Testes de isolamento por tenant.
- Testes de frontend com sessao autenticada.

## Criterios de aceite

- Endpoints protegidos exigem autenticacao.
- Usuario autenticado acessa apenas dados autorizados.
- Frontend permite login e consumo autenticado da API.
- Documentacao do tenant temporario e atualizada.

## Definition of Ready

- Modelo de papeis revisado.
- Estrategia Sanctum confirmada.
- Politica para endpoints internos definida.
- Status alterado para `READY`.

## Plano sugerido de implementacao

1. Definir modelo de usuarios, tenants e papeis.
2. Implementar autenticacao na API.
3. Atualizar policies e middlewares.
4. Integrar frontend.
5. Atualizar testes e documentacao.

## Arquivos provaveis

- `apps/api/config/`
- `apps/api/app/Http/Controllers/Auth/`
- `apps/api/app/Policies/`
- `apps/api/database/migrations/`
- `apps/web/src/`
- `docs/architecture/security.md`

## Documentacao a atualizar

- `docs/architecture/security.md`
- `docs/architecture/multi-tenancy.md`
- `docs/architecture/development-tenant-context.md`
- `docs/adr/ADR-008-development-tenant-context.md`
- `docs/ai-assisted-development/TASK-010.md`

## Decisoes pendentes

- Papeis iniciais.
- Estrategia final de protecao dos endpoints internos.
- Manter ou remover fallback local apos autenticacao.

## Historico

- 2026-07-25: Tarefa criada em `todo/`.

