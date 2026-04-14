# Registro de Rastreabilidade

## Metadados de Versão
- Versão do Sistema: 1.1
- Autores: Bruno Fraudio e Paola Dos Santos
- Data de atualização: 14/04/2026


## Cadeia oficial
Requisito -> SPEC -> PLAN -> TASK -> Codigo

## Padrao de localizacao da fase PLAN
- PLAN canônico em `plans/`.

## Padrao de localizacao da fase TASK
- TASK canônica em `tasks/`.

## Mapeamento atual
- REQ-001/REQ-002 -> SPEC 001 -> PLAN `plans/001-plan-cadastro-membros-torneios.md` -> T001..T022.
- T001..T004 -> SPEC 002 -> PLAN `plans/002-plan-contratos-e-dados.md` -> S002-T001..S002-T004.
- T005..T008 -> SPEC 003 -> PLAN `plans/003-plan-seguranca-e-observabilidade.md` -> S003-T001..S003-T004.
- T009..T012 -> SPEC 004 -> PLAN `plans/004-plan-gestao-de-membros.md` -> S004-T001..S004-T004.
- T013..T017 -> SPEC 005 -> PLAN `plans/005-plan-torneios-e-relatorios.md` -> S005-T001..S005-T005.
- T018..T022 -> SPEC 006 -> PLAN `plans/006-plan-integracao-e-operacao.md` -> S006-T001..S006-T005.

## Status
- Fase: especificacao, planejamento e inicio de implementacao frontend local.
- Implementacao: iniciada no frontend (prototipo funcional em `prototipo/` e aplicacao React em `frontend/`).
- Backend e banco definitivo: nao iniciados.
- Regra funcional ativa no frontend: campeonato por ADMIN, modalidade obrigatoria e participacao condicionada a equipe com capitao.
- Etapas documentais 1-5: concluidas e registradas em `docs/`.
- Operacao MVP: restrita a stack local.

## Evidencias
- `.specify/memory/constitution.md`
- `specs/001-cadastro-membros-torneios/*`
- `specs/002-contratos-e-dados/*`
- `specs/003-seguranca-e-observabilidade/*`
- `specs/004-gestao-de-membros/*`
- `specs/005-torneios-e-relatorios/*`
- `specs/006-integracao-e-operacao/*`
- `plans/*`
- `docs/governanca-ti/glossario-projeto.md`
- `prototipo/*`
- `frontend/*`
- `frontend/src/App.jsx`
- `docs/contratos-dados/*`
- `docs/seguranca-observabilidade/*`
- `docs/gestao-membros/*`
- `docs/torneios-relatorios/*`
- `docs/integracao-operacao/*`

