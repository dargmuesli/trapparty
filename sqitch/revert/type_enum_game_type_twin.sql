BEGIN;

-- Postgres cannot drop an enum value, so the type is rebuilt without it.
DELETE FROM trapparty.game WHERE "type" = 'twin';
ALTER TYPE trapparty.game_type RENAME TO game_type_old;
CREATE TYPE trapparty.game_type AS ENUM (
  'estimation_numeric',
  'random_facts',
  'team_score'
);
ALTER TABLE trapparty.game ALTER COLUMN "type" TYPE trapparty.game_type USING "type"::TEXT::trapparty.game_type;
DROP TYPE trapparty.game_type_old;
COMMENT ON TYPE trapparty.game_type IS 'Available game types: estimation_numeric, random_facts, team_score.';

COMMIT;
