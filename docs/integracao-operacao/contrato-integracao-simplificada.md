# Contrato de Integracao Externa Simplificada (S006-T001)

## Objetivo
Definir contrato estavel para integracao futura, mantendo implementacao MVP com adaptador local.

## Escopo MVP
- Adaptador local simula integracao externa.
- Sem dependencia de endpoint externo real nesta fase.
- Contrato mantido estavel para futura substituicao do adaptador.

## Interface proposta
- Operacao: `POST /integration/events`
- Payload base:
  - `eventType` (string)
  - `occurredAt` (date-time)
  - `correlationId` (string)
  - `payload` (objeto)

## Regras
1. Falha de integracao nao bloqueia fluxo principal no MVP.
2. Eventos devem ser logados com correlation-id.
3. Contrato nao deve expor detalhes internos de implementacao.

## Evolucao planejada
- Trocar adaptador local por conector HTTP/filas sem alterar schema do payload.
