BEGIN;

-- Rounds are games of the twin type, which only the server starts, stops and creates.
GRANT SELECT, INSERT ON TABLE trapparty.game TO trapparty_server;
GRANT UPDATE (is_active) ON TABLE trapparty.game TO trapparty_server;
GRANT USAGE ON SEQUENCE trapparty.game_id_seq TO trapparty_server;

-- The whole state of a round as one document, as the server holds it in memory anyway.
-- Ceiling: every change rewrites the document, which is fine for a party of a hundred guests; normalized tables would replace it for statistics across rounds.
CREATE TABLE trapparty.game_twin (
  game_id     INT PRIMARY KEY REFERENCES trapparty.game(id) ON DELETE CASCADE,
  "state"     JSONB NOT NULL,
  updated_at  TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE trapparty.game_twin IS E'@behavior -*\nThe state of a Trap Twin round: players, pairs, clues and scans. It reveals who is whose twin, so only the server reads it.';

CREATE TABLE trapparty.twin_session (
  token       UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id    INT NOT NULL REFERENCES trapparty.event(id) ON DELETE CASCADE,
  guest_id    UUID NOT NULL,
  created_at  TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_twin_session_event_guest ON trapparty.twin_session (event_id, guest_id);

COMMENT ON TABLE trapparty.twin_session IS E'@behavior -*\nA phone signed in to Trap Twin as a vibetype guest of an event.';

-- Anyone can tap any wristband, so a band signs in only its first claimer.
CREATE TABLE trapparty.twin_claim (
  event_id    INT NOT NULL REFERENCES trapparty.event(id) ON DELETE CASCADE,
  guest_id    UUID NOT NULL,
  created_at  TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (event_id, guest_id)
);

COMMENT ON TABLE trapparty.twin_claim IS E'@behavior -*\nThe guests whose wristband was used to sign in.';

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE trapparty.game_twin TO trapparty_server;
GRANT SELECT, INSERT, DELETE ON TABLE trapparty.twin_session TO trapparty_server;
GRANT SELECT, INSERT, DELETE ON TABLE trapparty.twin_claim TO trapparty_server;

COMMIT;
