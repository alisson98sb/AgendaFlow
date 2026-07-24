# Intencoes de IA

## Intencoes iniciais

- `GREETING`
- `LIST_SERVICES`
- `FIND_AVAILABLE_SLOTS`
- `CREATE_APPOINTMENT`
- `LIST_APPOINTMENTS`
- `CANCEL_APPOINTMENT`
- `RESCHEDULE_APPOINTMENT`
- `ASK_BUSINESS_INFORMATION`
- `REQUEST_HUMAN`
- `UNKNOWN`

## Ferramentas iniciais

- `list_services`
- `find_professionals`
- `find_available_slots`
- `create_appointment`
- `list_customer_appointments`
- `cancel_appointment`
- `reschedule_appointment`

## Regra central

A IA pode sugerir uma ferramenta e argumentos. O Laravel deve validar permissao, tenant, dados obrigatorios, formato e regras de negocio antes de executar qualquer Action.
