# Checklist - Pronto para Implementar Backend

## Gate de contrato
- [ ] OpenAPI atualizado e aprovado (`openapi-inicial.yaml`).
- [ ] Catálogo de DTOs confirmado (`dto-catalogo.md`).
- [ ] Especificação vinculante de DTOs aprovada (`dto-especificacao-vinculante.md`).

## Gate de dados
- [ ] Dicionário de dados aprovado (`dicionario-dados-postgresql.md`).
- [ ] Estratégia Flyway aprovada (`flyway-politica-migracoes.md`).
- [ ] Plano de backup/restore referenciado antes da primeira migration.

## Gate de segurança e legal
- [ ] Erro padrão (`code`, `message`, `details`) garantido.
- [ ] Política de logs sem dados sensíveis validada.
- [ ] Regras mínimas LGPD (minimização e proteção de dados) contempladas.
- [ ] Matriz de autorização por perfil aplicada no backend.

## Gate de rastreabilidade
- [ ] Endpoint -> DTO -> Tabela -> Task mapeados.
- [ ] Critérios de aceite por task definidos.
- [ ] Evidências de validação preparadas para homologação.
