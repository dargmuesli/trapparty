BEGIN;

SELECT game_id, "state", updated_at FROM trapparty.game_twin WHERE FALSE;
SELECT token, event_id, guest_id, created_at FROM trapparty.twin_session WHERE FALSE;
SELECT event_id, guest_id, created_at FROM trapparty.twin_claim WHERE FALSE;

DO $$
DECLARE
  _table TEXT;
BEGIN
  FOREACH _table IN ARRAY ARRAY['trapparty.game_twin', 'trapparty.twin_session', 'trapparty.twin_claim'] LOOP
    ASSERT (SELECT pg_catalog.has_table_privilege('trapparty_server', _table, 'SELECT')), _table;
    ASSERT NOT (SELECT pg_catalog.has_table_privilege('trapparty_anonymous', _table, 'SELECT')), _table;
    ASSERT NOT (SELECT pg_catalog.has_table_privilege('trapparty_postgraphile', _table, 'SELECT')), _table;
  END LOOP;
  ASSERT (SELECT pg_catalog.has_column_privilege('trapparty_server', 'trapparty.game', 'is_active', 'UPDATE'));
  ASSERT NOT (SELECT pg_catalog.has_column_privilege('trapparty_server', 'trapparty.game', 'name', 'UPDATE'));
  ASSERT NOT (SELECT pg_catalog.has_table_privilege('trapparty_server', 'trapparty.player', 'SELECT'));
END $$;

ROLLBACK;
