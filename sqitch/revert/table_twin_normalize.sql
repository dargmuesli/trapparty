BEGIN;

-- The rounds go back into one document each; every round of an event gets the event's scans, as the store held them before.
CREATE TABLE trapparty.game_twin (
  game_id     INT PRIMARY KEY REFERENCES trapparty.game(id) ON DELETE CASCADE,
  "state"     JSONB NOT NULL,
  updated_at  TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE trapparty.game_twin IS E'@behavior -*\nThe state of a Trap Twin round: players, pairs, clues and scans. It reveals who is whose twin, so only the server reads it.';

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE trapparty.game_twin TO trapparty_server;

INSERT INTO trapparty.game_twin (game_id, "state")
SELECT
  g.id,
  jsonb_build_object(
    'players', COALESCE((
      SELECT jsonb_object_agg(p.guest_id, jsonb_strip_nulls(jsonb_build_object(
        'guestId', p.guest_id,
        'attendanceId', p.attendance_id,
        'name', p.name,
        'arrivedAt', round(extract(epoch FROM p.arrived_at) * 1000),
        'checkedOut', p.checked_out,
        'searching', p.searching,
        'seenAt', round(extract(epoch FROM p.seen_at) * 1000)
      )))
      FROM trapparty.game_twin_player p WHERE p.game_id = g.id
    ), '{}'),
    'pairs', COALESCE((
      SELECT jsonb_agg(jsonb_strip_nulls(jsonb_build_object(
        'id', p.id,
        'a', p.guest_a,
        'b', p.guest_b,
        'symbol', p.symbol,
        'createdAt', round(extract(epoch FROM p.created_at) * 1000),
        'points', p.points,
        'matchedAt', round(extract(epoch FROM p.matched_at) * 1000),
        'closedAt', round(extract(epoch FROM p.closed_at) * 1000),
        'clues', COALESCE((
          SELECT jsonb_agg(jsonb_build_object('by', c.by_guest_id, 'name', c.name, 'relation', c.relation) ORDER BY c."position")
          FROM trapparty.game_twin_clue c WHERE c.pair_id = p.id
        ), '[]')
      )) ORDER BY p.created_at, p.id)
      FROM trapparty.game_twin_pair p WHERE p.game_id = g.id
    ), '[]'),
    'scans', COALESCE((
      SELECT jsonb_agg(s.guest_a || '|' || s.guest_b ORDER BY s.guest_a, s.guest_b)
      FROM trapparty.twin_scan s WHERE s.event_id = g.event_id
    ), '[]')
  )
FROM trapparty.game g
WHERE g.type = 'twin' AND (
  EXISTS (SELECT FROM trapparty.game_twin_player WHERE game_id = g.id)
  OR EXISTS (SELECT FROM trapparty.game_twin_pair WHERE game_id = g.id)
  OR EXISTS (SELECT FROM trapparty.twin_scan WHERE event_id = g.event_id)
);

DROP TABLE trapparty.twin_scan;
DROP TABLE trapparty.game_twin_clue;
DROP TABLE trapparty.game_twin_pair;
DROP TABLE trapparty.game_twin_player;

COMMIT;
