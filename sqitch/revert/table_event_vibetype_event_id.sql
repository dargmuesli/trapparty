BEGIN;

REVOKE SELECT (id, "name", vibetype_event_id) ON TABLE trapparty.event FROM trapparty_server;
ALTER TABLE trapparty.event DROP COLUMN vibetype_event_id;

COMMIT;
