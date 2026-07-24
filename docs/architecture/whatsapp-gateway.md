# Gateway WhatsApp

O gateway WhatsApp e um adaptador tecnico entre WhatsApp e Laravel.

## Responsabilidades

- Conectar ao WhatsApp com Baileys.
- Persistir a sessao do Baileys em diretorio configurado.
- Receber eventos de mensagem.
- Normalizar payloads.
- Enviar eventos ao endpoint interno do Laravel.
- Enviar ao WhatsApp as respostas retornadas pela API.
- Registrar logs tecnicos com Pino.
- Tratar reconexao.
- Reduzir duplicacoes basicas antes do envio ao Laravel.

## Limites

O gateway nao decide regras de agendamento, nao acessa PostgreSQL, nao chama Ollama e nao determina tenant por conta propria alem dos metadados de conexao necessarios.

## Idempotencia

Todo evento enviado ao Laravel deve conter identificador externo (`eventId` e `message.externalId`). O Laravel deve ser capaz de ignorar mensagens ja processadas.
