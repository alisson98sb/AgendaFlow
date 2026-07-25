# Backlog do AgendaFlow AI

Esta pasta e a fonte detalhada das tarefas do AgendaFlow AI.

## Papel das pastas

- `docs/backlog/`: tarefas detalhadas, status, dependencias, criterios de aceite e escopo.
- `docs/roadmap/`: fases, marcos e direcao macro do produto.
- `docs/ai-assisted-development/`: registro historico das execucoes feitas com apoio de IA.

## Estrutura

- [board.md](board.md): visao consolidada das tarefas.
- [conventions.md](conventions.md): regras de status, movimento e execucao.
- [task-template.md](task-template.md): modelo para novas tarefas.
- [completed/](completed/): tarefas concluidas.
- [ready/](ready/): tarefas revisadas e liberadas para implementacao.
- [todo/](todo/): tarefas planejadas, ainda nao liberadas.
- [blocked/](blocked/): tarefas impedidas.

## Ciclo de vida

O fluxo padrao e:

`BACKLOG -> TO DO -> READY -> IN PROGRESS -> IN REVIEW -> DONE`

Status adicionais permitidos:

- `DRAFT`
- `BLOCKED`
- `CANCELLED`

## Regra obrigatoria para Codex

Codex deve localizar o arquivo da tarefa, ler o conteudo completo e verificar o status antes de implementar.

Codex so pode implementar tarefas com `Status: READY`.

Se a tarefa estiver com `Status: DRAFT`, `BACKLOG`, `TO DO` ou `BLOCKED`, Codex deve parar e informar que a tarefa ainda nao esta liberada para implementacao.

## Processo de movimento

1. Novas tarefas entram em `docs/backlog/todo/` com `Status: TO DO`.
2. Apos revisao humana, a tarefa passa para `Status: READY` e e movida para `docs/backlog/ready/`.
3. Ao iniciar a execucao, a tarefa passa para `Status: IN PROGRESS`.
4. Ao concluir a implementacao, a tarefa passa para `Status: IN REVIEW`.
5. Apos validacao humana, a tarefa passa para `Status: DONE` e e movida para `docs/backlog/completed/`.
6. Se houver impedimento, a tarefa passa para `Status: BLOCKED` e e movida para `docs/backlog/blocked/`.
7. Toda mudanca de status ou pasta deve atualizar o [board](board.md).

