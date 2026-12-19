BEGIN;

DO $$
BEGIN
  ASSERT (SELECT pg_catalog.pg_has_role('trapparty_server', 'USAGE'));
  ASSERT (SELECT pg_catalog.has_schema_privilege('trapparty_server', 'trapparty', 'USAGE'));
END $$;

ROLLBACK;
