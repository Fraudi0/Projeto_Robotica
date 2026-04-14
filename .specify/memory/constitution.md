# Constituicao do Projeto

## Identidade e metodologia
- Projeto brownfield com metodo oficial Spec Kit.
- Fluxo obrigatorio: requisitos originais -> normalizacao -> mapa mestre -> spec -> plan -> tasks -> codigo.
- Rastreabilidade obrigatoria: requisito -> spec -> task -> codigo.

## Ordem de fonte de verdade
1. Este arquivo (`.specify/memory/constitution.md`)
2. SPEC em `specs/`
3. PLAN e TASKS do Spec Kit
4. Documentos normalizados em `docs/requisitos/01-normalizados/`

## Decisoes de governanca vigentes
- Stack oficial da primeira SPEC: React + Spring Boot + PostgreSQL.
- Todas as sugestoes dos documentos normalizados passam a ser obrigatorias nesta primeira SPEC.
- Integracoes/relatorios/multiplas equipes entram na primeira SPEC (escopo inicial controlado por tasks).

## Regras absolutas
- Nao implementar fora do que estiver explicitamente definido nos arquivos canonicos em `tasks/`.
- Sempre entender AS-IS antes de propor TO-BE.
- Mudanca minima segura e obrigatoria.
- E proibido inventar requisitos, endpoints, tabelas ou regras de negocio.
- E proibido refatorar grandes areas sem decisao explicita na SPEC.
- Em caso de ambiguidade/conflito: nao decidir unilateralmente; registrar como "Decisao Pendente" com referencia de origem.

## Disciplina tecnica obrigatoria
- Contratos de API (OpenAPI/DTO) sao obrigatorios antes de implementacao.
- Padrao unico de erro: `code`, `message`, `details`.
- Validacao em duas camadas: frontend e backend.
- Banco nunca e caixa-preta: documentar assinatura, parametros, excecoes e transacao de procedures/packages quando aplicavel.
- Logs estruturados com `correlation-id` quando aplicavel.

## Criticos de qualidade
- Toda alteracao relevante deve documentar impacto em:
  - Frontend (React)
  - Backend (Spring Boot)
  - Banco (PostgreSQL)
- Toda task deve conter criterio de aceite verificavel e evidencias.

## Gate de execucao
- Codigo so pode iniciar apos existencia e aprovacao de:
  - `spec.md` da SPEC ativa em `specs/`
  - PLAN canonico correspondente em `plans/`
  - TASK canonica correspondente em `tasks/`
