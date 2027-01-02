-- Tests the data migration of table_twin_normalize; run each step as the postgres user with: psql -v ON_ERROR_STOP=1 -f <file>
--   1. sqitch deploy --to table_twin
--   2. twin_normalize_1_seed.sql      (JSONB rounds as the old store wrote them)
--   3. sqitch deploy                  (the migration)
--   4. twin_normalize_2_deployed.sql  (the normalized rows)
--   5. sqitch revert -y --to table_twin
--   6. twin_normalize_3_reverted.sql  (the JSONB roundtrip, and cleanup)
-- The files stay out of the test/*.sql glob, as they only make sense in this order.
BEGIN;

INSERT INTO trapparty.event (id, name, start, vibetype_event_id) VALUES
  (-2, 'migration', now(), '33333333-3333-4333-8333-333333333332'),
  (-3, 'migration edge cases', now(), '33333333-3333-4333-8333-333333333331');
INSERT INTO trapparty.game (id, event_id, type, name, is_active) VALUES
  (-2, -2, 'twin', 'Trap Twin', FALSE),
  (-3, -2, 'twin', 'Trap Twin 2', TRUE),
  (-4, -3, 'twin', 'Trap Twin', TRUE),
  (-5, -3, 'twin', 'Trap Twin 2', FALSE);

-- Round -2 holds every field and is expected to roundtrip unchanged.
-- Guests: a = aaaaaaaa-..., b = bbbbbbbb-..., c = cccccccc-...
INSERT INTO trapparty.game_twin (game_id, "state") VALUES (-2, $json$
{
  "players": {
    "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa": {
      "guestId": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
      "attendanceId": "a1a1a1a1-a1a1-4a1a-8a1a-a1a1a1a1a1a1",
      "name": "Anna",
      "arrivedAt": 1766000000000,
      "checkedOut": false,
      "searching": true,
      "seenAt": 1766000100123
    },
    "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb": {
      "guestId": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
      "name": "Ben",
      "checkedOut": true,
      "searching": false,
      "seenAt": 1766000200000
    },
    "cccccccc-cccc-4ccc-8ccc-cccccccccccc": {
      "guestId": "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
      "name": "Cleo",
      "checkedOut": false,
      "searching": true,
      "seenAt": 1766000300000
    }
  },
  "pairs": [
    {
      "id": "11111111-1111-4111-8111-111111111111",
      "a": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
      "b": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
      "symbol": "🦊",
      "createdAt": 1766000010000,
      "points": 3,
      "matchedAt": 1766000150000,
      "clues": [
        {"by": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa", "name": "Cleo", "relation": "earlier"},
        {"by": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa", "name": "Cleo", "relation": "earlier"},
        {"by": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb", "name": "Anna", "relation": "later"}
      ]
    },
    {
      "id": "22222222-2222-4222-8222-222222222222",
      "a": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
      "b": "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
      "symbol": "🐙",
      "createdAt": 1766000020000,
      "points": 2,
      "closedAt": 1766000250000,
      "clues": []
    }
  ],
  "scans": ["aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa|bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb"]
}
$json$);

-- Round -3 follows round -2 in the same event and repeats its scans, as every round of an event loaded them.
INSERT INTO trapparty.game_twin (game_id, "state") VALUES (-3, $json$
{
  "players": {
    "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa": {
      "guestId": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
      "name": "Anna",
      "checkedOut": false,
      "searching": false,
      "seenAt": 1766001000000
    }
  },
  "pairs": [],
  "scans": ["aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa|bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb"]
}
$json$);

-- Round -4 holds what the migration has to repair or drop: a missing checkedOut, a pair with a guest that is no player,
-- a pair of a guest with itself, a pair without an id, a clue with an unknown relation, a reversed, a malformed and a self scan.
INSERT INTO trapparty.game_twin (game_id, "state") VALUES (-4, $json$
{
  "players": {
    "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa": {
      "guestId": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
      "name": "Anna",
      "searching": true,
      "seenAt": 1766002000000
    }
  },
  "pairs": [
    {
      "id": "33333333-3333-4333-8333-333333333333",
      "a": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
      "b": "dddddddd-dddd-4ddd-8ddd-dddddddddddd",
      "symbol": "🐝",
      "createdAt": 1766002010000,
      "points": 1,
      "clues": [
        {"by": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa", "name": "Dora", "relation": "later"},
        {"by": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa", "name": "Dora", "relation": "sideways"}
      ]
    },
    {
      "id": "44444444-4444-4444-8444-444444444441",
      "a": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
      "b": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
      "symbol": "🦉",
      "createdAt": 1766002020000,
      "points": 1,
      "clues": []
    },
    {
      "a": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
      "b": "dddddddd-dddd-4ddd-8ddd-dddddddddddd",
      "symbol": "🐢",
      "createdAt": 1766002030000,
      "points": 1,
      "clues": []
    }
  ],
  "scans": [
    "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb|aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
    "not-a-guest|aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
    "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa|aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa"
  ]
}
$json$);

-- Round -5 was started but never played.
INSERT INTO trapparty.game_twin (game_id, "state") VALUES (-5, '{"players": {}, "pairs": [], "scans": []}');

COMMIT;
