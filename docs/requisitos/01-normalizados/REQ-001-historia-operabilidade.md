# REQ-001 - Historia e Operabilidade

## Metadados
- Fonte original: `docs/requisitos/00-originais/robotica_historia_operabilidade.docx`
- Tipo de fonte: historia narrativa + funcionalidades + perguntas de operabilidade
- Status da normalizacao: concluida
- Observacao: o proprio documento declara que varias respostas sao "sugestoes preliminares" e "nao decisoes finais".

## Contexto de negocio (AS-IS descrito)
- Equipe de robotica universitaria de Mogi das Cruzes precisa de controle digital dos membros.
- Ha necessidade de centralizar dados de integrantes e participacao em torneios.
- O problema atual descrito e dispersao/inconsistencia de informacoes administrativas.

## Objetivo funcional declarado
- Disponibilizar cadastro, consulta, atualizacao, exclusao e listagem de membros.
- Incluir listagem de informacoes de participacao em torneios quando aplicavel.

## Funcionalidades identificadas no documento
- Cadastramento de membros.
- Consulta de membros.
- Atualizacao de dados cadastrais.
- Exclusao de registros.
- Listagem de informacoes de torneios.
- Gestao centralizada em sistema unico.

## Requisitos e diretrizes extraidos

### Requisitos funcionais explicitamente afirmados
- O sistema devera cadastrar novos usuarios com informacoes relevantes.
- O sistema devera consultar dados previamente cadastrados.
- O sistema devera atualizar dados cadastrais.
- O sistema devera excluir registros quando nao pertinentes.
- O sistema devera listar informacoes dos usuarios e participacao em torneios.

### Diretrizes operacionais (decisao final aplicada)
- Acesso por multiplos dispositivos e preferencialmente via web.
- Possibilidade de perfis diferenciados (administrador, membro, visualizador externo).
- Busca por nome, matricula ou funcao.
- Validacoes de campos obrigatorios, formato e unicidade de matricula.
- Exclusao com confirmacao e opcao de manter historico/inativacao.
- Vinculo membro <-> torneio contendo data/local/categoria/resultado.
- Autenticacao por login e senha.
- Recuperacao de senha por e-mail.
- Log basico de alteracoes para auditoria.
- Backup periodico.
- Interface responsiva e uso intuitivo.

## Decisao de governanca aplicada
- Em 2026-04-08, foi decidido que as sugestoes de operabilidade passam a ser obrigatorias na primeira SPEC.
- Referencia: decisao do solicitante no chat e consolidacao em `.specify/memory/constitution.md`.

## Itens que NAO podem ser tratados como requisito fechado
- Todas as secoes marcadas no documento como "Sugestao" ou "orientacao inicial".
- Trechos que afirmam explicitamente que a etapa atual ainda nao define arquitetura, banco, APIs ou modelagem final.

## Perguntas em aberto herdadas da fonte
- Detalhes de operacao offline/caching durante queda de internet.
- Escopo exato de permissao do visualizador externo.
- Nivel de historico e auditoria exigido.
- Escopo de relatorios na fase inicial.

## Evidencias textuais da fonte
- "As respostas sao sugestoes preliminares, nao decisoes finais."
- "Este documento ainda nao aborda classes, tabelas de banco de dados, APIs..."
