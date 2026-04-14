# Regras de Validacao de Membros (S004-T001)

## Escopo
Cadastro de membro com validacoes em frontend e backend, garantindo consistencia e unicidade.

## Campos obrigatorios
- `fullName`
- `registration`
- `email`
- `roleInTeam`
- `course`

## Regras funcionais
1. `registration` deve ser unico (sistema inteiro).
2. `email` deve ter formato valido e ser unico.
3. `fullName` nao pode ser vazio e deve ter tamanho minimo de 3.
4. `roleInTeam` e `course` devem ser informados.
5. Campos com espacos excedentes devem ser normalizados (trim) antes da persistencia.

## Validacoes por camada
- Frontend:
  - bloqueio de submit em campos obrigatorios invalidos;
  - mensagens objetivas por campo;
  - mascaras e normalizacao simples.
- Backend:
  - validacao final de payload;
  - enforce de unicidade;
  - retorno de erro padronizado (`code`, `message`, `details`).
- Banco:
  - constraints UNIQUE em `registration` e `email`.

## Codigos de erro sugeridos
- `VALIDATION_ERROR`
- `MEMBER_DUPLICATE_REGISTRATION`
- `MEMBER_DUPLICATE_EMAIL`

## Aceite
- Tentativa de cadastro duplicado retorna `409`.
- Payload invalido retorna `400` com detalhes suficientes para correcao.
