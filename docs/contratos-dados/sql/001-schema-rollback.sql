-- SPEC 002 / S002-T004
-- Rollback da criacao inicial de schema para MVP

DROP INDEX IF EXISTS idx_audit_logs_entity;
DROP INDEX IF EXISTS idx_participations_member_id;
DROP INDEX IF EXISTS idx_participations_tournament_id;
DROP INDEX IF EXISTS idx_tournaments_event_date;
DROP INDEX IF EXISTS idx_members_full_name;
DROP INDEX IF EXISTS idx_members_status;

DROP TABLE IF EXISTS audit_logs;
DROP TABLE IF EXISTS participations;
DROP TABLE IF EXISTS tournaments;
DROP TABLE IF EXISTS members;
DROP TABLE IF EXISTS users;
