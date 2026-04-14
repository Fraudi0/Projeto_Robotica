# Memory Map

## Status
- Inicializado em 2026-04-08.
- Estado: ativo.

## Pontos de entrada prioritarios
1. `.specify/memory/constitution.md`
2. `specs/001-cadastro-membros-torneios/spec.md`
3. `plans/001-plan-cadastro-membros-torneios.md`
4. `tasks/001-tasks-cadastro-membros-torneios.md`
5. `specs/README.md`
6. `docs/governanca-ti/registro-rastreabilidade.md`
7. `docs/governanca-ti/matriz-conformidade.md`
8. `docs/governanca-ti/glossario-projeto.md`
9. `plans/README.md`
10. `plans/traceability-plans.md`
11. `tasks/README.md`
12. `README.md`

## Fontes de requisitos
- `docs/requisitos/01-normalizados/REQ-001-historia-operabilidade.md`
- `docs/requisitos/01-normalizados/REQ-002-objetivos-requisitos-iniciais.md`
- `docs/requisitos/02-mapa-mestre/MAPA-MESTRE-conflitos-duvidas.md`

## Regras operacionais carregaveis
- `.copilot/core/rules.md`
- `.copilot/core/operating-model.md`

## Procedimento de carregamento de contexto
1. Ler todos os arquivos em `.copilot/core/`.
2. Ler todos os arquivos em `.copilot/memory/`.
3. Selecionar workflow conforme tipo de tarefa.
4. Executar apenas o que estiver permitido pela SPEC/TASKS.
5. Persistir updates em `decisions-log.md` e `task-log.md`.
