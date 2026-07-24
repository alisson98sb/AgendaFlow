# Estrategia de migrations

Migrations devem ser pequenas, revisaveis e alinhadas ao dominio.

## Diretrizes

- Criar tabelas base antes de tabelas dependentes.
- Adicionar indices junto com a tabela quando a necessidade ja estiver clara.
- Usar constraints sempre que expressarem invariantes estaveis.
- Evitar dados reais em seeders.
- Usar seeders de demonstracao apenas quando documentados.

## Evolucao

Migrations definitivas nao fazem parte da TASK-001. A TASK-002 deve scaffoldar Laravel e preparar o ambiente; migrations devem vir quando os primeiros casos de uso forem implementados.
