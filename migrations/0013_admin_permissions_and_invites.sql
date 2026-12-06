-- Add owner and granular administrator permissions.
ALTER TABLE users ADD COLUMN is_owner INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN admin_permissions_json TEXT NOT NULL DEFAULT '[]';

-- Preserve the original bootstrap administrator as the store owner.
UPDATE users
SET is_owner=1, admin_permissions_json='[]', updated_at=datetime('now')
WHERE id=(
  SELECT id FROM users
  WHERE role='admin'
  ORDER BY created_at ASC, id ASC
  LIMIT 1
)
AND NOT EXISTS (SELECT 1 FROM users WHERE is_owner=1);

-- Keep existing non-owner administrators fully functional until the owner changes their permissions.
UPDATE users
SET admin_permissions_json='["dashboard.view","orders.view","orders.view_sensitive","orders.review_payment","orders.fulfill","orders.fulfill_24term","orders.delete","orders.refund","orders.sync_24term","games.view","games.create","games.edit","games.delete","games.packages.view","games.packages.manage","games.fields.view","games.fields.manage","games.import_24term","pages.view","pages.edit","settings.view","settings.edit","settings.brand","members.view","members.restrict","members.credit","appeals.view","appeals.review","wallet.view","wallet.review","wallet.delete","agents.view","agents.manage","banners.view","banners.create","banners.edit","banners.delete","announcements.view","announcements.create","announcements.edit","announcements.delete","announcements.attachments","assets.upload","notifications.view","notifications.send","notifications.campaigns","notifications.campaigns_delete","reports.view"]', updated_at=datetime('now')
WHERE role='admin' AND is_owner=0
  AND (admin_permissions_json IS NULL OR admin_permissions_json='[]');

CREATE TABLE IF NOT EXISTS admin_invites (
  id TEXT PRIMARY KEY,
  token_hash TEXT NOT NULL UNIQUE,
  created_by TEXT NOT NULL REFERENCES users(id),
  permissions_json TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  used_at TEXT,
  used_by TEXT REFERENCES users(id),
  revoked_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_admin_invites_expiry ON admin_invites(expires_at);
CREATE INDEX IF NOT EXISTS idx_admin_invites_created ON admin_invites(created_at);
