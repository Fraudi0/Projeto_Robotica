# SPEC 001 - Cadastro de Membros, Torneios e Operabilidade

## Status
- Estado: aprovado por decisao do solicitante em 2026-04-08.
- Tipo: primeira SPEC do projeto.

## Contexto AS-IS
- A equipe de robotica possui necessidade de centralizar dados de membros e participacao em torneios.
- O material de origem descreve dispersao de dados e falta de visibilidade operacional.
- Os requisitos iniciais vieram de documentos narrativos e de requisitos em DOCX.

## Objetivo TO-BE (limitado e rastreavel)
- Entregar sistema com gestao de membros, torneios, controle de acesso, auditoria basica, usabilidade responsiva e requisitos operacionais definidos na normalizacao.

## Fontes e evidencias
- `docs/requisitos/01-normalizados/REQ-001-historia-operabilidade.md`
- `docs/requisitos/01-normalizados/REQ-002-objetivos-requisitos-iniciais.md`
- Decisoes de governanca em `.specify/memory/constitution.md`

## Alinhamento com o projeto
- Stack vigente: React + Spring Boot + PostgreSQL.
- Termos e definicoes oficiais: `docs/governanca-ti/glossario-projeto.md`.
- Ordem de fonte de verdade: conforme `.specify/memory/constitution.md`.

## Escopo da SPEC 001

### Incluido
- Cadastro, consulta, atualizacao, exclusao/inativacao e reativacao de membros.
- Cadastro e consulta de torneios.
- Vinculacao membro <-> torneio.
- Controle de perfis de acesso (administrador, membro comum, visualizador externo).
- Autenticacao e recuperacao de senha por e-mail.
- Log basico de alteracoes.
- Listagens e relatorios simples iniciais.
- Base para integracoes simplificadas.
- Base para suporte a multiplas equipes/modalidades (escopo inicial, sem expansao indiscriminada).

### Fora de escopo desta SPEC
- Gestao financeira.
- Controle de patrimonio/equipamentos.
- Chat interno.
- Folha de pagamento.
- Emissao de documentos formais.

## Requisitos funcionais consolidados
- RF01 a RF15 conforme REQ-002.
- Obrigatoriedade adicional herdada das sugestoes de operabilidade em REQ-001:
  - acesso web multi-dispositivo;
  - validacoes de entrada completas;
  - confirmacao de exclusao e historico;
  - filtros de consulta/listagem;
  - logs basicos de auditoria;
  - rotina de backup;
  - interface responsiva e intuitiva.

## Requisitos nao funcionais consolidados
- RNF01 a RNF12 conforme REQ-002.
- Padrao de erro unico: `code`, `message`, `details`.
- Logs estruturados com `correlation-id` quando aplicavel.

## Regras de contrato
- Nenhum endpoint sera implementado sem contrato OpenAPI e DTO definidos em PLAN/TASKS.
- Nenhuma estrutura de banco sera implementada sem definicao explicita em TASKS.

## Impacto por camada
- Frontend (React): telas de autenticacao, membros, torneios, listagens/filtros, fluxos de permissao e validacoes de formulario.
- Backend (Spring Boot): contratos de API, servicos de dominio, seguranca por perfil, padrao de erro, auditoria e orquestracao.
- Banco (PostgreSQL): modelo relacional para membros/torneios/participacao/usuarios/perfis/logs, incluindo inativacao e historico.

## Decisoes aplicadas para prototipacao funcional
- DP-005 resolvido: politica de acesso por perfil definida.
  - Administrador: visualiza e edita todas as informacoes.
  - Membro: visualiza e edita apenas as proprias informacoes.
  - Visualizador: visualiza somente tabelas de torneio.
- DP-006 resolvido: integracao externa simplificada definida como adaptador local para MVP.
- DP-007 resolvido: cache de leitura em memoria no backend com TTL curto e invalidacao em escrita, sem offline transacional.

## Criterios de aceite da SPEC
- Existe PLAN vinculando arquitetura e contratos sem violar fontes de verdade.
- Existe TASKS cobrindo 100% dos requisitos consolidados desta SPEC.
- Nenhuma tarefa cria escopo fora desta SPEC sem nova decisao formal.
