# Estrategia de testes

## Backend

- Testes de unidade para Actions e regras de dominio.
- Testes de feature para endpoints.
- Testes concorrentes para impedir agendamentos sobrepostos.

## Frontend

- Testes de componentes criticos.
- Testes de formularios e estados de erro.
- Validacao manual assistida por screenshots quando necessario.

## Gateway

- Testes de normalizacao de eventos.
- Testes de idempotencia basica.
- Testes de chamadas ao endpoint interno com mocks.

## IA

- Testes de contrato da resposta estruturada.
- Casos com dados ausentes.
- Casos de intencao desconhecida.
