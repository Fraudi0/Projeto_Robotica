# Checklist de Regressao Minima (S006-T004)

## Objetivo
Garantir estabilidade dos fluxos criticos antes de cada entrega.

## Fluxos criticos
1. Login com perfil ADMIN, MEMBER e VIEWER.
2. Recuperacao de senha (solicitacao e reset).
3. Cadastro/listagem/atualizacao/inativacao/reativacao de membro.
4. Cadastro/listagem/atualizacao/inativacao de torneio.
5. Vinculo membro x torneio e consultas cruzadas.
6. Respostas de erro padronizadas (`code`, `message`, `details`).
7. Correlation-id presente em logs/respostas.

## Evidencias por execucao
- Data/hora
- Ambiente
- Responsavel
- Resultado por fluxo (OK/FALHA)
- Numero do correlation-id de referencia
- Observacoes e acao corretiva

## Aceite
- 100% dos fluxos criticos com resultado OK.
- FALHAS devem bloquear rollout ate correcao e reteste.
