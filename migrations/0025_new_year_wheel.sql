CREATE TABLE IF NOT EXISTS wheel_campaigns (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 0 CHECK (active IN (0,1)),
  starts_at TEXT NOT NULL,
  ends_at TEXT NOT NULL,
  daily_free_limit INTEGER NOT NULL DEFAULT 1 CHECK (daily_free_limit BETWEEN 0 AND 10),
  daily_topup_limit INTEGER NOT NULL DEFAULT 1 CHECK (daily_topup_limit BETWEEN 0 AND 10),
  coupon_valid_days INTEGER NOT NULL DEFAULT 7 CHECK (coupon_valid_days BETWEEN 1 AND 90),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS wheel_prizes (
  id TEXT PRIMARY KEY,
  campaign_id TEXT NOT NULL REFERENCES wheel_campaigns(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  discount_satang INTEGER NOT NULL DEFAULT 0 CHECK (discount_satang BETWEEN 0 AND 1000000),
  weight_bp INTEGER NOT NULL DEFAULT 0 CHECK (weight_bp BETWEEN 0 AND 10000),
  color TEXT NOT NULL DEFAULT '#DDA5C8',
  active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0,1)),
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_wheel_prizes_campaign ON wheel_prizes(campaign_id,active,sort_order);

CREATE TABLE IF NOT EXISTS wheel_spin_credits (
  id TEXT PRIMARY KEY,
  campaign_id TEXT NOT NULL REFERENCES wheel_campaigns(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  credit_type TEXT NOT NULL CHECK (credit_type IN ('daily_free','topup')),
  credit_date TEXT NOT NULL,
  slot_index INTEGER NOT NULL DEFAULT 1,
  earning_order_id TEXT UNIQUE REFERENCES orders(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available','used','expired','cancelled')),
  used_spin_id TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  used_at TEXT,
  UNIQUE(campaign_id,user_id,credit_type,credit_date,slot_index)
);
CREATE INDEX IF NOT EXISTS idx_wheel_credits_user_day ON wheel_spin_credits(campaign_id,user_id,credit_date,status);

CREATE TABLE IF NOT EXISTS wheel_spins (
  id TEXT PRIMARY KEY,
  campaign_id TEXT NOT NULL REFERENCES wheel_campaigns(id) ON DELETE CASCADE,
  credit_id TEXT NOT NULL UNIQUE REFERENCES wheel_spin_credits(id),
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  prize_id TEXT REFERENCES wheel_prizes(id) ON DELETE SET NULL,
  prize_label_snapshot TEXT NOT NULL,
  discount_satang INTEGER NOT NULL DEFAULT 0 CHECK (discount_satang >= 0),
  spin_date TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_wheel_spins_campaign_date ON wheel_spins(campaign_id,spin_date,created_at);
CREATE INDEX IF NOT EXISTS idx_wheel_spins_user ON wheel_spins(user_id,created_at);

CREATE TABLE IF NOT EXISTS wheel_coupons (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  campaign_id TEXT NOT NULL REFERENCES wheel_campaigns(id) ON DELETE CASCADE,
  spin_id TEXT NOT NULL UNIQUE REFERENCES wheel_spins(id),
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  discount_satang INTEGER NOT NULL CHECK (discount_satang > 0),
  status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available','used','expired','cancelled')),
  expires_at TEXT NOT NULL,
  used_order_id TEXT REFERENCES orders(id) ON DELETE SET NULL,
  used_at TEXT,
  admin_note TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_wheel_coupons_user ON wheel_coupons(user_id,status,expires_at);
CREATE INDEX IF NOT EXISTS idx_wheel_coupons_campaign ON wheel_coupons(campaign_id,created_at);

ALTER TABLE orders ADD COLUMN discount_satang INTEGER NOT NULL DEFAULT 0 CHECK (discount_satang >= 0);
ALTER TABLE orders ADD COLUMN coupon_id TEXT;

INSERT OR IGNORE INTO wheel_campaigns(id,name,active,starts_at,ends_at,daily_free_limit,daily_topup_limit,coupon_valid_days)
VALUES('new-year-2026','New Year Lucky Wheel 2026',1,'2026-12-25 00:00:00','2027-01-06 00:00:00',1,1,7);

INSERT OR IGNORE INTO wheel_prizes(id,campaign_id,label,discount_satang,weight_bp,color,active,sort_order) VALUES
('wheel-ny26-2','new-year-2026','ส่วนลด 2 บาท',200,2500,'#F8C5DB',1,10),
('wheel-ny26-3','new-year-2026','ส่วนลด 3 บาท',300,2000,'#E9C7F5',1,20),
('wheel-ny26-5','new-year-2026','ส่วนลด 5 บาท',500,1800,'#C9B8F5',1,30),
('wheel-ny26-7','new-year-2026','ส่วนลด 7 บาท',700,1400,'#F7D1B5',1,40),
('wheel-ny26-10','new-year-2026','ส่วนลด 10 บาท',1000,1000,'#F4E2A2',1,50),
('wheel-ny26-15','new-year-2026','ส่วนลด 15 บาท',1500,600,'#B9E3D0',1,60),
('wheel-ny26-20','new-year-2026','ส่วนลด 20 บาท',2000,200,'#F4B6B6',1,70),
('wheel-ny26-none','new-year-2026','ไม่ได้รับส่วนลด',0,500,'#D9D5E7',1,80);
