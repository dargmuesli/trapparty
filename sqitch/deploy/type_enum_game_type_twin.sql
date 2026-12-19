BEGIN;

ALTER TYPE trapparty.game_type ADD VALUE 'twin';
COMMENT ON TYPE trapparty.game_type IS 'Available game types: estimation_numeric, random_facts, team_score, twin.';

COMMIT;
