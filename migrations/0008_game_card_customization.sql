-- Add per-game visual controls for the storefront game cards.
ALTER TABLE games ADD COLUMN card_style TEXT NOT NULL DEFAULT 'standard';
ALTER TABLE games ADD COLUMN card_image_fit TEXT NOT NULL DEFAULT 'cover';
ALTER TABLE games ADD COLUMN card_image_ratio TEXT NOT NULL DEFAULT '16/9';
ALTER TABLE games ADD COLUMN card_image_position TEXT NOT NULL DEFAULT 'center';
ALTER TABLE games ADD COLUMN card_radius INTEGER NOT NULL DEFAULT 20;
ALTER TABLE games ADD COLUMN card_image_radius INTEGER NOT NULL DEFAULT 15;
