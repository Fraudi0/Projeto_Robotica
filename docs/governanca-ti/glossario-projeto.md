# Glossario do Projeto

## Metadados de Versão
- Versão do Sistema: 1.1
- Autores: Bruno Fraudio e Paola Dos Santos
- Data de atualização: 14/04/2026


## Objetivo
Padronizar linguagem e reduzir ambiguidade entre negocio, produto e tecnologia.

## Termos de governanca
- AS-IS: estado atual validado do processo/sistema antes de mudanca.
- TO-BE: estado alvo definido em especificacao aprovada.
- Fonte de verdade: ordem oficial de referencia documental definida na constituicao.
- Decisao Pendente: ponto sem definicao formal que nao pode ser implementado por suposicao.
- Rastreabilidade: ligacao verificavel entre requisito, SPEC, PLAN, TASK e codigo.
- Mudanca minima segura: menor alteracao que entrega valor sem ampliar risco desnecessariamente.

## Termos de ciclo Spec Kit
- SPEC: documento de escopo, objetivo, regras e criterio de aceite.
- PLAN: sequenciamento de execucao, riscos e mitigacoes.
- TASK: unidade executavel com impacto, criterio de aceite e evidencia.
- Evidencia: artefato verificavel que comprova conclusao da task.
- Gate: criterio de passagem para proxima fase.

## Termos de arquitetura
- Frontend: aplicacao React para interface, validacao local e fluxo de usuario.
- Backend: servicos Spring Boot com regras de negocio e contratos de API.
- Banco: PostgreSQL com modelo relacional, constraints e auditoria.
- Contrato de API: definicao OpenAPI de endpoints, payloads e respostas.
- DTO: objeto de transferencia de dados de entrada/saida da API.

## Termos de seguranca e observabilidade
- Autenticacao: verificacao de identidade do usuario.
- Autorizacao: definicao do que cada perfil pode executar.
- Perfil: papel de acesso (administrador, membro comum, visualizador externo).
- Correlation-ID: identificador unico para rastrear uma requisicao ponta a ponta.
- Erro padrao: estrutura obrigatoria com `code`, `message`, `details`.

## Termos de dados e operacao
- Inativacao: desabilitacao logica do registro com preservacao de historico.
- Exclusao: remocao de registro, permitida apenas quando previsto por regra explicita.
- Backup: copia de seguranca consistente dos dados.
- Restore: restauracao de backup em ambiente controlado.
- Runbook: procedimento operacional detalhado de rollout/rollback.

## Termos de dominio
- Membro: integrante da equipe de robotica com cadastro institucional.
- Torneio: evento competitivo registrado com data, local, categoria e resultado.
- Campeonato: entidade operacional equivalente ao torneio cadastrado na aba de torneios.
- Modalidade: tipo de disputa do campeonato (ex.: Linha, Resgate, Sumo, Seguidor, Prototipo).
- Equipe: agrupamento de membros aptos a competir em campeonato.
- Capitao: membro responsavel por configurar dados da equipe (robo, categoria e participantes).
- Robo: identificacao do robo utilizado pela equipe na modalidade definida.
- Participacao: vinculo entre membro e torneio com papel no evento.
- Relatorio inicial: listagem operacional basica prevista na primeira entrega.
- Integracao simplificada: interface minima para interoperabilidade sem acoplamento forte na fase 1.

## Regra de uso
Sempre preferir os termos deste glossario em SPECs, PLANs, TASKs e registros de governanca.

