-- Run against a deployed database: psql -v ON_ERROR_STOP=1 -f sqitch/test/twin.sql
BEGIN;

INSERT INTO trapparty.event (id, name, start, vibetype_event_id) VALUES (-1, 'test', now(), '33333333-3333-4333-8333-333333333333');
INSERT INTO trapparty.game (id, event_id, type, name, is_active) VALUES (-1, -1, 'twin', 'Trap Twin', TRUE);
INSERT INTO trapparty.game_twin_player (game_id, guest_id, name, searching, seen_at) VALUES
  (-1, '44444444-4444-4444-8444-444444444444', 'a', TRUE, now()),
  (-1, '55555555-5555-4555-8555-555555555555', 'b', TRUE, now());
INSERT INTO trapparty.game_twin_pair (id, game_id, guest_a, guest_b, symbol, points, created_at) VALUES
  ('66666666-6666-4666-8666-666666666666', -1, '44444444-4444-4444-8444-444444444444', '55555555-5555-4555-8555-555555555555', 'x', 1, now());
INSERT INTO trapparty.game_twin_clue (pair_id, position, by_guest_id, name, relation) VALUES
  ('66666666-6666-4666-8666-666666666666', 0, '44444444-4444-4444-8444-444444444444', 'c', 'earlier');
INSERT INTO trapparty.twin_scan (event_id, guest_a, guest_b) VALUES
  (-1, '44444444-4444-4444-8444-444444444444', '55555555-5555-4555-8555-555555555555');
INSERT INTO trapparty.twin_session (event_id, guest_id) VALUES (-1, '44444444-4444-4444-8444-444444444444');
INSERT INTO trapparty.twin_claim (event_id, guest_id) VALUES (-1, '44444444-4444-4444-8444-444444444444');

SET LOCAL ROLE trapparty_anonymous;

DO $$
DECLARE
  _query TEXT;
BEGIN
  FOREACH _query IN ARRAY ARRAY[
    'SELECT name FROM trapparty.game_twin_player',
    'SELECT symbol FROM trapparty.game_twin_pair',
    'SELECT name FROM trapparty.game_twin_clue',
    'SELECT guest_a FROM trapparty.twin_scan',
    'SELECT token FROM trapparty.twin_session',
    'SELECT guest_id FROM trapparty.twin_claim',
    'SELECT vibetype_event_id FROM trapparty.event'
  ] LOOP
    BEGIN
      EXECUTE _query;
      RAISE EXCEPTION 'the anonymous role ran: %', _query;
    EXCEPTION WHEN insufficient_privilege THEN NULL;
    END;
  END LOOP;
END $$;

RESET ROLE;
SET LOCAL ROLE trapparty_server;

DO $$
DECLARE
  _game_id INT;
BEGIN
  ASSERT (SELECT id FROM trapparty.event WHERE vibetype_event_id = '33333333-3333-4333-8333-333333333333') = -1, 'the server cannot find an event by its vibetype event';
  ASSERT (SELECT count(*) FROM trapparty.game_twin_pair WHERE game_id = -1) = 1, 'the server cannot read a round';
  ASSERT (SELECT count(*) FROM trapparty.game_twin_clue) = 1, 'the server cannot read clues';
  ASSERT (SELECT count(*) FROM trapparty.twin_scan WHERE event_id = -1) = 1, 'the server cannot read scans';

  UPDATE trapparty.game SET is_active = FALSE WHERE id = -1;
  INSERT INTO trapparty.game (event_id, type, name, is_active) VALUES (-1, 'twin', 'Trap Twin 2', TRUE) RETURNING id INTO _game_id;
  INSERT INTO trapparty.game_twin_player (game_id, guest_id, name, searching, seen_at)
    VALUES (_game_id, '44444444-4444-4444-8444-444444444444', 'a', FALSE, now())
    ON CONFLICT (game_id, guest_id) DO UPDATE SET searching = EXCLUDED.searching;
  UPDATE trapparty.game_twin_pair SET matched_at = now(), points = 2 WHERE game_id = -1;
  INSERT INTO trapparty.twin_scan (event_id, guest_a, guest_b)
    VALUES (-1, '44444444-4444-4444-8444-444444444444', '55555555-5555-4555-8555-555555555555') ON CONFLICT DO NOTHING;
  DELETE FROM trapparty.twin_scan WHERE event_id = -1;
  DELETE FROM trapparty.game_twin_player WHERE game_id = -1;
  ASSERT (SELECT count(*) FROM trapparty.game_twin_clue) = 0, 'deleting players keeps their clues';
  DELETE FROM trapparty.twin_claim WHERE event_id = -1;
  DELETE FROM trapparty.twin_session WHERE event_id = -1;

  BEGIN
    UPDATE trapparty.game SET name = 'renamed' WHERE id = -1;
    RAISE EXCEPTION 'the server renamed a game';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;

  BEGIN
    PERFORM discord_invite_code FROM trapparty.event;
    RAISE EXCEPTION 'the server reads the discord invite';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;

  BEGIN
    PERFORM name FROM trapparty.player;
    RAISE EXCEPTION 'the server reads players';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END $$;

ROLLBACK;
