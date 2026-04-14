-- SPEC 002 / S002-T004
-- Criacao inicial de schema para MVP

CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  profile VARCHAR(20) NOT NULL CHECK (profile IN ('ADMIN', 'MEMBER', 'VIEWER')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE members (
  id UUID PRIMARY KEY,
  full_name VARCHAR(180) NOT NULL,
  registration VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(160) NOT NULL UNIQUE,
  phone VARCHAR(30),
  role_in_team VARCHAR(80) NOT NULL,
  course VARCHAR(120) NOT NULL,
  status VARCHAR(20) NOT NULL CHECK (status IN ('ACTIVE', 'INACTIVE')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE tournaments (
  id UUID PRIMARY KEY,
  name VARCHAR(180) NOT NULL,
  event_date DATE NOT NULL,
  location VARCHAR(180) NOT NULL,
  category VARCHAR(100) NOT NULL,
  result_summary TEXT,
  status VARCHAR(20) NOT NULL CHECK (status IN ('ACTIVE', 'INACTIVE')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE participations (
  id UUID PRIMARY KEY,
  tournament_id UUID NOT NULL,
  member_id UUID NOT NULL,
  event_role VARCHAR(80) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT fk_participations_tournament
    FOREIGN KEY (tournament_id) REFERENCES tournaments(id),
  CONSTRAINT fk_participations_member
    FOREIGN KEY (member_id) REFERENCES members(id),
  CONSTRAINT uq_participations_tournament_member
    UNIQUE (tournament_id, member_id)
);

CREATE TABLE audit_logs (
  id UUID PRIMARY KEY,
  entity_name VARCHAR(80) NOT NULL,
  entity_id UUID NOT NULL,
  action_type VARCHAR(40) NOT NULL,
  performed_by_user_id UUID,
  details_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT fk_audit_logs_user
    FOREIGN KEY (performed_by_user_id) REFERENCES users(id)
);

CREATE INDEX idx_members_status ON members(status);
CREATE INDEX idx_members_full_name ON members(full_name);
CREATE INDEX idx_tournaments_event_date ON tournaments(event_date);
CREATE INDEX idx_participations_tournament_id ON participations(tournament_id);
CREATE INDEX idx_participations_member_id ON participations(member_id);
CREATE INDEX idx_audit_logs_entity ON audit_logs(entity_name, entity_id);
