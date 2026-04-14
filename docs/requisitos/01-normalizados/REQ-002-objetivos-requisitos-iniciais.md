# REQ-002 - Objetivos e Requisitos Iniciais

## Metadados
- Fonte original: `docs/requisitos/00-originais/robotica_objetivos_requisitos.docx`
- Tipo de fonte: objetivo do sistema + requisitos iniciais
- Status da normalizacao: concluida
- Nota de alinhamento tecnico: a stack desta iniciativa foi definida em governanca como React + Spring Boot + PostgreSQL.

## Objetivo geral normalizado
Desenvolver sistema para cadastro e gerenciamento de membros da equipe de robotica universitaria, com centralizacao de dados, registro de participacao em torneios e suporte a administracao da equipe.

## Escopo inicial (normalizado)

### Incluido
- CRUD de membros.
- Listagem de membros ativos/inativos.
- Registro de participacao em torneios.
- Controle de perfis de acesso.
- Autenticacao por login e senha.
- Rastreabilidade basica de alteracoes.

### Incluido de forma simplificada
- Relatorios/listagens de participacao.
- Exportacao de dados (futuro/progressivo).
- Integracao com sistemas externos de competicao (inicialmente simplificada).
- Controle de presenca em treinos (inicialmente simplificado).

### Fora do escopo inicial
- Gestao financeira.
- Controle de patrimonio/equipamentos.
- Integracao completa com plataformas externas de inscricao.
- Comunicacao interna/chat.
- Folha de pagamento.
- Emissao de documentos formais.

## Requisitos funcionais catalogados (RF)
- RF01: cadastrar membros com campos obrigatorios (nome, matricula, curso, e-mail, telefone, funcao, data ingresso).
- RF02: validar unicidade da matricula.
- RF03: consultar membro por nome/matricula/funcao.
- RF04: listar membros ativos com filtros.
- RF05: atualizar dados com controle por perfil.
- RF06: excluir ou inativar com confirmacao.
- RF07: manter historico de inativos com reativacao.
- RF08: cadastrar torneios (nome, data, local, categoria, resultado).
- RF09: vincular membros a torneios com funcao no evento.
- RF10: consultar participantes por torneio e torneios por membro.
- RF11: perfis de acesso (administrador, membro comum, visualizador externo).
- RF12: autenticar acesso por login/senha.
- RF13: recuperar senha por e-mail cadastrado.
- RF14: registrar log basico (usuario, data/hora, tipo de alteracao).
- RF15: gerar listagens simples de membros e torneios, com exportacao futura.

## Requisitos nao funcionais catalogados (RNF)
- RNF01: responsividade (desktop/tablet/mobile).
- RNF02: usabilidade com fluxos curtos e objetivos.
- RNF03: seguranca por autenticacao e perfis.
- RNF04: auditoria basica de operacoes relevantes.
- RNF05: persistencia de dados.
- RNF06: rotina de backup periodico.
- RNF07: desempenho adequado sem lentidao perceptivel em operacoes comuns.
- RNF08: evolucao futura sem reescrita completa para suportar crescimento.
- RNF09: mensagens de erro claras sem expor detalhes tecnicos internos.
- RNF10: organizacao em camadas coerentes.
- RNF11: nomenclatura aderente ao contexto da equipe.
- RNF12: manutencao academica e expansao futura com baixo acoplamento.

## Requisitos operacionais de uso
- Deve existir pelo menos um administrador.
- Cadastro de novo membro em poucos passos.
- Listagem de membros como ponto de partida apos login.
- Participacao em torneio vinculada a cadastro existente de membro.
- Exclusao deve oferecer alternativa de inativacao.
- Operacao via navegador (rede local/internet conforme implantacao).
- Consultas/listagens disponiveis para perfis restritos.
- Reutilizacao institucional em competicoes futuras.

## Perguntas abertas na propria fonte
- Volume atual e crescimento esperado de membros.
- Quantidade de administradores.
- Suporte a multiplas equipes/modalidades no inicio.
- Campos sensiveis com restricao adicional.
- Profundidade dos dados de participacao em torneios.
- Escopo exato de acesso do visualizador externo.
- Necessidade de integracoes com plataformas existentes.
- Autoinscricao de membros vs cadastro apenas por admin.
- Notificacoes por e-mail.
- Politica de acesso de membros inativos.

## Evidencias textuais da fonte
- O documento afirma que os requisitos "ainda podem ser refinados".
- O documento afirma que nao substitui entrevistas e alinhamento posterior.
