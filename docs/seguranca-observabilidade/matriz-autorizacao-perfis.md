# Matriz de Autorizacao por Perfil (S003-T003)

## Perfis
- `ADMIN`: acesso total de visualizacao e edicao.
- `MEMBER`: edita apenas os proprios dados; visualiza dados permitidos de operacao.
- `VIEWER`: apenas visualizacao de torneios e tabelas relacionadas.

## Matriz por capacidade

| Capacidade | ADMIN | MEMBER | VIEWER |
|---|---|---|---|
| Login | Sim | Sim | Sim |
| Recuperar senha | Sim | Sim | Sim |
| Listar membros | Sim | Restrito* | Nao |
| Consultar membro por id | Sim | Proprio** | Nao |
| Criar membro | Sim | Nao | Nao |
| Atualizar membro | Sim | Proprio** | Nao |
| Inativar/Reativar membro | Sim | Nao | Nao |
| Listar torneios | Sim | Sim | Sim |
| Criar/Editar/Inativar torneio | Sim | Nao | Nao |
| Vincular membro a torneio | Sim | Nao | Nao |
| Consultas cruzadas (membro x torneio) | Sim | Sim (leitura) | Sim (leitura torneio) |
| Visualizar auditoria | Sim | Nao | Nao |

## Regras complementares
- * Restrito: MEMBER visualiza somente subconjunto autorizado pela politica de negocio.
- ** Proprio: operacoes permitidas somente quando `memberId` pertence ao usuario autenticado.
- Toda negacao de acesso retorna `403` padronizado.

## Validacao
- A matriz deve ser validada por testes de autorizacao por endpoint/perfil.
