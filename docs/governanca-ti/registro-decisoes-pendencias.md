# Registro de Decisoes e Pendencias

## Metadados de Versão
- Versão do Sistema: 1.1
- Autores: Bruno Fraudio e Paola Dos Santos
- Data de atualização: 14/04/2026


## Decisoes vigentes
- D001: Stack oficial da fase atual: React + Spring Boot + PostgreSQL.
- D002: Sugestoes de operabilidade tornam-se obrigatorias na primeira onda de entrega.
- D003: Integracoes, relatorios e base para multiplas equipes entram na primeira SPEC.
- D004: Nenhuma implementacao fora da TASK canonica da SPEC ativa em `tasks/`.
- D005: Politica de acesso por perfil definida.
	- Administrador: acesso total de visualizacao e edicao.
	- Membro: edita apenas as proprias informacoes.
	- Visualizador: somente visualizacao das tabelas de torneio.
- D006: Integracao externa simplificada para MVP local definida como adaptador local (sem dependencia externa real).
	- Contrato de integracao mantido estavel para futura troca por endpoint operacional.
- D007: Cache para MVP local definido como cache de leitura em memoria no backend (TTL curto + invalidacao em escrita), sem modo offline transacional.
- D008: Execucao do projeto restrita a stack local durante a fase MVP.
	- Frontend, backend e PostgreSQL devem operar localmente ate liberacao formal.
	- Ambientes externos e integracoes reais permanecem fora desta fase.
- D009: Frontend do MVP iniciado em duas trilhas locais complementares.
	- Prototipo funcional em `prototipo/` para validacao de fluxo e UX.
	- Aplicacao React em `frontend/` para evolucao incremental e futura integracao com backend.
	- Enquanto o backend nao estiver ativo, a camada React permanece com mocks locais controlados.
- D010: Criacao de campeonatos na aba de torneios permitida somente para perfil ADMIN.
	- Cadastro de campeonato deve exigir uma ou mais modalidades e data do evento.
- D011: Participacao de membro em campeonato exige vinculo obrigatorio a uma equipe.
	- Membro sem equipe nao pode ser vinculado a campeonato.
	- Categoria da equipe deve ser compativel com a modalidade do campeonato.
- D012: Cada equipe deve possuir exatamente um capitao.
	- Capitao pode definir nome do robo e categoria da equipe.
	- Capitao pode adicionar membros participantes da equipe, respeitando politicas de status e vinculo unico.
- D013: Cada equipe pode cadastrar varios robos em categorias distintas.
	- Participacao em campeonato exige ao menos um robo da equipe com categoria compativel com ao menos uma modalidade do campeonato.
	- Modalidades autorizadas no MVP: Combate Antweight, Combate Beetleweight, Sumo Auto 500G e Sumo RC 500g.
- D014: Na sessao de membro, apenas o capitao da equipe correspondente pode inscrever robo em campeonato.
	- Perfil MEMBER sem papel de capitao nao pode inscrever equipe/robo em campeonato.
	- Perfil MEMBER com papel de capitao pode gerenciar somente membros da propria equipe.
	- Regra de vinculo unico mantida: cada membro pode participar de apenas uma equipe.

## Pendencias abertas
- Nenhuma pendencia critica aberta para inicio da implementacao de backend local.

## Pendencias de evolucao (nao bloqueantes)
- E001: Revisar TTL de cache apos medicao de carga em ambiente de homologacao.
- E002: Planejar migracao do adaptador local para integracao externa operacional em fase posterior.

## Regra de tratamento
- Pendencia nao resolvida nao pode virar implementacao de escopo sensivel.
- Cada pendencia deve ter origem, impacto por camada e decisor responsavel.

