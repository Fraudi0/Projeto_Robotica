# PLAN 004 - Gestao de Membros

## Rastreabilidade
- SPEC origem: `specs/004-gestao-de-membros/spec.md`
- TASKS origem: `tasks/004-tasks-gestao-de-membros.md`
- Vinculo matriz: T009 a T012 da SPEC 001.

## Sequencia
1. Definir validacoes front/back para cadastro.
2. Definir consultas e filtros padrao.
3. Definir fluxo de atualizacao por perfil.
4. Definir regra de inativacao/exclusao/reativacao.

## Riscos
- Inconsistencia entre regras front e back.
- Perda de historico em exclusao.

## Mitigacoes
- Matriz unica de validacao.
- Preferencia por inativacao com trilha auditavel.
