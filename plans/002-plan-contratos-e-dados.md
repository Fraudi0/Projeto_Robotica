# PLAN 002 - Contratos e Dados

## Rastreabilidade
- SPEC origem: `specs/002-contratos-e-dados/spec.md`
- TASKS origem: `tasks/002-tasks-contratos-e-dados.md`
- Vinculo matriz: T001 a T004 da SPEC 001.

## Sequencia
1. Catalogar endpoints e schemas obrigatorios.
2. Definir DTOs por caso de uso.
3. Modelar entidades relacionais e constraints.
4. Produzir DDL de criacao e rollback.
5. Revisar consistencia cruzada API x DTO x SQL.

## Riscos
- Divergencia entre contrato e banco.
- Campos sem validacao formal.

## Mitigacoes
- Checklist de consistencia.
- Rastreio requisito -> endpoint -> tabela.
