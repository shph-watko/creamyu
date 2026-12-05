PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS wallet_deposits (
 id TEXT PRIMARY KEY,
 user_id TEXT NOT NULL REFERENCES users(id),
 amount_satang INTEGER NOT NULL CHECK(amount_satang BETWEEN 1000 AND 100000000),
 status TEXT NOT NULL DEFAULT 'pending_review' CHECK(status IN ('pending_review','approved','rejected')),
 slip_key TEXT,
 slip_sha256 TEXT UNIQUE,
 reviewer_id TEXT REFERENCES users(id),
 review_note TEXT NOT NULL DEFAULT '',
 reviewed_at TEXT,
 created_at TEXT NOT NULL DEFAULT(datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_wallet_deposits_status_date ON wallet_deposits(status,created_at DESC);
CREATE INDEX IF NOT EXISTS idx_wallet_deposits_user_date ON wallet_deposits(user_id,created_at DESC);

CREATE TABLE IF NOT EXISTS banners (
 id TEXT PRIMARY KEY,
 title TEXT NOT NULL,
 subtitle TEXT NOT NULL DEFAULT '',
 image_url TEXT NOT NULL DEFAULT '',
 link_url TEXT NOT NULL DEFAULT '',
 active INTEGER NOT NULL DEFAULT 1,
 sort_order INTEGER NOT NULL DEFAULT 0,
 created_at TEXT NOT NULL DEFAULT(datetime('now')),
 updated_at TEXT NOT NULL DEFAULT(datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_banners_active_order ON banners(active,sort_order);

CREATE TABLE IF NOT EXISTS admin_notifications (
 id TEXT PRIMARY KEY,
 type TEXT NOT NULL,
 title TEXT NOT NULL,
 message TEXT NOT NULL DEFAULT '',
 entity_type TEXT,
 entity_id TEXT,
 is_read INTEGER NOT NULL DEFAULT 0,
 created_at TEXT NOT NULL DEFAULT(datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_admin_notifications_read_date ON admin_notifications(is_read,created_at DESC);

CREATE TABLE IF NOT EXISTS game_input_fields (
 id TEXT PRIMARY KEY,
 game_id TEXT NOT NULL REFERENCES games(id) ON DELETE CASCADE,
 field_key TEXT NOT NULL,
 label TEXT NOT NULL,
 input_type TEXT NOT NULL DEFAULT 'text' CHECK(input_type IN ('text','password','email','number')),
 placeholder TEXT NOT NULL DEFAULT '',
 required INTEGER NOT NULL DEFAULT 1,
 is_sensitive INTEGER NOT NULL DEFAULT 0,
 active INTEGER NOT NULL DEFAULT 1,
 sort_order INTEGER NOT NULL DEFAULT 0,
 UNIQUE(game_id,field_key)
);
CREATE INDEX IF NOT EXISTS idx_game_fields_game ON game_input_fields(game_id,active,sort_order);

ALTER TABLE orders ADD COLUMN player_data_enc TEXT NOT NULL DEFAULT '';
