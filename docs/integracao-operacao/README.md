# Integracao e Operacao - Etapa 5 (SPEC 006)

## Metadados de Versão
- Versão do Sistema: 1.1
- Autores: Bruno Fraudio e Paola Dos Santos
- Data de atualização: 14/04/2026


## Objetivo
Consolidar artefatos para fechamento operacional do MVP com integracao simplificada e base de evolucao.

## Rastreabilidade
- SPEC: `specs/006-integracao-e-operacao/spec.md`
- PLAN: `plans/006-plan-integracao-e-operacao.md`
- TASKS: `tasks/006-tasks-integracao-e-operacao.md`
- Vinculo matriz: T018, T019, T020, T021, T022.

## Artefatos
- `contrato-integracao-simplificada.md` (S006-T001)
- `suporte-multiplas-equipes.md` (S006-T002)
- `backup-restore-postgresql.md` (S006-T003)
- `checklist-regressao-minima.md` (S006-T004)
- `runbook-rollout-rollback.md` (S006-T005)

## Diretrizes vigentes
- MVP usa adaptador local para integracao externa.
- Cache de leitura em memoria no backend (TTL curto + invalidacao em escrita).
- Sem operacao offline transacional nesta fase.
- Execucao do MVP restrita a stack local (frontend, backend e banco locais).

