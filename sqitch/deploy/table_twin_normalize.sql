BEGIN;

-- Per round, who plays. Guests are vibetype guests and not trapparty players, so there is no foreign key for them.
CREATE TABLE trapparty.game_twin_player (
  game_id        INT NOT NULL REFERENCES trapparty.game(id) ON DELETE CASCADE,
  guest_id       UUID NOT NULL,
  attendance_id  UUID,
  name           TEXT NOT NULL,
  arrived_at     TIMESTAMP WITH TIME ZONE,
  checked_out    BOOLEAN NOT NULL DEFAULT FALSE,
  searching      BOOLEAN NOT NULL,
  seen_at        TIMESTAMP WITH TIME ZONE NOT NULL,
  PRIMARY KEY (game_id, guest_id)
);

COMMENT ON TABLE trapparty.game_twin_player IS E'@behavior -*\nThe players of a Trap Twin round. Only the server reads it.';

CREATE TABLE trapparty.game_twin_pair (
  id          UUID PRIMARY KEY,
  game_id     INT NOT NULL REFERENCES trapparty.game(id) ON DELETE CASCADE,
  guest_a     UUID NOT NULL,
  guest_b     UUID NOT NULL,
  symbol      TEXT NOT NULL,
  points      INT NOT NULL,
  created_at  TIMESTAMP WITH TIME ZONE NOT NULL,
  matched_at  TIMESTAMP WITH TIME ZONE,
  closed_at   TIMESTAMP WITH TIME ZONE,
  FOREIGN KEY (game_id, guest_a) REFERENCES trapparty.game_twin_player(game_id, guest_id) ON DELETE CASCADE,
  FOREIGN KEY (game_id, guest_b) REFERENCES trapparty.game_twin_player(game_id, guest_id) ON DELETE CASCADE,
  CONSTRAINT game_twin_pair_distinct CHECK (guest_a <> guest_b)
);

CREATE INDEX idx_game_twin_pair_game_id ON trapparty.game_twin_pair (game_id);

COMMENT ON TABLE trapparty.game_twin_pair IS E'@behavior -*\nThe twins of a Trap Twin round. It reveals who is whose twin, so only the server reads it.';

-- A pair's clues in the order they were given; the same clue can repeat, so the position is the key.
CREATE TABLE trapparty.game_twin_clue (
  pair_id      UUID NOT NULL REFERENCES trapparty.game_twin_pair(id) ON DELETE CASCADE,
  "position"   INT NOT NULL,
  by_guest_id  UUID NOT NULL,
  name         TEXT NOT NULL,
  relation     TEXT NOT NULL CHECK (relation IN ('earlier', 'later')),
  PRIMARY KEY (pair_id, "position")
);

COMMENT ON TABLE trapparty.game_twin_clue IS E'@behavior -*\nThe clues a guest got for a twin by scanning a wrong guest. It reveals who is whose twin, so only the server reads it.';

-- Who already met carries across the rounds of an event, so scans belong to the event.
CREATE TABLE trapparty.twin_scan (
  event_id  INT NOT NULL REFERENCES trapparty.event(id) ON DELETE CASCADE,
  guest_a   UUID NOT NULL,
  guest_b   UUID NOT NULL,
  PRIMARY KEY (event_id, guest_a, guest_b),
  CONSTRAINT twin_scan_ordered CHECK (guest_a < guest_b)
);

COMMENT ON TABLE trapparty.twin_scan IS E'@behavior -*\nThe guests of an event who scanned each other, as they most likely know each other already.';

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE trapparty.game_twin_player TO trapparty_server;
GRANT SELECT, INSERT, UPDATE ON TABLE trapparty.game_twin_pair TO trapparty_server;
GRANT SELECT, INSERT ON TABLE trapparty.game_twin_clue TO trapparty_server;
GRANT SELECT, INSERT, DELETE ON TABLE trapparty.twin_scan TO trapparty_server;

