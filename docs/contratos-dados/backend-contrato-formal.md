# Contrato Formal do Backend (pré-implementação)

## Finalidade
Estabelecer regras formais e obrigatórias para implementação futura do backend, mantendo aderência aos artefatos de SPEC/PLAN/TASK.

## Escopo do contrato
- API REST conforme OpenAPI vigente.
- DTOs de entrada/saída vinculantes.
- Modelo de dados PostgreSQL com controle de migração por Flyway.
- Regras de segurança, rastreabilidade e observabilidade.

## Fontes de verdade
1. `.specify/memory/constitution.md`
2. `specs/*/spec.md`
3. `plans/*`
4. `tasks/*`
5. `docs/contratos-dados/openapi-inicial.yaml`

## Cláusulas técnicas obrigatórias
1. Nenhum endpoint fora de `openapi-inicial.yaml` pode ser implementado sem atualização formal do contrato.
2. Todo request/response deve ter DTO correspondente e nomeado no catálogo oficial.
3. Toda resposta de erro deve seguir `code`, `message`, `details`.
4. Endpoints protegidos devem validar autenticação e autorização por perfil.
5. Toda alteração relevante deve gerar evento auditável com correlation-id.

## Cláusulas legais e de conformidade (MVP)
1. Dados pessoais devem obedecer princípio de minimização (LGPD): coletar apenas o necessário para o objetivo funcional.
2. Senha nunca em texto puro: armazenamento apenas de hash seguro.
3. Logs não devem expor segredos, senha, token ou payload sensível completo.
4. Recuperação de senha deve ser de uso único e com expiração curta.
5. Acesso por perfil deve ser aplicado em backend (não apenas no frontend).

## Critérios de aceite para início do backend
- OpenAPI aprovado e versionado.
- DTOs mapeados endpoint a endpoint.
- Estratégia Flyway definida e validada.
- Checklists de conformidade e segurança preenchidos.
