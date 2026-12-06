-- Remember an MFA-verified browser for up to seven days.
-- Only a SHA-256 digest of the random browser token is stored.
CREATE TABLE IF NOT EXISTS mfa_trusted_devices (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_used_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_mfa_trusted_devices_user
  ON mfa_trusted_devices(user_id);

CREATE INDEX IF NOT EXISTS idx_mfa_trusted_devices_expiry
  ON mfa_trusted_devices(expires_at);
