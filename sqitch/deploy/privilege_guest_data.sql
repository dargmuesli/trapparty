BEGIN;

-- Guest data (names, the Discord invite) is readable only with a valid invitation code, and every write names its player by invitation code instead of by id.


-- event

REVOKE SELECT ON TABLE trapparty.event FROM trapparty_anonymous;
GRANT SELECT (id, "name", "start", "end", stream_url, common_donation_url, common_donation_is_live, common_donation_amount) ON TABLE trapparty.event TO trapparty_anonymous;

COMMENT ON COLUMN trapparty.event.discord_invite_code IS E'@behavior -*\nThe event''s discord code.';

CREATE FUNCTION trapparty.event_discord_invite_code(invitation_code UUID)
RETURNS TEXT AS $$
  SELECT e.discord_invite_code
  FROM trapparty.player p
    JOIN trapparty.team t ON t.id = p.team_id
    JOIN trapparty.event e ON e.id = t.event_id
  WHERE p.invitation_code = $1;
$$ LANGUAGE SQL STABLE STRICT SECURITY DEFINER SET search_path = pg_catalog, pg_temp;

COMMENT ON FUNCTION trapparty.event_discord_invite_code(UUID) IS 'Retrieves the discord invite code of the event the player with the given invitation code takes part in.';

GRANT EXECUTE ON FUNCTION trapparty.event_discord_invite_code(UUID) TO trapparty_anonymous;


-- team leader

REVOKE SELECT ON TABLE trapparty.team_leader FROM trapparty_anonymous;

COMMENT ON TABLE trapparty.team_leader IS E'@behavior -*\nLeaders.';


-- player name

DROP FUNCTION trapparty.player_name_by_id(INT);

CREATE FUNCTION trapparty.player_name_by_id(invitation_code UUID, id INT)
RETURNS TEXT AS $$
  SELECT p.name
  FROM trapparty.player p
  WHERE p.id = $2
    AND EXISTS (SELECT 1 FROM trapparty.player c WHERE c.invitation_code = $1);
$$ LANGUAGE SQL STABLE STRICT SECURITY DEFINER SET search_path = pg_catalog, pg_temp;

COMMENT ON FUNCTION trapparty.player_name_by_id(UUID, INT) IS 'Retrieves a player''s name by player id for a caller holding a valid invitation code.';

GRANT EXECUTE ON FUNCTION trapparty.player_name_by_id(UUID, INT) TO trapparty_anonymous;


-- numeric estimation leaderboard

REVOKE SELECT ON trapparty.game_estimation_numeric_leaderboard_view FROM trapparty_anonymous;

COMMENT ON VIEW trapparty.game_estimation_numeric_leaderboard_view IS E'@behavior -*\nRetrieves the leaderboard for a numeric estimation game.';

CREATE FUNCTION trapparty.game_estimation_numeric_leaderboard(invitation_code UUID, game_id INT)
RETURNS TABLE (player_name TEXT, total_points INT) AS $$
  SELECT l.player_name, l.total_points
  FROM trapparty.game_estimation_numeric_leaderboard_view l
  WHERE l.game_id = $2
    AND EXISTS (SELECT 1 FROM trapparty.player c WHERE c.invitation_code = $1)
  ORDER BY l.total_points DESC;
$$ LANGUAGE SQL STABLE STRICT SECURITY DEFINER SET search_path = pg_catalog, pg_temp;

COMMENT ON FUNCTION trapparty.game_estimation_numeric_leaderboard(UUID, INT) IS 'Retrieves the leaderboard of a numeric estimation game for a caller holding a valid invitation code.';

GRANT EXECUTE ON FUNCTION trapparty.game_estimation_numeric_leaderboard(UUID, INT) TO trapparty_anonymous;


-- numeric estimation vote

REVOKE INSERT ON TABLE trapparty.game_estimation_numeric_vote FROM trapparty_anonymous;
REVOKE USAGE ON SEQUENCE trapparty.game_estimation_numeric_vote_id_seq FROM trapparty_anonymous;
REVOKE USAGE ON SEQUENCE trapparty.game_estimation_numeric_round_id_seq FROM trapparty_anonymous;

COMMENT ON TABLE trapparty.game_estimation_numeric_vote IS E'@behavior -insert -update -delete\nA vote of a numeric estimation game round.';

CREATE FUNCTION trapparty.game_estimation_numeric_vote_create(invitation_code UUID, round_id INT, answer REAL)
RETURNS trapparty.game_estimation_numeric_vote AS $$
DECLARE
  _player_id INT;
  _vote trapparty.game_estimation_numeric_vote;
BEGIN
  SELECT p.id INTO _player_id FROM trapparty.player p WHERE p.invitation_code = $1;

  IF _player_id IS NULL THEN
    RAISE EXCEPTION 'Invalid invitation code.' USING ERRCODE = 'insufficient_privilege';
  END IF;

  INSERT INTO trapparty.game_estimation_numeric_vote (answer, player_id, round_id)
    VALUES ($3, _player_id, $2)
    RETURNING * INTO _vote;

  RETURN _vote;
END;
$$ LANGUAGE PLPGSQL VOLATILE STRICT SECURITY DEFINER SET search_path = pg_catalog, pg_temp;

COMMENT ON FUNCTION trapparty.game_estimation_numeric_vote_create(UUID, INT, REAL) IS 'Casts the vote of the player with the given invitation code.';

GRANT EXECUTE ON FUNCTION trapparty.game_estimation_numeric_vote_create(UUID, INT, REAL) TO trapparty_anonymous;


-- random facts round

