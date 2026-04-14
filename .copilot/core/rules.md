# Regras Nao-Negociaveis

## Escopo
Estas regras valem para qualquer atividade executada neste repositorio por Copilot.

## Governanca e fonte de verdade
1. `.specify/memory/constitution.md`
2. SPEC ativa em `specs/`
3. PLAN e TASKS da SPEC ativa
4. Requisitos normalizados em `docs/requisitos/01-normalizados/`

## Regras obrigatorias
- Nao implementar nada fora da TASK canonica da SPEC ativa em `tasks/`.
- Sempre analisar AS-IS antes de TO-BE.
- Aplicar mudanca minima segura.
- Proibido inventar requisitos, endpoints, tabelas ou regras de negocio.
- Proibido refatorar grandes areas sem decisao explicita da SPEC.
- Em ambiguidade, abrir "Decisao Pendente" com evidencia de origem.

## Disciplina tecnica
- Contratos de API (OpenAPI/DTO) antes de implementacao.
- Padrao de erro unico: `code`, `message`, `details`.
- Validacao em duas camadas: frontend e backend.
- Logs estruturados com `correlation-id` quando aplicavel.
- Banco nao e caixa-preta: documentar assinatura, parametros, excecoes e transacao para rotinas relevantes.

## Persistencia e memoria
- Atualizar Memory Bank apos cada etapa relevante.
- Atualizar task logs em toda mudanca de estado.
- Nao usar placeholders em documentos oficiais.
- Nao registrar suposicoes como fatos.
