# Workflow de Retry

## Quando usar
- Falha de execucao, bloqueio tecnico ou resultado invalido.

## Passos
1. Registrar erro e contexto exato.
2. Classificar falha (dados, processo, dependencia, decisao pendente).
3. Definir tentativa minima segura de correcao.
4. Reexecutar com escopo reduzido e validacao incremental.
5. Persistir resultado e proximo passo no task log.
