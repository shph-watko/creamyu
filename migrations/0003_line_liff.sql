PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS line_liff_token_uses (
  token_hash TEXT PRIMARY KEY,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_line_liff_token_uses_expiry ON line_liff_token_uses(expires_at);
