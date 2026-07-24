# Modelo de dados

O modelo inicial e relacional e sera implementado em PostgreSQL.

## Agregados principais

- Tenant.
- Usuarios e profissionais.
- Servicos.
- Clientes.
- Agenda e disponibilidade.
- Conversas e mensagens.
- Interacoes de IA.

## Integridade

- Chaves estrangeiras devem preservar relacoes principais.
- Indices por `tenant_id` devem ser usados em tabelas de negocio.
- Unicidade de telefones deve considerar tenant.
- Restricoes contra sobreposicao de compromissos poderao evoluir com recursos avancados do PostgreSQL.

## Transacoes

Criacao e alteracao critica de compromissos devem ser feitas em transacao para reduzir risco de concorrencia.
