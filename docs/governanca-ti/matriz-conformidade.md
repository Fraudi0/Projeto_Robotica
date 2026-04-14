# Matriz de Conformidade

## Metadados de Versão
- Versão do Sistema: 1.1
- Autores: Bruno Fraudio e Paola Dos Santos
- Data de atualização: 14/04/2026


## Criticos obrigatorios
- C001: Fonte de verdade pela ordem definida na constituicao.
- C002: Implementacao somente por tasks aprovadas.
- C003: Contratos OpenAPI/DTO antes de codigo.
- C004: Erros padronizados (`code`, `message`, `details`).
- C005: Validacao em frontend e backend.
- C006: Logs estruturados com correlation-id.
- C007: Registro de impacto em frontend/backend/banco.
- C008: Rastreabilidade requisito -> spec -> task -> codigo.
- C009: Terminologia padronizada por glossario oficial.
- C010: Fase PLAN centralizada em pasta dedicada `plans/`.
- C011: DPs criticos para prototipacao funcional resolvidos.
- C012: Criacao de campeonato restrita a perfil ADMIN com uma ou mais modalidades obrigatorias.
- C013: Participacao em campeonato condicionada a vinculo de equipe com capitao definido.
- C014: Catalogo de modalidades de robo fechado e padronizado na interface do MVP.
- C015: Inscricao de robo em campeonato por perfil MEMBER restrita ao capitao da equipe correspondente.

## Estado atual
- C001: Conforme.
- C002: Conforme (implementacao frontend iniciada com aderencia aos artefatos de TASK e governanca).
- C003: Conforme (artefatos OpenAPI/DTO e dicionario de dados publicados em `docs/contratos-dados/`).
- C004: Definido em governanca.
- C005: Parcialmente conforme (validacoes aplicadas no frontend local; validacoes de backend pendentes).
- C006: Definido em governanca.
- C007: Conforme na documentacao de SPECs.
- C008: Conforme com registro em `registro-rastreabilidade.md` e evidencias em `prototipo/` e `frontend/`.
- C009: Conforme com `glossario-projeto.md`.
- C010: Conforme com PLANs canônicos em `plans/`.
- C011: Conforme (DP-005, DP-006 e DP-007 resolvidos em governanca).
- C012: Conforme no frontend React com controle de permissao e selecao multipla de modalidades na aba de torneios.
- C013: Conforme no frontend React com validacao de equipe/capitao/categoria antes do vinculo em campeonato.
- C014: Conforme no frontend React com opcoes restritas a Combate Antweight, Combate Beetleweight, Sumo Auto 500G e Sumo RC 500g.
- C015: Conforme no frontend React com escopo de gestao e inscricao limitado ao capitao da equipe correspondente.

