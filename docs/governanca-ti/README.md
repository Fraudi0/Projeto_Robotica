# Governanca de TI

## Metadados de Versão
- Versão do Sistema: 1.1
- Autores: Bruno Fraudio e Paola Dos Santos
- Data de atualização: 14/04/2026


## Objetivo
Concentrar registros formais de governanca, rastreabilidade e compliance do ciclo Spec Kit.

## Situacao atual do projeto
- Frontend local iniciado (prototipo funcional em `prototipo/` e app React em `frontend/`).
- Backend e banco definitivo ainda pendentes de implementacao.
- Operacao MVP permanece restrita a stack local.

## Regras funcionais vigentes no MVP
- Cadastro de campeonato na aba de torneios permitido apenas para perfil ADMIN.
- Cada campeonato deve ser criado com modalidade explicita.
- Participacao em campeonato exige vinculo previo do membro a uma equipe.
- Cada equipe possui exatamente um capitao responsavel por nome do robo, categoria e composicao da equipe.
- Cada equipe pode cadastrar varios robos em diferentes categorias.
- Catalogo de modalidades do MVP restrito a: Combate Antweight, Combate Beetleweight, Sumo Auto 500G e Sumo RC 500g.

## Artefatos
- `registro-rastreabilidade.md`
- `registro-decisoes-pendencias.md`
- `controle-mudancas.md`
- `matriz-conformidade.md`
- `glossario-projeto.md`

## Regra
Toda evolucao de SPEC/PLAN/TASKS deve refletir nestes registros.

## Padrao adicional
- A fase PLAN deve ser centralizada em `plans/` com vinculo explicito para a SPEC e TASK correspondente.
- A fase TASK deve ser centralizada em `tasks/` com vinculo explicito para a SPEC e PLAN correspondente.

