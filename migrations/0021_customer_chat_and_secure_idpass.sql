PRAGMA foreign_keys = ON;

-- One active support conversation per customer. Closed conversations remain as history.
CREATE TABLE IF NOT EXISTS chat_threads (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','closed')),
  started_from_order_id TEXT REFERENCES orders(id) ON DELETE SET NULL,
  started_by TEXT REFERENCES users(id) ON DELETE SET NULL,
  started_at TEXT NOT NULL DEFAULT (datetime('now')),
  ended_by TEXT REFERENCES users(id) ON DELETE SET NULL,
  ended_at TEXT,
  last_message_at TEXT NOT NULL DEFAULT (datetime('now')),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_chat_threads_one_active_per_user
  ON chat_threads(user_id) WHERE status='active';
CREATE INDEX IF NOT EXISTS idx_chat_threads_user_recent
  ON chat_threads(user_id, last_message_at DESC);
CREATE INDEX IF NOT EXISTS idx_chat_threads_status_recent
  ON chat_threads(status, last_message_at DESC);

CREATE TABLE IF NOT EXISTS chat_messages (
  id TEXT PRIMARY KEY,
  thread_id TEXT NOT NULL REFERENCES chat_threads(id) ON DELETE CASCADE,
  sender_type TEXT NOT NULL CHECK(sender_type IN ('admin','customer','system')),
  sender_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  message_type TEXT NOT NULL DEFAULT 'text' CHECK(message_type IN ('text','system','order')),
  content TEXT NOT NULL DEFAULT '',
  order_id TEXT REFERENCES orders(id) ON DELETE SET NULL,
  read_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_chat_messages_thread_date
  ON chat_messages(thread_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_chat_messages_thread_unread
  ON chat_messages(thread_id, sender_type, read_at);

CREATE TABLE IF NOT EXISTS chat_attachments (
  id TEXT PRIMARY KEY,
  message_id TEXT NOT NULL REFERENCES chat_messages(id) ON DELETE CASCADE,
  object_key TEXT NOT NULL UNIQUE,
  file_name TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  file_size INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_chat_attachments_message
  ON chat_attachments(message_id);

CREATE TABLE IF NOT EXISTS chat_typing (
  thread_id TEXT NOT NULL REFERENCES chat_threads(id) ON DELETE CASCADE,
  actor_type TEXT NOT NULL CHECK(actor_type IN ('admin','customer')),
  actor_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY(thread_id, actor_type)
);

-- Roblox ID-Pass credentials must be treated as sensitive and encrypted at rest.
UPDATE game_input_fields
SET input_type='password', is_sensitive=1
WHERE field_key='field_4b8497578d6942f5'
  AND game_id=(SELECT id FROM games WHERE slug='roblox');