-- Document values that are not a number or a UUID become NULL instead of failing the migration.
CREATE FUNCTION pg_temp.twin_ts(_value JSONB) RETURNS TIMESTAMP WITH TIME ZONE
  LANGUAGE sql IMMUTABLE AS $$
    SELECT CASE WHEN jsonb_typeof(_value) = 'number' THEN to_timestamp((_value #>> '{}')::DOUBLE PRECISION / 1000) END
  $$;

CREATE FUNCTION pg_temp.twin_uuid(_value TEXT) RETURNS UUID
  LANGUAGE sql IMMUTABLE AS $$
    SELECT CASE WHEN _value ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' THEN _value::UUID END
  $$;

INSERT INTO trapparty.game_twin_player (game_id, guest_id, attendance_id, name, arrived_at, checked_out, searching, seen_at)
SELECT
  t.game_id,
  g.guest_id,
  pg_temp.twin_uuid(p.value ->> 'attendanceId'),
  COALESCE(p.value ->> 'name', '?'),
  pg_temp.twin_ts(p.value -> 'arrivedAt'),
  COALESCE((p.value ->> 'checkedOut')::BOOLEAN, FALSE),
  COALESCE((p.value ->> 'searching')::BOOLEAN, FALSE),
  COALESCE(pg_temp.twin_ts(p.value -> 'seenAt'), t.updated_at)
FROM trapparty.game_twin t
CROSS JOIN LATERAL jsonb_each(CASE WHEN jsonb_typeof(t.state -> 'players') = 'object' THEN t.state -> 'players' ELSE '{}' END) AS p(key, value)
CROSS JOIN LATERAL (SELECT COALESCE(pg_temp.twin_uuid(p.value ->> 'guestId'), pg_temp.twin_uuid(p.key)) AS guest_id) g
WHERE g.guest_id IS NOT NULL
ON CONFLICT DO NOTHING;

-- Pairs the keys or checks would reject (a missing id, a guest paired with itself) cannot be represented and are dropped.
CREATE TEMPORARY TABLE twin_pair_source ON COMMIT DROP AS
SELECT
  t.game_id,
  pg_temp.twin_uuid(e.value ->> 'id') AS id,
  pg_temp.twin_uuid(e.value ->> 'a') AS guest_a,
  pg_temp.twin_uuid(e.value ->> 'b') AS guest_b,
  COALESCE(e.value ->> 'symbol', '?') AS symbol,
  COALESCE((e.value ->> 'points')::INT, 1) AS points,
  COALESCE(pg_temp.twin_ts(e.value -> 'createdAt'), t.updated_at) AS created_at,
  pg_temp.twin_ts(e.value -> 'matchedAt') AS matched_at,
  pg_temp.twin_ts(e.value -> 'closedAt') AS closed_at,
  e.value -> 'clues' AS clues
FROM trapparty.game_twin t
CROSS JOIN LATERAL jsonb_array_elements(CASE WHEN jsonb_typeof(t.state -> 'pairs') = 'array' THEN t.state -> 'pairs' ELSE '[]' END) AS e(value);

DELETE FROM twin_pair_source WHERE id IS NULL OR guest_a IS NULL OR guest_b IS NULL OR guest_a = guest_b;

-- A pair that names a guest the round has no player for keeps that guest as a nameless player.
INSERT INTO trapparty.game_twin_player (game_id, guest_id, name, searching, seen_at)
SELECT s.game_id, g.guest_id, '?', FALSE, MIN(s.created_at)
FROM twin_pair_source s
CROSS JOIN LATERAL (VALUES (s.guest_a), (s.guest_b)) AS g(guest_id)
GROUP BY s.game_id, g.guest_id
ON CONFLICT DO NOTHING;

INSERT INTO trapparty.game_twin_pair (id, game_id, guest_a, guest_b, symbol, points, created_at, matched_at, closed_at)
SELECT id, game_id, guest_a, guest_b, symbol, points, created_at, matched_at, closed_at
FROM twin_pair_source
ON CONFLICT DO NOTHING;

INSERT INTO trapparty.game_twin_clue (pair_id, "position", by_guest_id, name, relation)
SELECT s.id, (c.ordinality - 1)::INT, pg_temp.twin_uuid(c.value ->> 'by'), COALESCE(c.value ->> 'name', '?'), c.value ->> 'relation'
FROM twin_pair_source s
JOIN trapparty.game_twin_pair p ON p.id = s.id AND p.game_id = s.game_id
CROSS JOIN LATERAL jsonb_array_elements(CASE WHEN jsonb_typeof(s.clues) = 'array' THEN s.clues ELSE '[]' END) WITH ORDINALITY AS c(value, ordinality)
WHERE pg_temp.twin_uuid(c.value ->> 'by') IS NOT NULL AND c.value ->> 'relation' IN ('earlier', 'later')
ON CONFLICT DO NOTHING;

-- The scans of all rounds of an event merge, and each is stored in the order the check demands.
INSERT INTO trapparty.twin_scan (event_id, guest_a, guest_b)
SELECT DISTINCT g.event_id, LEAST(x.a, x.b), GREATEST(x.a, x.b)
FROM trapparty.game_twin t
JOIN trapparty.game g ON g.id = t.game_id
CROSS JOIN LATERAL jsonb_array_elements_text(CASE WHEN jsonb_typeof(t.state -> 'scans') = 'array' THEN t.state -> 'scans' ELSE '[]' END) AS s(value)
CROSS JOIN LATERAL (SELECT pg_temp.twin_uuid(split_part(s.value, '|', 1)) AS a, pg_temp.twin_uuid(split_part(s.value, '|', 2)) AS b) x
WHERE x.a IS NOT NULL AND x.b IS NOT NULL AND x.a <> x.b
ON CONFLICT DO NOTHING;

DROP TABLE trapparty.game_twin;

COMMIT;
