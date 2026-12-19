-- Run against a deployed database: psql -v ON_ERROR_STOP=1 -f sqitch/test/twin.sql
BEGIN;

INSERT INTO trapparty.event (id, name, start, vibetype_event_id) VALUES (-1, 'test', now(), '33333333-3333-4333-8333-333333333333');
INSERT INTO trapparty.game (id, event_id, type, name, is_active) VALUES (-1, -1, 'twin', 'Trap Twin', TRUE);
INSERT INTO trapparty.game_twin (game_id, state) VALUES (-1, '{"pairs": []}');
INSERT INTO trapparty.twin_session (event_id, guest_id) VALUES (-1, '44444444-4444-4444-8444-444444444444');
INSERT INTO trapparty.twin_claim (event_id, guest_id) VALUES (-1, '44444444-4444-4444-8444-444444444444');

SET LOCAL ROLE trapparty_anonymous;

DO $$
DECLARE
  _query TEXT;
BEGIN
  FOREACH _query IN ARRAY ARRAY[
    'SELECT state FROM trapparty.game_twin',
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
  ASSERT (SELECT state->'pairs' FROM trapparty.game_twin WHERE game_id = -1) = '[]'::JSONB, 'the server cannot read a round';

  UPDATE trapparty.game SET is_active = FALSE WHERE id = -1;
  INSERT INTO trapparty.game (event_id, type, name, is_active) VALUES (-1, 'twin', 'Trap Twin 2', TRUE) RETURNING id INTO _game_id;
  INSERT INTO trapparty.game_twin (game_id, state) VALUES (_game_id, '{}');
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
