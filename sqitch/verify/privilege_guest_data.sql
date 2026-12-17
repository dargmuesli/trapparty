BEGIN;

DO $$
BEGIN
  ASSERT NOT (SELECT pg_catalog.has_column_privilege('trapparty_anonymous', 'trapparty.event', 'discord_invite_code', 'SELECT'));
  ASSERT (SELECT pg_catalog.has_column_privilege('trapparty_anonymous', 'trapparty.event', 'name', 'SELECT'));
  ASSERT NOT (SELECT pg_catalog.has_table_privilege('trapparty_anonymous', 'trapparty.team_leader', 'SELECT'));
  ASSERT NOT (SELECT pg_catalog.has_table_privilege('trapparty_anonymous', 'trapparty.game_estimation_numeric_leaderboard_view', 'SELECT'));
  ASSERT NOT (SELECT pg_catalog.has_column_privilege('trapparty_anonymous', 'trapparty.game_random_facts_round', 'questioner_name', 'SELECT'));
  ASSERT NOT (SELECT pg_catalog.has_table_privilege('trapparty_anonymous', 'trapparty.game_random_facts_round', 'INSERT'));
  ASSERT NOT (SELECT pg_catalog.has_table_privilege('trapparty_anonymous', 'trapparty.game_random_facts_round', 'UPDATE'));
  ASSERT NOT (SELECT pg_catalog.has_table_privilege('trapparty_anonymous', 'trapparty.game_random_facts_vote', 'INSERT'));
  ASSERT NOT (SELECT pg_catalog.has_table_privilege('trapparty_anonymous', 'trapparty.game_estimation_numeric_vote', 'INSERT'));

  ASSERT (SELECT pg_catalog.has_function_privilege('trapparty_anonymous', 'trapparty.event_discord_invite_code(UUID)', 'EXECUTE'));
  ASSERT (SELECT pg_catalog.has_function_privilege('trapparty_anonymous', 'trapparty.player_name_by_id(UUID, INT)', 'EXECUTE'));
  ASSERT (SELECT pg_catalog.has_function_privilege('trapparty_anonymous', 'trapparty.game_estimation_numeric_leaderboard(UUID, INT)', 'EXECUTE'));
  ASSERT (SELECT pg_catalog.has_function_privilege('trapparty_anonymous', 'trapparty.game_estimation_numeric_vote_create(UUID, INT, REAL)', 'EXECUTE'));
  ASSERT (SELECT pg_catalog.has_function_privilege('trapparty_anonymous', 'trapparty.game_random_facts_round_questioner_name(UUID, INT)', 'EXECUTE'));
  ASSERT (SELECT pg_catalog.has_function_privilege('trapparty_anonymous', 'trapparty.game_random_facts_round_create(UUID, INT)', 'EXECUTE'));
  ASSERT (SELECT pg_catalog.has_function_privilege('trapparty_anonymous', 'trapparty.game_random_facts_round_answer(UUID, INT, INT)', 'EXECUTE'));
  ASSERT (SELECT pg_catalog.has_function_privilege('trapparty_anonymous', 'trapparty.game_random_facts_vote_create(UUID, INT, INT)', 'EXECUTE'));
END $$;

ROLLBACK;
