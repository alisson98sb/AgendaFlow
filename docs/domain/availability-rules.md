# Regras de disponibilidade

Disponibilidade nasce da intersecao entre:

- horario de funcionamento da empresa;
- disponibilidade recorrente do profissional;
- servicos que o profissional executa;
- bloqueios de agenda;
- compromissos existentes;
- timezone do tenant.

## Timezone

Toda exibicao e interpretacao de horario deve considerar `Tenant.timezone`. Datas vindas da IA devem ser normalizadas antes da consulta.

## Conflitos

Um conflito existe quando o intervalo solicitado cruza qualquer compromisso ativo do mesmo profissional. Status cancelados nao devem bloquear disponibilidade.

## Antecedencia

Antecedencia minima sera configuravel futuramente. Ate la, a regra minima e nao permitir horario no passado.
