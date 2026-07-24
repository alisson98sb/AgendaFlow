# Observabilidade

## Logs

- Laravel deve registrar erros de negocio, integracoes e operacoes criticas.
- Gateway deve registrar eventos tecnicos, reconexoes e falhas de envio.
- Logs nao devem conter credenciais reais.

## Metricas previstas

- Agendamentos por periodo.
- Cancelamentos.
- Conversas abertas.
- Tempo medio de resposta.
- Interacoes com IA.
- Erros de IA.
- Taxa de conversao em agendamento.

## Auditoria de IA

Toda interacao com IA deve gerar registro em `AIInteraction`, incluindo modelo, versao do prompt, duracao, intencao, ferramenta, sucesso, erro e payloads de requisicao e resposta quando apropriado.
