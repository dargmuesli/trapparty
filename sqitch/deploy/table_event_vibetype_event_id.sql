BEGIN;

ALTER TABLE trapparty.event ADD COLUMN vibetype_event_id UUID UNIQUE;

COMMENT ON COLUMN trapparty.event.vibetype_event_id IS E'@behavior -*\nThe vibetype event whose guests take part, through which a scanned wristband finds its TrapParty event.';

GRANT SELECT (id, "name", vibetype_event_id) ON TABLE trapparty.event TO trapparty_server;

COMMIT;
