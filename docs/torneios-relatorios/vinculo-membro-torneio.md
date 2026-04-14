# Vinculo Membro x Torneio (S005-T002)

## Escopo
Associar membro a torneio com papel no evento.

## Endpoint
- `POST /tournaments/{tournamentId}/participants`

## Payload
- `memberId` (UUID)
- `eventRole` (papel no torneio)

## Regras
1. Membro e torneio devem existir e estar ativos.
2. Nao permitir duplicidade de vinculo no mesmo torneio.
3. Registrar auditoria em vinculos criados.

## Permissao
- `ADMIN`: permitido.
- `MEMBER` e `VIEWER`: negado (`403`).

## Aceite
- Tentativa de vinculo duplicado retorna `409`.
- Vinculo criado retorna `201` com `ParticipationResponse`.
