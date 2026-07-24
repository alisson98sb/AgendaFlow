# Visao do dominio

O dominio do AgendaFlow AI gira em torno de empresas (`Tenant`) que configuram servicos, profissionais e disponibilidade para criar compromissos com clientes identificados principalmente pelo telefone do WhatsApp.

## Areas principais

- Multi-tenancy.
- Catalogo de servicos.
- Profissionais e disponibilidade.
- Clientes.
- Compromissos.
- Conversas e mensagens.
- Interacoes de IA.

## Invariantes

- Todo dado de negocio deve respeitar o tenant.
- Compromissos nao podem se sobrepor para o mesmo profissional.
- Disponibilidade deve ser recalculada na confirmacao.
- Mensagens recebidas do WhatsApp devem ser idempotentes.
- IA sugere; Laravel valida e executa.
