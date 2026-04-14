# Fluxo de Recuperacao de Senha por E-mail (S003-T002)

## Escopo
- Solicitacao de recuperacao.
- Geracao de token de recuperacao com validade.
- Redefinicao segura de senha.

## Fluxo funcional
1. Usuario solicita recuperacao em `POST /auth/password-recovery/request`.
2. Backend gera token unico com tempo de expiracao.
3. Sistema envia e-mail com link/token de redefinicao.
4. Usuario envia nova senha com token em `POST /auth/password-recovery/reset`.
5. Backend valida token, expira token utilizado e atualiza `password_hash`.

## Regras
- Resposta de solicitacao nao deve expor existencia de e-mail cadastrado.
- Token deve ser de uso unico e curto prazo.
- Nova senha deve respeitar politica minima definida.

## Impacto por camada
- Frontend: telas de solicitacao e redefinicao com feedback seguro.
- Backend: geracao/validacao de token, envio de e-mail, atualizacao de senha.
- Banco: armazenamento seguro de hash e metadados de token de reset.
