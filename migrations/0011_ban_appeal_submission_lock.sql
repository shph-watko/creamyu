ALTER TABLE users ADD COLUMN ban_appeal_submitted_at TEXT;
UPDATE users
SET ban_appeal_submitted_at = (
  SELECT MIN(created_at) FROM ban_appeals WHERE ban_appeals.user_id = users.id
)
WHERE EXISTS (SELECT 1 FROM ban_appeals WHERE ban_appeals.user_id = users.id);
