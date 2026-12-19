-- See twin_normalize_1_seed.sql for the order of the steps.
BEGIN;

DO $$
BEGIN
  ASSERT to_regclass('trapparty.game_twin') IS NULL, 'the document table survived';

  ASSERT (SELECT count(*) FROM trapparty.game_twin_player WHERE game_id = -2) = 3, 'round -2 players';
  ASSERT (SELECT count(*) FROM trapparty.game_twin_player WHERE game_id = -3) = 1, 'round -3 players';
  ASSERT (SELECT count(*) FROM trapparty.game_twin_player WHERE game_id = -5) = 0, 'round -5 players';
  ASSERT (
    SELECT (attendance_id, name, arrived_at, checked_out, searching, seen_at)
    FROM trapparty.game_twin_player WHERE game_id = -2 AND guest_id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'
  ) IS NOT DISTINCT FROM ROW('a1a1a1a1-a1a1-4a1a-8a1a-a1a1a1a1a1a1'::UUID, 'Anna'::TEXT, to_timestamp(1766000000), FALSE, TRUE, to_timestamp(1766000100.123)),
    'a player with every field';
  ASSERT (
    SELECT (attendance_id, arrived_at, checked_out, searching)
    FROM trapparty.game_twin_player WHERE game_id = -2 AND guest_id = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb'
  ) IS NOT DISTINCT FROM ROW(NULL::UUID, NULL::TIMESTAMP WITH TIME ZONE, TRUE, FALSE), 'a player without optional fields';

  ASSERT (SELECT count(*) FROM trapparty.game_twin_pair WHERE game_id = -2) = 2, 'round -2 pairs';
  ASSERT (
    SELECT (guest_a, guest_b, symbol, points, created_at, matched_at, closed_at)
    FROM trapparty.game_twin_pair WHERE id = '11111111-1111-4111-8111-111111111111'
  ) IS NOT DISTINCT FROM ROW('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'::UUID, 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb'::UUID, '🦊'::TEXT, 3, to_timestamp(1766000010), to_timestamp(1766000150), NULL::TIMESTAMP WITH TIME ZONE),
    'a matched pair';
  ASSERT (SELECT closed_at FROM trapparty.game_twin_pair WHERE id = '22222222-2222-4222-8222-222222222222') = to_timestamp(1766000250), 'a closed pair';

  ASSERT (
    SELECT array_agg("position" || ':' || name || ':' || relation ORDER BY "position")
    FROM trapparty.game_twin_clue WHERE pair_id = '11111111-1111-4111-8111-111111111111'
  ) = ARRAY['0:Cleo:earlier', '1:Cleo:earlier', '2:Anna:later'], 'clues keep their order, repeats included';
  ASSERT (SELECT count(*) FROM trapparty.game_twin_clue WHERE pair_id = '22222222-2222-4222-8222-222222222222') = 0, 'a pair without clues';

  ASSERT (SELECT count(*) FROM trapparty.twin_scan WHERE event_id = -2) = 1, 'the scans of two rounds merge';

  -- the edge cases of round -4
  ASSERT (SELECT checked_out FROM trapparty.game_twin_player WHERE game_id = -4 AND guest_id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa') = FALSE, 'a missing checkedOut defaults';
  ASSERT (SELECT name FROM trapparty.game_twin_player WHERE game_id = -4 AND guest_id = 'dddddddd-dddd-4ddd-8ddd-dddddddddddd') = '?', 'a guest without a player becomes a nameless player';
  ASSERT (SELECT count(*) FROM trapparty.game_twin_pair WHERE game_id = -4) = 1, 'unusable pairs are dropped';
  ASSERT (SELECT count(*) FROM trapparty.game_twin_clue WHERE pair_id = '33333333-3333-4333-8333-333333333333') = 1, 'a clue with an unknown relation is dropped';
  ASSERT (SELECT array_agg(guest_a || '|' || guest_b) FROM trapparty.twin_scan WHERE event_id = -3)
    = ARRAY['aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa|bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb'], 'scans are ordered, and malformed ones dropped';
END $$;

ROLLBACK;
