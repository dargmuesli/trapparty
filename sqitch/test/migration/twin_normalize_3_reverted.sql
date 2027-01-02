-- See twin_normalize_1_seed.sql for the order of the steps.
BEGIN;

DO $$
DECLARE
  _round2 JSONB;
BEGIN
  ASSERT to_regclass('trapparty.game_twin_player') IS NULL, 'the normalized tables survived';

  -- The document of a round with every field comes back as it was, apart from the order of the object keys, which JSONB does not keep anyway.
  ASSERT (SELECT "state" FROM trapparty.game_twin WHERE game_id = -2) = $json$
  {
    "players": {
      "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa": {"guestId": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa", "attendanceId": "a1a1a1a1-a1a1-4a1a-8a1a-a1a1a1a1a1a1", "name": "Anna", "arrivedAt": 1766000000000, "checkedOut": false, "searching": true, "seenAt": 1766000100123},
      "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb": {"guestId": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb", "name": "Ben", "checkedOut": true, "searching": false, "seenAt": 1766000200000},
      "cccccccc-cccc-4ccc-8ccc-cccccccccccc": {"guestId": "cccccccc-cccc-4ccc-8ccc-cccccccccccc", "name": "Cleo", "checkedOut": false, "searching": true, "seenAt": 1766000300000}
    },
    "pairs": [
      {"id": "11111111-1111-4111-8111-111111111111", "a": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa", "b": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb", "symbol": "🦊", "createdAt": 1766000010000, "points": 3, "matchedAt": 1766000150000,
       "clues": [
         {"by": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa", "name": "Cleo", "relation": "earlier"},
         {"by": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa", "name": "Cleo", "relation": "earlier"},
         {"by": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb", "name": "Anna", "relation": "later"}
       ]},
      {"id": "22222222-2222-4222-8222-222222222222", "a": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb", "b": "cccccccc-cccc-4ccc-8ccc-cccccccccccc", "symbol": "🐙", "createdAt": 1766000020000, "points": 2, "closedAt": 1766000250000, "clues": []}
    ],
    "scans": ["aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa|bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb"]
  }
  $json$::JSONB, 'round -2 does not roundtrip';

  ASSERT (SELECT "state" -> 'scans' FROM trapparty.game_twin WHERE game_id = -3) = (SELECT "state" -> 'scans' FROM trapparty.game_twin WHERE game_id = -2), 'every round of an event gets its scans';
  ASSERT (SELECT jsonb_array_length("state" -> 'pairs') FROM trapparty.game_twin WHERE game_id = -3) = 0, 'round -3 pairs';

  ASSERT (SELECT "state" #>> '{players,dddddddd-dddd-4ddd-8ddd-dddddddddddd,name}' FROM trapparty.game_twin WHERE game_id = -4) = '?', 'the nameless player stays';
  ASSERT (SELECT jsonb_array_length("state" -> 'pairs') FROM trapparty.game_twin WHERE game_id = -4) = 1, 'round -4 pairs';
END $$;

-- The migration test data is gone again, and with it the documents.
DELETE FROM trapparty.game WHERE id IN (-2, -3, -4, -5);
DELETE FROM trapparty.event WHERE id IN (-2, -3);

COMMIT;
