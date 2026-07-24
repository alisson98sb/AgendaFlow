# Regras de compromissos

Um horario sera considerado disponivel quando:

1. a empresa estiver aberta;
2. o profissional trabalhar naquele dia;
3. o profissional estiver habilitado para executar o servico;
4. nao existir bloqueio de agenda;
5. nao existir compromisso conflitante;
6. a duracao completa do servico couber no intervalo;
7. o horario respeitar eventual antecedencia minima;
8. o horario nao estiver no passado;
9. o horario estiver no timezone do tenant.

## Criacao

- A criacao de compromissos deve utilizar transacao.
- A aplicacao deve impedir dois compromissos sobrepostos para o mesmo profissional.
- A disponibilidade deve ser recalculada no momento da confirmacao.
- O horario oferecido anteriormente pela IA nao garante reserva.

## Cancelamento

Cancelamentos devem respeitar regras futuras por tenant e registrar `cancelled_at` e `cancellation_reason`.

## Reagendamento

Reagendamento deve validar o novo horario com as mesmas regras de criacao.
