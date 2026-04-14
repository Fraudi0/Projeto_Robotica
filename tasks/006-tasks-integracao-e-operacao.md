# TASKS - SPEC 006

- S006-T001: Definir interface de integracao externa simplificada.
  - Vinculo: T018.
  - Diretriz aprovada: usar adaptador local no MVP, preservando contrato estavel para futura integracao operacional.
- S006-T002: Preparar suporte minimo para multiplas equipes/modalidades.
  - Vinculo: T019.
- S006-T003: Definir e testar backup/restore do PostgreSQL.
  - Vinculo: T020.
  - Diretriz aprovada: cache de leitura em memoria no backend com TTL curto e invalidacao em escrita.
  - Restricao: sem modo offline transacional no MVP.
- S006-T004: Executar testes de regressao dos fluxos criticos.
  - Vinculo: T021.
- S006-T005: Documentar runbook de rollout/rollback.
  - Vinculo: T022.
