# SPEC 004 - Gestao de Membros

## Vinculo
- Origem: decomposicao da SPEC 001.
- Tasks-matriz: T009, T010, T011, T012.

## Objetivo
Implementar ciclo completo de gestao de membros com consistencia de dados e controle por perfil.

## Alinhamento com o projeto
- Stack vigente: React + Spring Boot + PostgreSQL.
- Fonte de verdade e governanca: `.specify/memory/constitution.md`.
- Terminologia oficial: `docs/governanca-ti/glossario-projeto.md`.

## Escopo
- Cadastro com validacoes.
- Consulta/listagem com filtros.
- Atualizacao com controle de permissao.
- Inativacao/exclusao com confirmacao e reativacao.

## Impacto por camada
- Frontend: formularios, filtros, feedback de validacao.
- Backend: regras de negocio e autorizacao por operacao.
- Banco: integridade, unicidade de matricula, historico de status.

## Criterios de aceite
- Duplicidade de matricula bloqueada.
- Filtros combinados funcionando.
- Inativacao e reativacao preservando historico.
