BEGIN;

SELECT vibetype_event_id FROM trapparty.event WHERE FALSE;

DO $$
BEGIN
  ASSERT (SELECT pg_catalog.has_column_privilege('trapparty_server', 'trapparty.event', 'vibetype_event_id', 'SELECT'));
  ASSERT NOT (SELECT pg_catalog.has_column_privilege('trapparty_anonymous', 'trapparty.event', 'vibetype_event_id', 'SELECT'));
  ASSERT NOT (SELECT pg_catalog.has_column_privilege('trapparty_server', 'trapparty.event', 'discord_invite_code', 'SELECT'));
END $$;

ROLLBACK;
