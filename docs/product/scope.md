# Escopo

## Dentro do escopo do produto

- Cadastro de empresas, usuarios, profissionais, servicos e clientes.
- Configuracao de horarios de funcionamento e disponibilidade profissional.
- Criacao, cancelamento, reagendamento e conclusao de compromissos.
- Conversas e mensagens por WhatsApp.
- Interpretacao de linguagem natural com Ollama + Llama.
- Painel administrativo em React.
- Monitoramento de interacoes com IA.
- Isolamento multiempresa por `tenant_id`.

## Fora do escopo desta primeira tarefa

- CRUD completo.
- Autenticacao completa.
- Migrations definitivas.
- Calendario completo.
- Integracao real com WhatsApp.
- Integracao real com Ollama.
- Regras completas de agendamento.
- Telas finais.
- Deploy.
- CI completo.
- Redis, filas e microservicos.

## Entregas esperadas

A primeira entrega funcional deve permitir cadastrar servico, cadastrar profissional, configurar disponibilidade, criar compromisso manualmente, persistir no PostgreSQL e visualizar no calendario React.

A segunda entrega deve permitir o fluxo WhatsApp -> Node -> Laravel -> Node -> WhatsApp com resposta fixa.

A terceira entrega deve permitir um agendamento completo por linguagem natural.
