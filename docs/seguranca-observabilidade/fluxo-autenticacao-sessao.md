# Fluxo de Autenticacao e Sessao (S003-T001)

## Escopo
- Login por e-mail e senha.
- Emissao de token bearer para sessao.
- Validacao de token em endpoints protegidos.

## Fluxo funcional
1. Usuario envia credenciais em `POST /auth/login`.
2. Backend valida e-mail, senha e status do usuario.
3. Backend emite token de acesso com perfil (`ADMIN`, `MEMBER`, `VIEWER`) e expiracao.
4. Frontend armazena token de forma segura e envia em `Authorization: Bearer <token>`.
5. Middleware de autenticacao valida token em cada endpoint protegido.

## Regras
- Credenciais invalidas retornam `401` com `ApiError`.
- Usuario inativo nao autentica.
- Token expirado retorna `401` com codigo especifico.

## Impacto por camada
- Frontend: formulario de login, gerenciamento de sessao, redirecionamento por perfil.
- Backend: endpoint de login, emissao/validacao de token, middleware de autenticacao.
- Banco: tabela `users` com credenciais e perfil.
