# Convencoes do backlog

## Campos obrigatorios

Toda tarefa deve conter:

- ID
- Titulo
- Status
- Tipo
- Prioridade
- Dependencias
- Contexto
- Objetivo
- Escopo incluido
- Fora de escopo
- Requisitos funcionais
- Requisitos tecnicos
- Criterios de aceite
- Estrategia de testes
- Documentacao a atualizar
- Decisoes pendentes
- Historico

## Status permitidos

- `DRAFT`: rascunho incompleto.
- `BACKLOG`: ideia registrada, ainda nao preparada.
- `TO DO`: tarefa estruturada, aguardando revisao humana.
- `READY`: tarefa revisada e liberada para implementacao.
- `IN PROGRESS`: tarefa em execucao.
- `IN REVIEW`: implementacao concluida, aguardando revisao.
- `BLOCKED`: tarefa impedida.
- `DONE`: tarefa concluida e validada.
- `CANCELLED`: tarefa cancelada.

## Gate obrigatorio de implementacao

Antes de implementar, Codex deve:

1. Localizar o arquivo da tarefa em `docs/backlog/`.
2. Ler o arquivo completo.
3. Confirmar que o status e `READY`.
4. Conferir dependencias, decisoes pendentes e escopo.
5. Planejar a implementacao dentro do escopo documentado.

Se o status nao for `READY`, Codex deve parar com a mensagem:

`A tarefa ainda nao esta com Status: READY. Nao vou implementar sem revisao humana.`

## Relacao entre pastas e status

- `todo/`: tarefas com `Status: TO DO`.
- `ready/`: tarefas com `Status: READY`.
- `blocked/`: tarefas com `Status: BLOCKED`.
- `completed/`: tarefas com `Status: DONE`.

Durante execucao, uma tarefa pode permanecer em `ready/` enquanto estiver com `Status: IN PROGRESS` ou `Status: IN REVIEW`, mas o board deve refletir o status real.

## Atualizacoes obrigatorias

Ao mover ou alterar uma tarefa:

1. Atualizar o campo `Status`.
2. Atualizar o historico da tarefa.
3. Atualizar `docs/backlog/board.md`.
4. Atualizar documentacao relacionada, quando aplicavel.
5. Registrar execucao em `docs/ai-assisted-development/` quando houver implementacao.

