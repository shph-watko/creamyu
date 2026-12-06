CREATE TABLE IF NOT EXISTS provider_accounts (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  provider TEXT NOT NULL,
  provider_user_id TEXT NOT NULL,
  username TEXT,
  display_name TEXT,
  avatar_url TEXT,
  email TEXT,
  email_verified INTEGER NOT NULL DEFAULT 0,
  linked_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(provider, provider_user_id),
  UNIQUE(user_id, provider)
);

CREATE INDEX IF NOT EXISTS idx_provider_accounts_user
  ON provider_accounts(user_id, linked_at);

CREATE TABLE IF NOT EXISTS provider_oauth_states (
  state_hash TEXT PRIMARY KEY,
  provider TEXT NOT NULL,
  flow TEXT NOT NULL CHECK (flow IN ('login','link')),
  user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  accept_terms INTEGER NOT NULL DEFAULT 0,
  accept_privacy INTEGER NOT NULL DEFAULT 0,
  code_verifier TEXT,
  nonce TEXT,
  return_to TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_provider_oauth_states_expiry
  ON provider_oauth_states(expires_at);
