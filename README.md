# Projeto Robotica - Plataforma de Gestao de Membros e Torneios

## Metadados de Versão
- Versão do Sistema: 1.1
- Autores: Bruno Fraudio e Paola Dos Santos
- Data de atualização: 14/04/2026


## Status atual

**Fase: MVP (documentacao e prototipo funcional visual).**

Este repositorio esta em fase de **MVP**, com foco em:

- consolidacao de requisitos e governanca;
- decomposicao completa em SPECs, PLANs e TASKs;
- prototipo de interface (HTML/CSS/JS) para validacao de UX e fluxo;
- preparacao da implementacao oficial por etapas controladas.

No momento, a implementacao de codigo de produto (frontend/backend/banco definitivo) ainda **nao foi iniciada**.

## Diretriz operacional atual

**Nesta fase, o projeto deve rodar exclusivamente em stack local.**

- Frontend local (ambiente de desenvolvimento).
- Backend local (ambiente de desenvolvimento).
- PostgreSQL local (instancia local para MVP).
- Integracoes externas reais desativadas (uso de adaptador local no MVP).

Essa diretriz vale ate nova decisao formal de governanca para abertura de ambientes externos.

## Objetivo do projeto

Criar uma solucao para centralizar a operacao da equipe de robotica, cobrindo:

- gestao de membros;
- gestao de torneios;
- vinculacao membro x torneio;
- controle de acesso por perfil;
- auditoria basica;
- relatorios iniciais;
- operacao com base para evolucao de integracao e multiplas equipes/modalidades.

## Metodologia aplicada: Spec Kit (com governanca formal)

O projeto segue uma trilha de engenharia orientada por artefatos e rastreabilidade.

### Ordem de fonte de verdade

1. Constituicao do projeto.
2. SPEC.
3. PLAN.
4. TASK.

Essa ordem e reforcada nos registros de conformidade e governanca para evitar desvio de escopo.

### Cadeia oficial de rastreabilidade

**Requisito -> SPEC -> PLAN -> TASK -> Codigo**

A cadeia esta registrada e mapeada no repositorio, com vinculacao entre os modulos 001 a 006.

### O que foi feito dentro do Spec Kit

1. Normalizacao de requisitos e mapa mestre de conflitos/duvidas.
2. Consolidacao da SPEC 001 (mestra) com escopo funcional e nao funcional.
3. Decomposicao da SPEC mestra em 5 SPECs complementares (002 a 006).
4. Separacao canonica da fase PLAN em pasta dedicada `plans/`.
5. Separacao canonica da fase TASK em pasta dedicada `tasks/`.
6. Criacao de registros formais de governanca de TI:
   - rastreabilidade;
   - decisoes e pendencias;
   - controle de mudancas;
   - matriz de conformidade;
   - glossario.
7. Prototipo MVP visual criado para apoiar validacao pre-implementacao.

## Escopo funcional consolidado do MVP

O escopo consolidado do MVP foi quebrado em 6 modulos de especificacao:

- **SPEC 001 - Cadastro de Membros, Torneios e Operabilidade** (base mestra);
- **SPEC 002 - Contratos e Modelo de Dados**;
- **SPEC 003 - Seguranca, Acesso e Observabilidade**;
- **SPEC 004 - Gestao de Membros**;
- **SPEC 005 - Torneios, Participacao e Relatorios Iniciais**;
- **SPEC 006 - Integracao Simplificada e Operacao**.

### Decisoes estruturantes ja definidas

- politica de acesso por perfil (administrador, membro, visualizador);
- integracao externa simplificada no MVP via adaptador local;
- cache de leitura em memoria com TTL curto e invalidacao em escrita;
- sem modo offline transacional nesta fase.

## Em que ponto do desenvolvimento estamos

### Concluido

- requisitos organizados e normalizados;
- governanca de TI formalizada;
- 6 SPECs definidas;
- 6 PLANs definidos;
- 6 TASK files definidos com vinculacao matricial;
- prototipo visual MVP pronto como artefato de apoio.

### Em preparacao imediata

- abertura da implementacao a partir da fase de contratos (OpenAPI/DTO) e modelo de dados;
- formalizacao dos scripts SQL de criacao e rollback;
- inicio das entregas da trilha de seguranca e observabilidade.

### Nao iniciado

- implementacao do produto final nas camadas de frontend, backend e banco definitivo;
- execucao dos testes de regressao de fluxos criticos;
- runbook operacional final de rollout/rollback da release.

## Estrutura principal do repositorio

- `docs/`
  - `requisitos/`: fontes, normalizacao e mapa mestre.
  - `governanca-ti/`: registros formais de governanca e conformidade.
- `specs/`: especificacoes por modulo (001 a 006).
- `plans/`: planos canonicos por modulo.
- `tasks/`: tarefas canonicas por modulo.
- `prototipo/`: MVP visual (HTML/CSS/JS) e checklist de implementacao frontend.

## Principios de execucao adotados

- nenhuma implementacao fora de TASK aprovada;
- contratos antes de codigo;
- padrao unico de erro (`code`, `message`, `details`);
- logs estruturados com correlation-id;
- impacto por camada sempre documentado (frontend/backend/banco);
- rastreabilidade obrigatoria para toda mudanca.

## Roadmap de curto prazo

1. Executar modulo 002 (contratos e dados) com evidencias de consistencia.
2. Executar modulo 003 (seguranca e observabilidade).
3. Executar modulo 004 (gestao de membros).
4. Executar modulo 005 (torneios e relatorios iniciais).
5. Executar modulo 006 (integracao simplificada e operacao).
6. Consolidar criterios de aceite e iniciar ciclo de validacao de regressao.

## Referencias internas recomendadas

- `docs/requisitos/README.md`
- `docs/governanca-ti/README.md`
- `docs/governanca-ti/registro-rastreabilidade.md`
- `docs/governanca-ti/registro-decisoes-pendencias.md`
- `docs/governanca-ti/matriz-conformidade.md`
- `specs/README.md`
- `plans/README.md`
- `tasks/README.md`
- `prototipo/README.md`

---

Se quiser, na proxima etapa eu tambem preparo um **README executivo curto** (1 pagina) e um **README tecnico operacional** (detalhado) para publicos diferentes.

