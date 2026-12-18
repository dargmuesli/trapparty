BEGIN;

DROP ROLE IF EXISTS trapparty_server;
\set role_trapparty_server_password `cat /run/secrets/postgres-role-trapparty-server-password`
CREATE ROLE trapparty_server LOGIN PASSWORD :'role_trapparty_server_password';

GRANT USAGE ON SCHEMA trapparty TO trapparty_server;

COMMIT;
