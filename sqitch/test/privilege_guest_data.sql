-- Run against a deployed database: psql -v ON_ERROR_STOP=1 -f sqitch/test/privilege_guest_data.sql
BEGIN;

INSERT INTO trapparty.event (id, name, start, discord_invite_code) VALUES (-1, 'test', now(), 'abcdefghij');
INSERT INTO trapparty.team (id, event_id, name, emoji) VALUES (-1, -1, 'test', 'x');
INSERT INTO trapparty.player (id, team_id, name, invitation_code) VALUES
  (-1, -1, 'Alice', '11111111-1111-4111-8111-111111111111'),
  (-2, -1, 'Bob', '22222222-2222-4222-8222-222222222222');
INSERT INTO trapparty.game (id, event_id, type, name, is_active) VALUES (-1, -1, 'random_facts', 'test', TRUE);

SET LOCAL ROLE trapparty_anonymous;

DO $$
DECLARE
  _alice CONSTANT UUID := '11111111-1111-4111-8111-111111111111';
  _bob CONSTANT UUID := '22222222-2222-4222-8222-222222222222';
  _stranger CONSTANT UUID := '99999999-9999-4999-8999-999999999999';
  _round_id INT;
BEGIN
  ASSERT trapparty.player_name_by_id(_stranger, -2) IS NULL, 'a stranger reads a guest name';
  ASSERT trapparty.player_name_by_id(_alice, -2) = 'Bob', 'a guest cannot read a guest name';
  ASSERT trapparty.event_discord_invite_code(_stranger) IS NULL, 'a stranger reads the discord invite';
  ASSERT trapparty.event_discord_invite_code(_alice) = 'abcdefghij', 'a guest cannot read the discord invite';

  BEGIN
    PERFORM discord_invite_code FROM trapparty.event;
    RAISE EXCEPTION 'the discord invite column is readable';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;

  BEGIN
    PERFORM questioner_name FROM trapparty.game_random_facts_round;
    RAISE EXCEPTION 'the questioner name column is readable';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;

  SELECT id INTO _round_id FROM trapparty.game_random_facts_round_create(_alice, -1);
  ASSERT trapparty.game_random_facts_round_questioner_name(_stranger, _round_id) IS NULL, 'a stranger reads the questioner name';
  PERFORM trapparty.game_random_facts_vote_create(_bob, _round_id, 1);

  BEGIN
    PERFORM trapparty.game_random_facts_round_answer(_bob, _round_id, 1);
    RAISE EXCEPTION 'a non-questioner answers a round';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;

  PERFORM trapparty.game_random_facts_round_answer(_alice, _round_id, 1);
END $$;

ROLLBACK;
