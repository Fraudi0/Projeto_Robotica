# DTOs Vinculantes para Implementação do Backend

## Objetivo
Definir regra formal de implementação de DTOs para o backend futuro, com rastreabilidade para o contrato OpenAPI.

## Regra principal
- Implementar DTOs com aderência 1:1 aos schemas de `openapi-inicial.yaml`.

## Convenções recomendadas (.NET)
- Sufixos:
  - `RequestDto` para entrada
  - `ResponseDto` para saída
  - `ErrorResponseDto` para erro padrão
- Namespaces por módulo:
  - `Auth`, `Members`, `Tournaments`, `Participation`

## Matriz mínima de implementação
- `LoginRequest` -> `LoginRequestDto`
- `LoginResponse` -> `LoginResponseDto`
- `PasswordRecoveryRequest` -> `PasswordRecoveryRequestDto`
- `PasswordResetRequest` -> `PasswordResetRequestDto`
- `CreateMemberRequest` -> `CreateMemberRequestDto`
- `UpdateMemberRequest` -> `UpdateMemberRequestDto`
- `MemberResponse` -> `MemberResponseDto`
- `CreateTournamentRequest` -> `CreateTournamentRequestDto`
- `UpdateTournamentRequest` -> `UpdateTournamentRequestDto`
- `TournamentResponse` -> `TournamentResponseDto`
- `CreateParticipationRequest` -> `CreateParticipationRequestDto`
- `ParticipationResponse` -> `ParticipationResponseDto`
- `ApiError` -> `ErrorResponseDto`

## Regras de validação
1. Campos obrigatórios do OpenAPI devem ser obrigatórios no DTO.
2. Tipos e formatos (uuid, email, date, date-time) devem ser preservados.
3. Proibir campos extras não mapeados no contrato sem aditivo formal.
4. Mensagens de validação devem alimentar `details` no erro padronizado.

## Checklist de aceite
- Cada endpoint possui request/response DTO explícito.
- Teste de serialização/deserialização validado.
- Divergência OpenAPI x DTO = bloqueio de merge.
