# Fluxo de Atualizacao de Membros por Perfil (S004-T003)

## Escopo
Atualizacao de dados de membros com controle por perfil de acesso.

## Perfis e permissao
- `ADMIN`: pode atualizar qualquer membro.
- `MEMBER`: pode atualizar apenas o proprio cadastro.
- `VIEWER`: nao pode atualizar membro.

## Regras
1. Endpoint: `PATCH /members/{memberId}`.
2. Validar permissao antes de aplicar alteracoes.
3. Alteracoes devem manter regras de unicidade e validacao.
4. Registrar evento de auditoria para atualizacoes bem-sucedidas.

## Casos de erro
- Sem permissao: `403` (`AUTH_FORBIDDEN`).
- Membro nao encontrado: `404` (`MEMBER_NOT_FOUND`).
- Violacao de validacao: `400` (`VALIDATION_ERROR`).

## Aceite
- Cada perfil recebe comportamento esperado sem brecha de autorizacao.
- Atualizacao indevida por MEMBER em cadastro de terceiro e bloqueada.
