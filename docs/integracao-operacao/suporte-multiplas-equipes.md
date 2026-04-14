# Suporte Minimo a Multiplas Equipes/Modalidades (S006-T002)

## Objetivo
Preparar a arquitetura para evolucao multi-equipe sem quebrar fluxos atuais.

## Diretriz de modelagem
- Introduzir conceito de `team_context` logico.
- Manter MVP com valor padrao de contexto unico.

## Ajustes sugeridos
1. Backend:
   - aceitar `teamId` opcional em endpoints evolutiveis;
   - isolar regras de negocio sensiveis por contexto.
2. Banco:
   - prever coluna `team_id` em entidades de dominio em migracao futura;
   - indices compostos com `team_id` quando houver cardinalidade alta.
3. Frontend:
   - preparar estado global para contexto de equipe (sem exposicao obrigatoria no MVP inicial).

## Restricao MVP
- Nao abrir interface completa de multi-equipe nesta fase.
- Apenas preparar extensibilidade sem regressao funcional.
