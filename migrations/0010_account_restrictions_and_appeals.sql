-- Member account restrictions, agent restrictions and one-time ban appeals.
ALTER TABLE users ADD COLUMN account_status TEXT NOT NULL DEFAULT 'active';
ALTER TABLE users ADD COLUMN suspended_until TEXT;
ALTER TABLE users ADD COLUMN restriction_reason TEXT;
ALTER TABLE users ADD COLUMN restriction_image_url TEXT;
ALTER TABLE users ADD COLUMN restricted_at TEXT;
ALTER TABLE users ADD COLUMN agent_suspended_until TEXT;
ALTER TABLE users ADD COLUMN agent_suspension_reason TEXT;
ALTER TABLE users ADD COLUMN agent_suspension_image_url TEXT;
ALTER TABLE users ADD COLUMN agent_revoked_reason TEXT;
ALTER TABLE users ADD COLUMN agent_revoked_image_url TEXT;
ALTER TABLE users ADD COLUMN agent_action_at TEXT;
CREATE INDEX IF NOT EXISTS idx_users_account_status ON users(account_status,suspended_until);
CREATE INDEX IF NOT EXISTS idx_users_agent_suspension ON users(agent_status,agent_suspended_until);

CREATE TABLE IF NOT EXISTS ban_appeals (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  appeal_message TEXT NOT NULL,
  image_url TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected')),
  admin_note TEXT NOT NULL DEFAULT '',
  reviewed_by TEXT REFERENCES users(id) ON DELETE SET NULL,
  reviewed_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_ban_appeals_status ON ban_appeals(status,created_at);