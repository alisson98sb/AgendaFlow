# Frontend React

O frontend em React e o cliente administrativo do AgendaFlow AI.

## Paginas previstas

- `/login`
- `/dashboard`
- `/calendar`
- `/appointments`
- `/appointments/:id`
- `/customers`
- `/customers/:id`
- `/conversations`
- `/conversations/:id`
- `/professionals`
- `/services`
- `/business-hours`
- `/ai-monitoring`
- `/settings/whatsapp`
- `/settings/company`

## Dashboard

Indicadores futuros:

- agendamentos de hoje;
- agendamentos da semana;
- cancelamentos;
- clientes atendidos pela IA;
- conversas abertas;
- tempo medio de resposta;
- interacoes com IA;
- erros da IA;
- taxa de conversao em agendamento.

## Calendario

O calendario devera permitir visualizacao diaria, semanal e mensal, filtros por profissional e servico, criacao manual de compromisso, criacao de bloqueio e identificacao da origem do compromisso.

## Conversas e IA

O painel deve apresentar historico completo da conversa, cliente, telefone, status, bot ou humano, intencao detectada, ultima ferramenta utilizada e proximos compromissos.

O monitoramento de IA deve exibir mensagem recebida, contexto enviado, modelo, versao do prompt, intencao, ferramenta, argumentos, resposta bruta, duracao, tokens quando disponiveis, sucesso ou erro.

## Estado apos TASK-003

O React possui layout administrativo inicial com rotas para `/dashboard`, `/services` e `/professionals`.

As telas de servicos e profissionais usam React Router, TanStack Query, camada centralizada de API, filtros, paginacao, estados de loading, erro e vazio, alem de forms tipados com estado local.

O header temporario `X-Tenant-Slug` e enviado pela camada `src/lib/api.ts` usando `VITE_DEVELOPMENT_TENANT_SLUG`.
