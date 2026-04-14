# Consulta e Filtros de Membros (S004-T002)

## Escopo
Listagem e consulta de membros com filtros combinados.

## Filtros suportados
- `name`
- `registration`
- `roleInTeam`
- `course`
- `status` (ACTIVE, INACTIVE)

## Regras de consulta
1. Filtros sao opcionais e combinaveis.
2. Consulta sem filtro retorna lista paginada basica.
3. `status` deve aceitar apenas valores previstos.
4. Filtro por nome deve aceitar busca parcial (contains, case-insensitive).

## Comportamento esperado
- Endpoint: `GET /members`
- Resultado: `MemberListResponse` com `items` e `total`.
- Em caso de filtro invalido: `400` com `ApiError`.

## Aceite
- Combinacao de filtros retorna apenas intersecao valida dos criterios.
- Performance inicial adequada com indices de apoio (`members(status)`, `members(full_name)`).
