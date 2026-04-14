# Catalogo de DTOs - MVP (SPEC 002)

## Objetivo
Mapear DTOs de entrada e saida para cada endpoint do contrato OpenAPI inicial.

## Regras
- Padrao de erro obrigatorio: `ApiError` com `code`, `message`, `details`.
- DTOs devem manter aderencia 1:1 com schemas do contrato.

## Mapa endpoint -> DTO

### Auth
- `POST /auth/login`
  - Request: `LoginRequest`
  - Response 200: `LoginResponse`
  - Response 401: `ApiError`

- `POST /auth/password-recovery/request`
  - Request: `PasswordRecoveryRequest`
  - Response 202: `OperationAck`
  - Response 400: `ApiError`

- `POST /auth/password-recovery/reset`
  - Request: `PasswordResetRequest`
  - Response 200: `OperationAck`
  - Response 400: `ApiError`

### Members
- `GET /members`
  - Response 200: `MemberListResponse`
  - Response 403: `ApiError`

- `POST /members`
  - Request: `CreateMemberRequest`
  - Response 201: `MemberResponse`
  - Response 400/409: `ApiError`

- `GET /members/{memberId}`
  - Response 200: `MemberResponse`
  - Response 404: `ApiError`

- `PATCH /members/{memberId}`
  - Request: `UpdateMemberRequest`
  - Response 200: `MemberResponse`
  - Response 403/404: `ApiError`

- `DELETE /members/{memberId}`
  - Response 200: `OperationAck`
  - Response 404: `ApiError`

- `POST /members/{memberId}/reactivate`
  - Response 200: `OperationAck`
  - Response 404: `ApiError`

### Tournaments
- `GET /tournaments`
  - Response 200: `TournamentListResponse`

- `POST /tournaments`
  - Request: `CreateTournamentRequest`
  - Response 201: `TournamentResponse`
  - Response 400: `ApiError`

- `GET /tournaments/{tournamentId}`
  - Response 200: `TournamentResponse`
  - Response 404: `ApiError`

- `PATCH /tournaments/{tournamentId}`
  - Request: `UpdateTournamentRequest`
  - Response 200: `TournamentResponse`

- `DELETE /tournaments/{tournamentId}`
  - Response 200: `OperationAck`

### Participation
- `POST /tournaments/{tournamentId}/participants`
  - Request: `CreateParticipationRequest`
  - Response 201: `ParticipationResponse`
  - Response 409: `ApiError`

- `GET /tournaments/{tournamentId}/participants`
  - Response 200: `ParticipationListResponse`

- `GET /members/{memberId}/tournaments`
  - Response 200: `TournamentListResponse`

## DTOs principais
- `LoginRequest`: email, password.
- `LoginResponse`: accessToken, tokenType, expiresIn, profile (ADMIN|MEMBER|VIEWER).
- `CreateMemberRequest`: fullName, registration, email, phone, roleInTeam, course.
- `MemberResponse`: dados de membro + status (ACTIVE|INACTIVE).
- `CreateTournamentRequest`: name, eventDate, location, category, resultSummary.
- `TournamentResponse`: dados de torneio + status.
- `CreateParticipationRequest`: memberId, eventRole.
- `ParticipationResponse`: ids de relacionamento e data de criacao.
