# Arquitetura geral

O AgendaFlow AI e um monorepo com tres aplicacoes principais:

- `apps/api`: Laravel API, nucleo do sistema.
- `apps/web`: React Admin, cliente administrativo.
- `apps/whatsapp-gateway`: Node.js, adaptador WhatsApp.

No ambiente local, o Nginx e a entrada principal:

```text
Nginx
  |-- /api/* -> Laravel API em PHP-FPM
  `-- /*     -> React Admin via Vite

WhatsApp Gateway -> Nginx -> Laravel API
Laravel API -> PostgreSQL
Laravel API -> Ollama
```

Baileys, autenticacao, dominio de agenda e integracao real com IA ficam fora da TASK-002.

## Principios obrigatorios

1. O Laravel e o nucleo da aplicacao.
2. O gateway WhatsApp e apenas um adaptador de entrada e saida.
3. O React e apenas o cliente administrativo da API.
4. A IA interpreta intencoes, mas nao acessa diretamente o banco.
5. A IA nao cria, cancela ou altera compromissos diretamente.
6. Toda acao sugerida pela IA deve ser validada pelo Laravel.
7. Todas as regras criticas devem permanecer no backend.
8. Controllers devem ser pequenos.
9. Validacao HTTP deve utilizar Form Requests.
10. Respostas da API devem utilizar API Resources.
11. Autorizacao deve utilizar Policies.
12. Casos de uso devem ser organizados em Actions.
13. Operacoes criticas devem utilizar transacoes.
14. O sistema sera multiempresa.
15. Entidades de negocio devem respeitar `tenant_id`.
16. Um tenant nunca pode acessar dados de outro tenant.
17. O sistema deve registrar interacoes com IA.
18. Mensagens do WhatsApp devem ser idempotentes.
19. Nao criar microservicos prematuramente.
20. A arquitetura inicial sera um monolito modular em Laravel, com frontend e gateway separados.
