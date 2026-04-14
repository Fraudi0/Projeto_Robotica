# Mapa Mestre de Conflitos e Duvidas

## Objetivo
Consolidar conflitos, ambiguidades e decisoes pendentes antes da geracao de SPEC/PLAN/TASKS.

## Regra de precedencia adotada
1. `.specify/memory/constitution.md`
2. SPEC em `specs/`
3. PLAN e TASKS do Spec Kit
4. Documentos de requisitos normalizados (`docs/requisitos/01-normalizados`)

## Estado atual dos artefatos de governanca
- `.specify/memory/constitution.md`: ENCONTRADO e criado.
- `specs/`: ENCONTRADO.
- PLAN/TASKS do Spec Kit: ENCONTRADOS para a SPEC 001.

## Decisoes Resolvidas (2026-04-08)

### DP-001 - Ausencia da constituicao do projeto
- Tipo: conflito de fonte de verdade
- Descricao: a regra de precedencia exige `.specify/memory/constitution.md` como fonte primaria.
- Impacto:
  - Frontend (React): diretrizes constitucionais agora formalizadas.
  - Backend (Spring Boot): diretrizes de contrato, erros e logging formalizadas.
  - Banco (PostgreSQL): diretrizes de dados e operacao formalizadas.
- Origem/evidencia: decisao do solicitante e criacao de `.specify/memory/constitution.md`.
- Status: RESOLVIDO.

### DP-002 - Conflito de stack entre contexto do projeto e fonte DOCX
- Tipo: conflito de requisito tecnico
- Descricao: havia divergencia de stack entre contexto anterior e DOCX.
- Impacto:
  - Frontend: stack oficial consolidada em React.
  - Backend: stack oficial consolidada em Spring Boot.
  - Banco: stack oficial consolidada em PostgreSQL.
- Origem/evidencia:
  - Decisao do solicitante no chat em 2026-04-08.
  - Consolidacao em `.specify/memory/constitution.md`.
- Status: RESOLVIDO.

### DP-003 - Nivel de obrigatoriedade de itens marcados como sugestao
- Tipo: ambiguidade de requisito
- Descricao: itens de operabilidade apareciam como sugestao/orientacao inicial.
- Impacto:
  - Frontend: requisitos de usabilidade e acesso agora obrigatorios.
  - Backend: requisitos de permissao e auditoria agora obrigatorios.
  - Banco: historico/inativacao e suporte operacional agora obrigatorios.
- Origem/evidencia: `docs/requisitos/00-originais/robotica_historia_operabilidade.docx`.
- Evidencia de resolucao: decisao do solicitante para tornar obrigatorio.
- Status: RESOLVIDO.

### DP-004 - Escopo de integracoes, relatorios e multiplas equipes
- Tipo: ambiguidade de escopo
- Descricao: itens de integracoes/relatorios/multiplas equipes tinham incerteza de fase.
- Impacto:
  - Frontend: previsao de telas/fluxos da primeira SPEC.
  - Backend: contratos e servicos da primeira SPEC.
  - Banco: estruturas minimas da primeira SPEC.
- Origem/evidencia: `docs/requisitos/00-originais/robotica_objetivos_requisitos.docx` (escopo + perguntas abertas).
- Evidencia de resolucao: decisao do solicitante para incluir na primeira SPEC.
- Status: RESOLVIDO.

## Decisoes Pendentes remanescentes
- Nenhuma pendencia critica aberta.

## Decisoes resolvidas adicionais (2026-04-10)
- DP-005 resolvido: controle de acesso por perfil definido.
  - Administrador: acesso total.
  - Membro: edita apenas dados proprios.
  - Visualizador: apenas tabelas de torneio.
- DP-006 resolvido: integracao simplificada definida como adaptador local para MVP.
- DP-007 resolvido: cache de leitura em memoria no backend com TTL curto e invalidacao em escrita; sem modo offline transacional.

## Riscos de producao se seguir sem resolver pendencias
- Implementacao em stack divergente da oficial.
- Quebra de rastreabilidade requisito -> spec -> task -> codigo.
- Criacao de endpoints/tabelas sem base formal.
- Regressao por escopo inflado sem tarefas aprovadas.

## Proximo gate obrigatorio
Executar apenas tarefas definidas em `tasks/001-tasks-cadastro-membros-torneios.md`.
