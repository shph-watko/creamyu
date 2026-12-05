PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  username TEXT NOT NULL COLLATE NOCASE UNIQUE,
  email TEXT COLLATE NOCASE UNIQUE,
  password_hash TEXT,
  password_salt TEXT,
  google_sub TEXT UNIQUE,
  role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer','admin')),
  agent_status TEXT NOT NULL DEFAULT 'none' CHECK (agent_status IN ('none','pending','approved','rejected')),
  accepted_terms_version TEXT,
  accepted_privacy_version TEXT,
  accepted_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_expiry ON sessions(expires_at);

CREATE TABLE IF NOT EXISTS games (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  is_featured INTEGER NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS packages (
  id TEXT PRIMARY KEY,
  game_id TEXT NOT NULL REFERENCES games(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  detail TEXT NOT NULL DEFAULT '',
  retail_price_satang INTEGER NOT NULL CHECK (retail_price_satang >= 0),
  agent_price_satang INTEGER NOT NULL DEFAULT 0 CHECK (agent_price_satang >= 0),
  cost_satang INTEGER NOT NULL DEFAULT 0 CHECK (cost_satang >= 0),
  provider TEXT NOT NULL DEFAULT 'manual' CHECK (provider IN ('manual','24term')),
  provider_product_code TEXT,
  provider_package_id TEXT,
  active INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_packages_game_active ON packages(game_id, active, sort_order);

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  order_no TEXT NOT NULL UNIQUE,
  user_id TEXT NOT NULL REFERENCES users(id),
  game_id TEXT NOT NULL REFERENCES games(id),
  package_id TEXT NOT NULL REFERENCES packages(id),
  game_name_snapshot TEXT NOT NULL,
  package_name_snapshot TEXT NOT NULL,
  player_id TEXT NOT NULL DEFAULT '',
  player_note TEXT NOT NULL DEFAULT '',
  player_data_enc TEXT NOT NULL DEFAULT '',
  total_satang INTEGER NOT NULL CHECK (total_satang >= 0),
  cost_satang INTEGER NOT NULL DEFAULT 0,
  payment_status TEXT NOT NULL DEFAULT 'unpaid' CHECK (payment_status IN ('unpaid','pending_review','approved','rejected')),
  order_status TEXT NOT NULL DEFAULT 'awaiting_payment' CHECK (order_status IN ('awaiting_payment','pending_review','paid','processing','completed','failed','cancelled')),
  fulfillment_status TEXT NOT NULL DEFAULT 'not_started' CHECK (fulfillment_status IN ('not_started','manual','sending','unknown','processing','completed','failed')),
  provider TEXT NOT NULL DEFAULT 'manual',
  provider_order_id TEXT,
  provider_reference TEXT,
  admin_note TEXT NOT NULL DEFAULT '',
  approved_by TEXT REFERENCES users(id),
  approved_at TEXT,
  completed_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_orders_user_date ON orders(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_status_date ON orders(order_status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_reference ON orders(provider_reference);

CREATE TABLE IF NOT EXISTS payments (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  amount_satang INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending_review' CHECK (status IN ('pending_review','approved','rejected')),
  slip_key TEXT NOT NULL,
  slip_sha256 TEXT NOT NULL UNIQUE,
  reviewer_id TEXT REFERENCES users(id),
  review_note TEXT NOT NULL DEFAULT '',
  reviewed_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_payments_order ON payments(order_id, created_at DESC);

CREATE TABLE IF NOT EXISTS site_pages (
  slug TEXT PRIMARY KEY CHECK (slug IN ('terms','privacy')),
  title TEXT NOT NULL,
  html_content TEXT NOT NULL DEFAULT '',
  version TEXT NOT NULL DEFAULT '1.0',
  updated_by TEXT REFERENCES users(id),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL DEFAULT '',
  updated_by TEXT REFERENCES users(id),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS wallets (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  balance_satang INTEGER NOT NULL DEFAULT 0 CHECK (balance_satang >= 0),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS wallet_transactions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  type TEXT NOT NULL CHECK (type IN ('deposit','purchase','refund','admin_adjustment')),
  amount_satang INTEGER NOT NULL CHECK (amount_satang > 0),
  status TEXT NOT NULL DEFAULT 'completed' CHECK (status IN ('pending','completed','reversed')),
  reference TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_wallet_tx_user_date ON wallet_transactions(user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS auth_rate_limits (
  key_hash TEXT PRIMARY KEY,
  attempts INTEGER NOT NULL DEFAULT 0,
  window_started_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id TEXT PRIMARY KEY,
  actor_id TEXT REFERENCES users(id),
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  details_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_audit_created ON audit_logs(created_at DESC);

INSERT OR IGNORE INTO games (id, slug, name, description, is_featured, sort_order) VALUES
  ('game-freefire','free-fire','Free Fire','เติมเพชร Free Fire',1,1),
  ('game-rov','rov','RoV','เติมคูปอง RoV',1,2),
  ('game-pubg','pubg-mobile','PUBG Mobile','เติม UC PUBG Mobile',1,3),
  ('game-roblox','roblox','Roblox','เติม Robux',1,4),
  ('game-valorant','valorant','VALORANT','เติม VP VALORANT',1,5),
  ('game-heartopia','heartopia','Heartopia','เติมไอเทม Heartopia',0,6),
  ('game-zepeto','zepeto','ZEPETO','เติม ZEM และ Coin',0,7),
  ('game-identityv','identity-v','Identity V','เติม Echoes',0,8),
  ('game-deltaforce','delta-force','Delta Force','เติม Delta Coins',0,9);

INSERT OR IGNORE INTO site_pages (slug,title,html_content,version) VALUES
('terms','เงื่อนไขการให้บริการ','<h2>เงื่อนไขการให้บริการ CREAMYU</h2><p>เอกสารฉบับนี้เป็นข้อความเริ่มต้นสำหรับร้านค้า เจ้าของร้านควรตรวจสอบและแก้ไขให้ตรงกับรูปแบบการให้บริการจริงก่อนเปิดรับคำสั่งซื้อ</p><h3>1. การใช้บริการ</h3><p>ผู้ใช้ต้องให้ข้อมูลบัญชีเกมและข้อมูลการติดต่อที่ถูกต้อง ตรวจสอบรายละเอียดสินค้าและแพ็กเกจก่อนยืนยันคำสั่งซื้อ</p><h3>2. การชำระเงินและคำสั่งซื้อ</h3><p>คำสั่งซื้อจะเริ่มดำเนินการหลังจากตรวจสอบและอนุมัติการชำระเงินแล้วเท่านั้น ระยะเวลาดำเนินการขึ้นอยู่กับเกมและผู้ให้บริการ</p><h3>3. การคืนเงินและการแก้ไขปัญหา</h3><p>หากเกิดปัญหากับคำสั่งซื้อ โปรดติดต่อผู้ดูแลร้านพร้อมเลขคำสั่งซื้อ การคืนเงินหรือเครดิตจะดำเนินการตามผลการตรวจสอบ</p><h3>4. การติดต่อ</h3><p>ติดต่อทีมงานผ่านช่องทางที่ประกาศไว้บนเว็บไซต์ CREAMYU</p>','1.0'),
('privacy','นโยบายความเป็นส่วนตัว','<h2>นโยบายความเป็นส่วนตัว CREAMYU</h2><p>เอกสารฉบับนี้เป็นข้อความเริ่มต้น เจ้าของร้านควรตรวจสอบและปรับปรุงให้ตรงกับการเก็บ ใช้ และเปิดเผยข้อมูลจริงก่อนเปิดให้บริการ</p><h3>1. ข้อมูลที่เก็บรวบรวม</h3><p>เราอาจเก็บชื่อผู้ใช้ อีเมล ข้อมูลบัญชีสมาชิก ประวัติคำสั่งซื้อ ข้อมูลผู้เล่น และหลักฐานการชำระเงินที่ผู้ใช้ส่งเข้ามา</p><h3>2. วัตถุประสงค์</h3><p>ใช้ข้อมูลเพื่อสร้างบัญชี จัดการคำสั่งซื้อ ตรวจสอบการชำระเงิน ให้บริการหลังการขาย และรักษาความปลอดภัยของระบบ</p><h3>3. การจัดเก็บและความปลอดภัย</h3><p>ข้อมูลถูกจัดเก็บในระบบฐานข้อมูลและพื้นที่จัดเก็บของผู้ให้บริการคลาวด์ โดยจำกัดการเข้าถึงตามหน้าที่</p><h3>4. การติดต่อเกี่ยวกับข้อมูลส่วนบุคคล</h3><p>ผู้ใช้สามารถติดต่อผู้ดูแลร้านผ่านช่องทางติดต่อที่ประกาศไว้บนเว็บไซต์</p>','1.0');

INSERT OR IGNORE INTO site_settings (key,value) VALUES
('promptpay_id',''),
('store_contact_url',''),
('announcement','');
