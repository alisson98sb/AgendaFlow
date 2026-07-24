# Aplicacoes

## apps/api

Aplicacao Laravel 12 em PHP 8.4, executada por PHP-FPM atras do Nginx local.

Responsabilidades atuais:

- expor `GET /api/health`;
- expor `GET /api/health/database`;
- conectar ao PostgreSQL;
- ler `OLLAMA_BASE_URL` para integracao futura.

Responsabilidades futuras:

- regras de negocio;
- autenticacao e autorizacao;
- tenants, usuarios, profissionais, servicos, clientes e compromissos;
- conversas e mensagens;
- integracao controlada com Ollama;
- endpoints REST do painel e endpoints internos do gateway.

## apps/web

Aplicacao React + TypeScript + Vite + Tailwind CSS.

Responsabilidades atuais:

- exibir a tela inicial `AgendaFlow AI`;
- mostrar `Ambiente em execucao`;
- consultar o health check da API usando `VITE_API_BASE_URL`;
- exibir `API online` ou `API indisponivel`.

Bibliotecas como React Router, TanStack Query, React Hook Form, Zod e FullCalendar serao adicionadas quando houver fluxo de produto real.

## apps/whatsapp-gateway

Servico Node.js + TypeScript com Express e Pino.

Responsabilidades atuais:

- expor `GET /health`;
- expor `GET /health/api`;
- validar variaveis essenciais;
- registrar logs estruturados;
- desligar de forma graciosa.

Baileys, QR Code, sessao WhatsApp, envio e recebimento de mensagens reais ficam fora desta etapa.
