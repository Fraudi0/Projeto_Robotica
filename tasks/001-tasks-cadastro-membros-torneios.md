# TASKS - SPEC 001

## Regras desta lista
- Nenhum desenvolvimento fora destas tasks.
- Toda task deve registrar evidencia e criterio de aceite.
- IDs sao rastreaveis para vincular requisito -> task -> codigo.

## Fase 1 - Contratos e modelo de dados
- T001: Definir contrato OpenAPI inicial de autenticacao, membros, torneios e participacao.
  - Impacto: Frontend, Backend.
  - Criterio de aceite: arquivo OpenAPI versionado com schemas de sucesso e erro (`code`, `message`, `details`).
- T002: Definir DTOs de entrada/saida alinhados ao OpenAPI.
  - Impacto: Frontend, Backend.
  - Criterio de aceite: DTOs documentados e mapeados para cada endpoint.
- T003: Definir modelo relacional PostgreSQL para usuarios, perfis, membros, torneios, participacao e auditoria.
  - Impacto: Backend, Banco.
  - Criterio de aceite: dicionario de dados com chaves, constraints e relacoes.
- T004: Especificar scripts SQL de criacao e rollback da estrutura inicial.
  - Impacto: Backend, Banco.
  - Criterio de aceite: scripts revisados com estrategia de rollback.

## Fase 2 - Acesso, seguranca e observabilidade
- T005: Implementar autenticacao com login e senha.
  - Impacto: Frontend, Backend.
  - Criterio de aceite: fluxo de login funcional para perfis previstos.
- T006: Implementar recuperacao de senha por e-mail.
  - Impacto: Frontend, Backend.
  - Criterio de aceite: fluxo completo de solicitacao e redefinicao.
- T007: Implementar autorizacao por perfis (administrador, membro, visualizador externo).
  - Impacto: Frontend, Backend.
  - Criterio de aceite: matriz de permissao aplicada e testada por perfil.
- T008: Implementar padrao unico de erros e correlation-id em logs estruturados.
  - Impacto: Frontend, Backend.
  - Criterio de aceite: respostas de erro e logs aderentes ao padrao em fluxos criticos.

## Fase 3 - Gestao de membros
- T009: Implementar cadastro de membro com campos obrigatorios e validacoes front/back.
  - Impacto: Frontend, Backend, Banco.
  - Criterio de aceite: cadastro impede invalidos e duplicidade de matricula.
- T010: Implementar consulta e listagem de membros com filtros (nome, matricula, funcao, curso, status).
  - Impacto: Frontend, Backend, Banco.
  - Criterio de aceite: consultas retornam resultados corretos com filtros combinados.
- T011: Implementar atualizacao de dados de membro com controle de permissao.
  - Impacto: Frontend, Backend, Banco.
  - Criterio de aceite: alteracoes respeitam perfil e mantem consistencia.
- T012: Implementar inativacao/exclusao com confirmacao e reativacao.
  - Impacto: Frontend, Backend, Banco.
  - Criterio de aceite: historico preservado e reativacao funcional.

## Fase 4 - Torneios e participacao
- T013: Implementar cadastro e consulta de torneios (nome, data, local, categoria, resultado).
  - Impacto: Frontend, Backend, Banco.
  - Criterio de aceite: CRUD de torneios funcional com validacoes.
- T014: Implementar vinculo membro <-> torneio com funcao no evento.
  - Impacto: Frontend, Backend, Banco.
  - Criterio de aceite: associacoes persistidas e consistentes.
- T015: Implementar consultas cruzadas (membros por torneio e torneios por membro).
  - Impacto: Frontend, Backend, Banco.
  - Criterio de aceite: consultas cruzadas com paginacao e filtros basicos.

## Fase 5 - Auditoria e relatorios iniciais
- T016: Implementar log basico de alteracoes (usuario, data/hora, tipo).
  - Impacto: Backend, Banco.
  - Criterio de aceite: eventos relevantes auditados.
- T017: Implementar listagens e relatorios simples previstos na SPEC.
  - Impacto: Frontend, Backend, Banco.
  - Criterio de aceite: relatorios minimos acessiveis por perfil permitido.

## Fase 6 - Integracao simplificada e evolucao
- T018: Definir interface de integracao externa simplificada (contrato e limites).
  - Impacto: Backend.
  - Criterio de aceite: contrato publicado sem dependencia de plataforma especifica.
- T019: Preparar estrutura minima para suporte a multiplas equipes/modalidades.
  - Impacto: Frontend, Backend, Banco.
  - Criterio de aceite: design pronto para extensao sem quebra dos fluxos atuais.

## Fase 7 - Operacao e estabilidade
- T020: Definir e testar rotina de backup/restore do PostgreSQL.
  - Impacto: Backend, Banco.
  - Criterio de aceite: procedimento documentado e teste de restore validado.
- T021: Executar bateria de testes de regressao dos fluxos criticos.
  - Impacto: Frontend, Backend.
  - Criterio de aceite: evidencia de execucao e aprovacao dos cenarios principais.
- T022: Documentar rollout e rollback da primeira entrega.
  - Impacto: Frontend, Backend, Banco.
  - Criterio de aceite: runbook aprovado para deploy seguro.

## Decisoes pendentes que podem bloquear task especifica
- DP-005: classificacao de dados sensiveis por perfil.
- DP-006: profundidade da integracao externa simplificada.
- DP-007: estrategia de operacao offline/caching.
