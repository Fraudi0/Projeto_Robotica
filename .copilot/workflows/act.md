# Workflow de Execucao

## Quando usar
- Implementacao, alteracao de codigo, scripts e ajustes tecnicos aprovados por tasks.

## Precondicoes
- SPEC/PLAN/TASKS da SPEC ativa existem e estao aprovados.
- Task alvo esta explicita no arquivo canonico em `tasks/`.

## Passos
1. Mapear task para artefatos afetados.
2. Aplicar mudanca minima segura.
3. Validar regras de contrato, erro, validacao e logs.
4. Verificar impactos por camada (frontend/backend/banco).
5. Registrar evidencias no task log e em decisions quando houver decisao.

## Proibicoes
- Nao codificar fora das tasks.
- Nao criar escopo novo sem decisao formal.
