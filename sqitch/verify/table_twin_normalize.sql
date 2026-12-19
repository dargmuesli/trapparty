BEGIN;

SELECT game_id, guest_id, attendance_id, name, arrived_at, checked_out, searching, seen_at FROM trapparty.game_twin_player WHERE FALSE;
SELECT id, game_id, guest_a, guest_b, symbol, points, created_at, matched_at, closed_at FROM trapparty.game_twin_pair WHERE FALSE;
SELECT pair_id, "position", by_guest_id, name, relation FROM trapparty.game_twin_clue WHERE FALSE;
SELECT event_id, guest_a, guest_b FROM trapparty.twin_scan WHERE FALSE;

DO $$
DECLARE
  _table TEXT;
BEGIN
  ASSERT to_regclass('trapparty.game_twin') IS NULL, 'the document table still exists';
  FOREACH _table IN ARRAY ARRAY['trapparty.game_twin_player', 'trapparty.game_twin_pair', 'trapparty.game_twin_clue', 'trapparty.twin_scan'] LOOP
    ASSERT (SELECT pg_catalog.has_table_privilege('trapparty_server', _table, 'SELECT')), _table;
    ASSERT NOT (SELECT pg_catalog.has_table_privilege('trapparty_anonymous', _table, 'SELECT')), _table;
    ASSERT NOT (SELECT pg_catalog.has_table_privilege('trapparty_postgraphile', _table, 'SELECT')), _table;
  END LOOP;
END $$;

ROLLBACK;
