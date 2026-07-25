# Workflow Codex

## Gate obrigatorio de backlog

Antes de qualquer implementacao, Codex deve:

1. Localizar o arquivo da tarefa em `docs/backlog/`.
2. Ler o arquivo completo.
3. Verificar se o campo `Status` esta como `READY`.
4. Conferir dependencias, decisoes pendentes, criterios de aceite e escopo.
5. Planejar a implementacao somente dentro do escopo documentado.

Se o status for `DRAFT`, `BACKLOG`, `TO DO` ou `BLOCKED`, Codex deve parar e informar:

`A tarefa ainda nao esta com Status: READY. Nao vou implementar sem revisao humana.`

Durante a execucao, Codex deve atualizar o status para `IN PROGRESS`. Ao finalizar a implementacao, deve atualizar para `IN REVIEW`, registrar a execucao em `docs/ai-assisted-development/` e atualizar `docs/backlog/board.md`. O status `DONE` deve ser usado apos validacao humana.

## Antes da implementacao

1. Ler a documentacao.
2. Analisar o repositorio.
3. Identificar padroes existentes.
4. Explicar o comportamento atual.
5. Propor plano.
6. Listar arquivos que serao alterados.
7. Identificar riscos.
8. Respeitar o escopo.

## Durante a implementacao

1. Trabalhar em tarefas pequenas.
2. Evitar alteracoes fora do escopo.
3. Preservar contratos.
4. Adicionar testes.
5. Atualizar documentacao.
6. Executar validacoes.

## Depois da implementacao

1. Resumir alteracoes.
2. Listar arquivos criados e modificados.
3. Explicar decisoes.
4. Informar testes executados.
5. Informar resultado dos testes.
6. Registrar limitacoes.
7. Registrar proximos passos.
8. Criar documento em `docs/ai-assisted-development`.
