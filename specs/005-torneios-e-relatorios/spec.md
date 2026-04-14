# SPEC 005 - Torneios, Participacao e Relatorios Iniciais

## Vinculo
- Origem: decomposicao da SPEC 001.
- Tasks-matriz: T013, T014, T015, T016, T017.

## Objetivo
Garantir visibilidade operacional da equipe por torneio e por membro, com auditoria e relatorios basicos.

## Alinhamento com o projeto
- Stack vigente: React + Spring Boot + PostgreSQL.
- Fonte de verdade e governanca: `.specify/memory/constitution.md`.
- Terminologia oficial: `docs/governanca-ti/glossario-projeto.md`.

## Escopo
- Cadastro/consulta de torneios.
- Vinculo de membros a torneios.
- Consultas cruzadas.
- Auditoria basica de alteracoes.
- Relatorios/listagens iniciais.

## Impacto por camada
- Frontend: telas de torneios, vinculos, consultas e relatorios.
- Backend: regras de associacao e historico de alteracoes.
- Banco: tabelas de torneio/participacao/auditoria e indices de consulta.

## Criterios de aceite
- Consultas cruzadas corretas com filtros e paginacao basica.
- Logs de alteracao disponiveis para eventos relevantes.
- Relatorios minimos acessiveis por perfil permitido.
