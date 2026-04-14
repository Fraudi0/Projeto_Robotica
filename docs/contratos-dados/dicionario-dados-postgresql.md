# Dicionario de Dados - PostgreSQL (MVP)

## Objetivo
Definir entidades, chaves, constraints e relacoes para o escopo inicial.

## Convencoes
- PK primaria: `id UUID`.
- Soft delete/inativacao por coluna `status` quando aplicavel.
- Auditoria minima com registro de entidade, acao e usuario responsavel.

## Tabelas

### users
- Finalidade: credenciais e controle de acesso.
- Colunas:
  - `id` UUID PK
  - `email` VARCHAR(160) NOT NULL UNIQUE
  - `password_hash` VARCHAR(255) NOT NULL
  - `profile` VARCHAR(20) NOT NULL CHECK IN (ADMIN, MEMBER, VIEWER)
  - `is_active` BOOLEAN NOT NULL DEFAULT TRUE
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()

### members
- Finalidade: cadastro de membros da equipe.
- Colunas:
  - `id` UUID PK
  - `full_name` VARCHAR(180) NOT NULL
  - `registration` VARCHAR(50) NOT NULL UNIQUE
  - `email` VARCHAR(160) NOT NULL UNIQUE
  - `phone` VARCHAR(30) NULL
  - `role_in_team` VARCHAR(80) NOT NULL
  - `course` VARCHAR(120) NOT NULL
  - `status` VARCHAR(20) NOT NULL CHECK IN (ACTIVE, INACTIVE)
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()

### tournaments
- Finalidade: cadastro de torneios e resultados iniciais.
- Colunas:
  - `id` UUID PK
  - `name` VARCHAR(180) NOT NULL
  - `event_date` DATE NOT NULL
  - `location` VARCHAR(180) NOT NULL
  - `category` VARCHAR(100) NOT NULL
  - `result_summary` TEXT NULL
  - `status` VARCHAR(20) NOT NULL CHECK IN (ACTIVE, INACTIVE)
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()

### participations
- Finalidade: vinculo membro x torneio.
- Colunas:
  - `id` UUID PK
  - `tournament_id` UUID NOT NULL FK -> tournaments(id)
  - `member_id` UUID NOT NULL FK -> members(id)
  - `event_role` VARCHAR(80) NOT NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- Constraints:
  - UNIQUE (`tournament_id`, `member_id`)

### audit_logs
- Finalidade: trilha basica de auditoria.
- Colunas:
  - `id` UUID PK
  - `entity_name` VARCHAR(80) NOT NULL
  - `entity_id` UUID NOT NULL
  - `action_type` VARCHAR(40) NOT NULL
  - `performed_by_user_id` UUID NULL FK -> users(id)
  - `details_json` JSONB NOT NULL DEFAULT '{}'::jsonb
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()

## Relacoes principais
- `participations.tournament_id` -> `tournaments.id`
- `participations.member_id` -> `members.id`
- `audit_logs.performed_by_user_id` -> `users.id`

## Indices recomendados (MVP)
- `members(status)`
- `members(full_name)`
- `tournaments(event_date)`
- `participations(tournament_id)`
- `participations(member_id)`
- `audit_logs(entity_name, entity_id)`
