# Consultas Cruzadas (S005-T003)

## Escopo
Disponibilizar visao de participacao por torneio e por membro.

## Endpoints
- `GET /tournaments/{tournamentId}/participants`
- `GET /members/{memberId}/tournaments`

## Regras
1. Suportar paginacao basica (`page`, `size`) em listas com volume relevante.
2. Ordenacao inicial por data de criacao ou data do evento.
3. Apenas registros ativos devem compor visao padrao.
4. Permitir filtros basicos de status/eventRole quando aplicavel.

## Permissao
- `ADMIN`: acesso completo.
- `MEMBER`: leitura permitida.
- `VIEWER`: leitura de visao de torneios permitida.

## Aceite
- Consultas retornam relacionamentos corretos sem inconsistencias.
- Tempo de resposta inicial suportado por indices em `participations`.
