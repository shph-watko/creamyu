ALTER TABLE packages ADD COLUMN promo_price_satang INTEGER;
ALTER TABLE packages ADD COLUMN promo_active INTEGER NOT NULL DEFAULT 0;
ALTER TABLE packages ADD COLUMN promo_starts_at TEXT;
ALTER TABLE packages ADD COLUMN promo_ends_at TEXT;
