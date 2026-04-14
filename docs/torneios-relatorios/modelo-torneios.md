# Modelo de Torneios (S005-T001)

## Escopo
Cadastro, consulta e atualizacao de torneios com inativacao logica.

## Campos principais
- `name` (obrigatorio)
- `eventDate` (obrigatorio)
- `location` (obrigatorio)
- `category` (obrigatorio)
- `resultSummary` (opcional)
- `status` (ACTIVE|INACTIVE)

## Regras
1. Cadastro por `POST /tournaments` com validacao obrigatoria.
2. Consulta por `GET /tournaments` e `GET /tournaments/{tournamentId}`.
3. Atualizacao por `PATCH /tournaments/{tournamentId}`.
4. Inativacao por `DELETE /tournaments/{tournamentId}` (soft delete).

## Permissao
- `ADMIN`: criar, editar e inativar torneios.
- `MEMBER` e `VIEWER`: apenas leitura.

## Aceite
- Validacoes aplicadas em create/update.
- Torneio inativo nao e removido fisicamente.
