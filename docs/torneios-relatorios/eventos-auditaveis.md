# Eventos Auditaveis (S005-T004)

## Escopo
Definir eventos de auditoria obrigatorios para rastreabilidade de alteracoes relevantes.

## Eventos minimos
- Criacao de torneio
- Atualizacao de torneio
- Inativacao de torneio
- Criacao de vinculo membro x torneio
- Remocao/inativacao de vinculo (quando existir no fluxo)

## Dados de auditoria
- `entity_name`
- `entity_id`
- `action_type`
- `performed_by_user_id`
- `details_json`
- `created_at`
- `correlationId` (no contexto de log)

## Regras
1. Auditoria nao deve bloquear operacao principal em caso de falha transitoria.
2. Nao registrar dados sensiveis desnecessarios.
3. Correlation-id deve permitir trilha ponta a ponta.

## Aceite
- Cada evento critico gera registro auditavel.
- Auditoria consultavel para investigacao operacional.
