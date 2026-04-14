# Runbook de Rollout e Rollback (S006-T005)

## Objetivo
Padronizar deploy e recuperacao para primeira entrega MVP.

## Rollout
1. Verificar pre-condicoes:
   - checklist de regressao aprovado;
   - backup recente valido;
   - changelog aprovado.
2. Aplicar migracoes de banco.
3. Publicar backend.
4. Publicar frontend.
5. Executar smoke test funcional.
6. Monitorar logs com correlation-id e erros por janela inicial.

## Criticos de abort
- Erro de autenticacao generalizado.
- Falha de migracao de banco sem recuperacao imediata.
- Taxa elevada de erro 5xx apos deploy.

## Rollback
1. Acionar janela de contingencia.
2. Reverter frontend para build anterior.
3. Reverter backend para versao anterior.
4. Restaurar banco com backup valido (se necessario).
5. Reexecutar smoke test.
6. Registrar incidente e plano de acao.

## Registro obrigatorio
- Data/hora
- Versoes envolvidas
- Responsavel tecnico
- Motivo do rollback
- Evidencia de restauracao operacional
