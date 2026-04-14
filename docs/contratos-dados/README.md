# Contratos e Dados - Etapa 1 (SPEC 002)

## Objetivo
Consolidar artefatos de entrada para implementacao, antes de qualquer codigo de produto.

## Rastreabilidade
- SPEC: `specs/002-contratos-e-dados/spec.md`
- PLAN: `plans/002-plan-contratos-e-dados.md`
- TASKS: `tasks/002-tasks-contratos-e-dados.md`
- Vinculo matriz: T001, T002, T003, T004.

## Artefatos
- `openapi-inicial.yaml` (S002-T001)
- `dto-catalogo.md` (S002-T002)
- `dicionario-dados-postgresql.md` (S002-T003)
- `sql/001-schema-init.sql` (S002-T004)
- `sql/001-schema-rollback.sql` (S002-T004)

## Regra obrigatoria
Padrao de erro unificado para APIs: `code`, `message`, `details`.