REVOKE SELECT, INSERT, UPDATE ON TABLE trapparty.game_random_facts_round FROM trapparty_anonymous;
REVOKE USAGE ON SEQUENCE trapparty.game_random_facts_round_id_seq FROM trapparty_anonymous;
GRANT SELECT (id, answer_correct, game_id) ON TABLE trapparty.game_random_facts_round TO trapparty_anonymous;

COMMENT ON TABLE trapparty.game_random_facts_round IS E'@behavior -insert -update -delete\nA round of a random facts game.';
COMMENT ON COLUMN trapparty.game_random_facts_round.questioner_name IS E'@behavior -*\nThe round''s questioner name';

CREATE FUNCTION trapparty.game_random_facts_round_questioner_name(invitation_code UUID, round_id INT)
RETURNS TEXT AS $$
  SELECT r.questioner_name
  FROM trapparty.game_random_facts_round r
  WHERE r.id = $2
    AND EXISTS (SELECT 1 FROM trapparty.player c WHERE c.invitation_code = $1);
$$ LANGUAGE SQL STABLE STRICT SECURITY DEFINER SET search_path = pg_catalog, pg_temp;

COMMENT ON FUNCTION trapparty.game_random_facts_round_questioner_name(UUID, INT) IS 'Retrieves a round''s questioner name for a caller holding a valid invitation code.';

GRANT EXECUTE ON FUNCTION trapparty.game_random_facts_round_questioner_name(UUID, INT) TO trapparty_anonymous;

CREATE FUNCTION trapparty.game_random_facts_round_create(invitation_code UUID, game_id INT)
RETURNS trapparty.game_random_facts_round AS $$
DECLARE
  _name TEXT;
  _round trapparty.game_random_facts_round;
BEGIN
  SELECT p.name INTO _name FROM trapparty.player p WHERE p.invitation_code = $1;

  IF _name IS NULL THEN
    RAISE EXCEPTION 'Invalid invitation code.' USING ERRCODE = 'insufficient_privilege';
  END IF;

  INSERT INTO trapparty.game_random_facts_round (game_id, questioner_name)
    VALUES ($2, _name)
    RETURNING * INTO _round;

  RETURN _round;
END;
$$ LANGUAGE PLPGSQL VOLATILE STRICT SECURITY DEFINER SET search_path = pg_catalog, pg_temp;

COMMENT ON FUNCTION trapparty.game_random_facts_round_create(UUID, INT) IS 'Starts a round whose questioner is the player with the given invitation code.';

GRANT EXECUTE ON FUNCTION trapparty.game_random_facts_round_create(UUID, INT) TO trapparty_anonymous;

CREATE FUNCTION trapparty.game_random_facts_round_answer(invitation_code UUID, round_id INT, answer INT)
RETURNS trapparty.game_random_facts_round AS $$
DECLARE
  _round trapparty.game_random_facts_round;
BEGIN
  UPDATE trapparty.game_random_facts_round r
    SET answer_correct = $3
    WHERE r.id = $2
      AND r.answer_correct IS NULL
      AND r.questioner_name = (SELECT p.name FROM trapparty.player p WHERE p.invitation_code = $1)
    RETURNING * INTO _round;

  IF _round.id IS NULL THEN
    RAISE EXCEPTION 'Only the questioner can answer an open round.' USING ERRCODE = 'insufficient_privilege';
  END IF;

  RETURN _round;
END;
$$ LANGUAGE PLPGSQL VOLATILE STRICT SECURITY DEFINER SET search_path = pg_catalog, pg_temp;

COMMENT ON FUNCTION trapparty.game_random_facts_round_answer(UUID, INT, INT) IS 'Sets the correct answer of an open round, if the given invitation code belongs to its questioner.';

GRANT EXECUTE ON FUNCTION trapparty.game_random_facts_round_answer(UUID, INT, INT) TO trapparty_anonymous;


-- random facts vote

REVOKE INSERT ON TABLE trapparty.game_random_facts_vote FROM trapparty_anonymous;
REVOKE USAGE ON SEQUENCE trapparty.game_random_facts_vote_id_seq FROM trapparty_anonymous;

COMMENT ON TABLE trapparty.game_random_facts_vote IS E'@behavior -insert -update -delete\nA vote of a random facts game round.';

CREATE FUNCTION trapparty.game_random_facts_vote_create(invitation_code UUID, round_id INT, answer INT)
RETURNS trapparty.game_random_facts_vote AS $$
DECLARE
  _player_id INT;
  _vote trapparty.game_random_facts_vote;
BEGIN
  SELECT p.id INTO _player_id FROM trapparty.player p WHERE p.invitation_code = $1;

  IF _player_id IS NULL THEN
    RAISE EXCEPTION 'Invalid invitation code.' USING ERRCODE = 'insufficient_privilege';
  END IF;

  IF NOT EXISTS (SELECT 1 FROM trapparty.game_random_facts_round r WHERE r.id = $2 AND r.answer_correct IS NULL) THEN
    RAISE EXCEPTION 'You cannot vote for a round that''s over.';
  END IF;

  INSERT INTO trapparty.game_random_facts_vote (answer, player_id, round_id)
    VALUES ($3, _player_id, $2)
    RETURNING * INTO _vote;

  RETURN _vote;
END;
$$ LANGUAGE PLPGSQL VOLATILE STRICT SECURITY DEFINER SET search_path = pg_catalog, pg_temp;

COMMENT ON FUNCTION trapparty.game_random_facts_vote_create(UUID, INT, INT) IS 'Casts the vote of the player with the given invitation code.';

GRANT EXECUTE ON FUNCTION trapparty.game_random_facts_vote_create(UUID, INT, INT) TO trapparty_anonymous;

COMMIT;
