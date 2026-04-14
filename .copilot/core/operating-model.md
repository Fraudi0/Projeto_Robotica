# Modelo Operacional do Copilot

## Objetivo
Garantir execucao previsivel, rastreavel e aderente ao Spec Kit no contexto brownfield.

## Ciclo obrigatorio
1. Validar Memory Bank.
2. Carregar contexto de `.copilot/core/` e `.copilot/memory/`.
3. Selecionar workflow adequado.
4. Executar somente o que for permitido pela SPEC/TASKS.
5. Registrar evidencias, decisoes e impacto por camada.
6. Persistir memoria e task logs.

## Criterio de conclusao de etapa
- Existe evidencia objetiva do resultado.
- Ha referencia de requisito/task associada.
- Ha registro de impacto em frontend, backend e banco (quando aplicavel).
- Memory Bank e task log atualizados.
