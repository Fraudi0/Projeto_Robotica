# SPEC 002 - Contratos e Modelo de Dados

## Vinculo
- Origem: decomposicao da SPEC 001.
- Tasks-matriz: T001, T002, T003, T004.

## Objetivo
Estabelecer base contratual e estrutural para permitir implementacao segura nas fases seguintes.

## Alinhamento com o projeto
- Stack vigente: React + Spring Boot + PostgreSQL.
- Fonte de verdade e governanca: `.specify/memory/constitution.md`.
- Terminologia oficial: `docs/governanca-ti/glossario-projeto.md`.

## Escopo
- Definir OpenAPI inicial.
- Definir DTOs alinhados ao contrato.
- Definir modelo relacional PostgreSQL.
- Definir scripts SQL de criacao e rollback.

## Regras obrigatorias
- Erros padronizados em `code`, `message`, `details`.
- Nenhuma implementacao sem contrato e dicionario de dados aprovados.

## Impacto por camada
- Frontend: contratos de consumo e validacao de payloads.
- Backend: contratos de entrada/saida e serializacao.
- Banco: estruturas, constraints e rollback.

## Criterios de aceite
- OpenAPI versionado e revisado.
- Dicionario de dados completo.
- Scripts SQL revisados com rollback.
