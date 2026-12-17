BEGIN;

-- random facts vote

DROP FUNCTION trapparty.game_random_facts_vote_create(UUID, INT, INT);

COMMENT ON TABLE trapparty.game_random_facts_vote IS 'A vote of a random facts game round.';

GRANT USAGE ON SEQUENCE trapparty.game_random_facts_vote_id_seq TO trapparty_anonymous;
GRANT INSERT ON TABLE trapparty.game_random_facts_vote TO trapparty_anonymous;


-- random facts round

DROP FUNCTION trapparty.game_random_facts_round_answer(UUID, INT, INT);
DROP FUNCTION trapparty.game_random_facts_round_create(UUID, INT);
DROP FUNCTION trapparty.game_random_facts_round_questioner_name(UUID, INT);

COMMENT ON COLUMN trapparty.game_random_facts_round.questioner_name IS 'The round''s questioner name';
COMMENT ON TABLE trapparty.game_random_facts_round IS 'A round of a random facts game.';

REVOKE SELECT (id, answer_correct, game_id) ON TABLE trapparty.game_random_facts_round FROM trapparty_anonymous;
GRANT USAGE ON SEQUENCE trapparty.game_random_facts_round_id_seq TO trapparty_anonymous;
GRANT SELECT, INSERT, UPDATE ON TABLE trapparty.game_random_facts_round TO trapparty_anonymous;


-- numeric estimation vote

DROP FUNCTION trapparty.game_estimation_numeric_vote_create(UUID, INT, REAL);

COMMENT ON TABLE trapparty.game_estimation_numeric_vote IS 'A vote of a numeric estimation game round.';

GRANT USAGE ON SEQUENCE trapparty.game_estimation_numeric_round_id_seq TO trapparty_anonymous;
GRANT USAGE ON SEQUENCE trapparty.game_estimation_numeric_vote_id_seq TO trapparty_anonymous;
GRANT INSERT ON TABLE trapparty.game_estimation_numeric_vote TO trapparty_anonymous;


-- numeric estimation leaderboard

DROP FUNCTION trapparty.game_estimation_numeric_leaderboard(UUID, INT);

COMMENT ON VIEW trapparty.game_estimation_numeric_leaderboard_view IS 'Retrieves the leaderboard for a numeric estimation game.';

GRANT SELECT ON trapparty.game_estimation_numeric_leaderboard_view TO trapparty_anonymous;


-- player name

DROP FUNCTION trapparty.player_name_by_id(UUID, INT);

CREATE FUNCTION trapparty.player_name_by_id(id INT)
RETURNS TEXT AS $$
BEGIN
  RETURN (SELECT name FROM trapparty.player WHERE trapparty.player.id = $1);
END;
$$ LANGUAGE PLPGSQL STABLE STRICT SECURITY DEFINER;

COMMENT ON FUNCTION trapparty.player_name_by_id(INT) IS E'Retrieves player name by player id.';

GRANT EXECUTE ON FUNCTION trapparty.player_name_by_id(INT) TO trapparty_anonymous;


-- team leader

COMMENT ON TABLE trapparty.team_leader IS 'Leaders.';

GRANT SELECT ON TABLE trapparty.team_leader TO trapparty_anonymous;


-- event

DROP FUNCTION trapparty.event_discord_invite_code(UUID);

COMMENT ON COLUMN trapparty.event.discord_invite_code IS 'The event''s discord code.';

REVOKE SELECT (id, "name", "start", "end", stream_url, common_donation_url, common_donation_is_live, common_donation_amount) ON TABLE trapparty.event FROM trapparty_anonymous;
GRANT SELECT ON TABLE trapparty.event TO trapparty_anonymous;

COMMIT;
