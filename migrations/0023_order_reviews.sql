-- Customer order reviews and durable review prompts.
-- A prompt is created whenever an order first enters the completed state.
CREATE TABLE IF NOT EXISTS order_review_prompts (
  order_id TEXT PRIMARY KEY REFERENCES orders(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','dismissed','reviewed')),
  notified_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_order_review_prompts_user_status
  ON order_review_prompts(user_id,status,created_at);

CREATE TABLE IF NOT EXISTS order_reviews (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL UNIQUE REFERENCES orders(id) ON DELETE RESTRICT,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
  review_text TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_order_reviews_user_created
  ON order_reviews(user_id,created_at DESC);
CREATE INDEX IF NOT EXISTS idx_order_reviews_created
  ON order_reviews(created_at DESC);

-- The review Facebook link is editable by authorized store admins.
INSERT INTO site_settings(key,value)
VALUES('review_facebook_url','https://www.facebook.com/share/1K8dtTvccY/?mibextid=wwXIfr')
ON CONFLICT(key) DO NOTHING;

CREATE TRIGGER IF NOT EXISTS trg_order_review_prompt_insert_completed
AFTER INSERT ON orders
WHEN NEW.order_status='completed'
BEGIN
  INSERT OR IGNORE INTO order_review_prompts(order_id,user_id,status)
  VALUES(NEW.id,NEW.user_id,'pending');
END;

CREATE TRIGGER IF NOT EXISTS trg_order_review_prompt_update_completed
AFTER UPDATE OF order_status ON orders
WHEN NEW.order_status='completed' AND OLD.order_status<>'completed'
BEGIN
  INSERT OR IGNORE INTO order_review_prompts(order_id,user_id,status)
  VALUES(NEW.id,NEW.user_id,'pending');
END;

-- Reviews are immutable after submission. No edit or delete operation exists.
CREATE TRIGGER IF NOT EXISTS trg_order_reviews_no_update
BEFORE UPDATE ON order_reviews
BEGIN
  SELECT RAISE(ABORT,'order reviews are immutable');
END;
CREATE TRIGGER IF NOT EXISTS trg_order_reviews_no_delete
BEFORE DELETE ON order_reviews
BEGIN
  SELECT RAISE(ABORT,'order reviews are immutable');
END;
