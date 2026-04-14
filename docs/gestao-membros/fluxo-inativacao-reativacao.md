# Fluxo de Inativacao e Reativacao de Membros (S004-T004)

## Escopo
Aplicar soft delete (inativacao) e permitir reativacao com preservacao de historico.

## Operacoes
- Inativar: `DELETE /members/{memberId}` (sem remocao fisica).
- Reativar: `POST /members/{memberId}/reactivate`.

## Regras
1. Inativacao altera `status` para `INACTIVE` e registra auditoria.
2. Reativacao altera `status` para `ACTIVE` e registra auditoria.
3. Nao remover registros de participacao historica do membro.
4. Operacao exige permissao de `ADMIN`.

## Confirmacao de seguranca
- Frontend deve exigir confirmacao explicita antes de inativar.
- Backend deve validar estado atual para evitar transicoes invalidas.

## Casos de erro
- Sem permissao: `403`.
- Membro inexistente: `404`.
- Transicao invalida (ex.: reativar ja ativo): `400`.

## Aceite
- Historico preservado apos inativacao/reativacao.
- Regras de status respeitadas em todas as operacoes.
