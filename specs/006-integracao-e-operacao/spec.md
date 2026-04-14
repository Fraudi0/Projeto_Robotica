# SPEC 006 - Integracao Simplificada e Operacao

## Vinculo
- Origem: decomposicao da SPEC 001.
- Tasks-matriz: T018, T019, T020, T021, T022.

## Objetivo
Fechar estabilidade operacional da primeira entrega com base de evolucao para integracoes e multiplas equipes.

## Alinhamento com o projeto
- Stack vigente: React + Spring Boot + PostgreSQL.
- Fonte de verdade e governanca: `.specify/memory/constitution.md`.
- Terminologia oficial: `docs/governanca-ti/glossario-projeto.md`.

## Escopo
- Contrato de integracao externa simplificada.
- Estrutura minima para multiplas equipes/modalidades.
- Rotina de backup/restore.
- Testes de regressao dos fluxos criticos.
- Runbook de rollout/rollback.

## Impacto por camada
- Frontend: parametros de contexto para multiplas equipes quando aplicavel.
- Backend: pontos de extensao de integracao e operacao segura.
- Banco: backup/restore e estrutura preparada para evolucao.

## Criterios de aceite
- Contrato de integracao publicado.
- Procedimento de backup/restore validado.
- Evidencia de regressao executada e runbook aprovado.
