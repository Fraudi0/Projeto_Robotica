# Padrao de Erro e Observabilidade (S003-T004)

## Objetivo
Padronizar respostas de erro e rastreamento de requisicoes para diagnostico operacional.

## Contrato de erro
Formato obrigatorio para erros de API:

```json
{
  "code": "STRING_CODIGO_ERRO",
  "message": "Mensagem objetiva para consumo",
  "details": ["detalhe1", "detalhe2"]
}
```

## Codigos sugeridos
- `AUTH_INVALID_CREDENTIALS`
- `AUTH_TOKEN_EXPIRED`
- `AUTH_FORBIDDEN`
- `MEMBER_NOT_FOUND`
- `MEMBER_DUPLICATE_REGISTRATION`
- `TOURNAMENT_NOT_FOUND`
- `PARTICIPATION_ALREADY_EXISTS`
- `VALIDATION_ERROR`

## Correlation-id
- Entrada: aceitar header `X-Correlation-Id` quando enviado.
- Geracao: se ausente, backend gera um UUID por requisicao.
- Saida: retornar `X-Correlation-Id` em todas as respostas.
- Logs: incluir sempre o correlation-id em eventos de request, erro e auditoria.

## Campos minimos de log estruturado
- `timestamp`
- `level`
- `correlationId`
- `path`
- `method`
- `status`
- `userId` (quando autenticado)
- `message`
- `errorCode` (quando erro)

## Checklist de aceite
- Respostas de erro aderentes ao contrato em todos os endpoints do escopo.
- Correlation-id presente em logs de ponta a ponta.
- Logs suficientes para rastrear falhas sem expor dados sensiveis.
