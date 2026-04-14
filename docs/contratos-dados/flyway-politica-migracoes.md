# Política de Migrations Flyway (Backend futuro)

## Objetivo
Padronizar criação, revisão e execução de migrations para PostgreSQL com segurança e rastreabilidade.

## Convenção de versionamento
- Arquivos versionados no padrão:
  - `V1__baseline_schema.sql`
  - `V2__create_members_table.sql`
  - `V3__create_tournaments_table.sql`
- Descrição curta, em inglês técnico, sem espaços (usar underscore).

## Regras obrigatórias
1. Migration é imutável após aplicada em ambiente compartilhado.
2. Toda migration deve ser idempotente quando possível e segura para rollback operacional.
3. Alterações destrutivas exigem plano de contingência documentado.
4. Índices e constraints devem acompanhar a evolução funcional prevista nas TASKs.
5. Histórico Flyway deve permanecer íntegro (sem manipulação manual da tabela de histórico).

## Estrutura sugerida de pastas (backend)
- `src/main/resources/db/migration/`
  - `V1__baseline_schema.sql`
  - `V2__seed_profiles.sql`
  - `V3__create_audit_log_indexes.sql`

## Pipeline mínimo recomendado
1. Executar migrations em ambiente local limpo.
2. Validar `flyway info` e `flyway validate`.
3. Executar testes de integração com schema atualizado.
4. Publicar evidência da migration aplicada por ambiente.

## Regras de rollback operacional
- Flyway Community não usa undo automático por padrão.
- Rollback deve ser tratado via:
  - backup/restore validado; ou
  - migration corretiva posterior.

## Critérios de aceite
- Todas as tabelas do dicionário de dados cobertas por migrations versionadas.
- Execução reproduzível em ambiente local sem intervenção manual.
- Evidência de validação registrada.
