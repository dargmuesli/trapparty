BEGIN;

DROP TABLE trapparty.twin_claim;
DROP TABLE trapparty.twin_session;
DROP TABLE trapparty.game_twin;

REVOKE USAGE ON SEQUENCE trapparty.game_id_seq FROM trapparty_server;
REVOKE ALL ON TABLE trapparty.game FROM trapparty_server;

COMMIT;
