CREATE TABLE IF NOT EXISTS game_countries (
  id TEXT PRIMARY KEY,
  game_id TEXT NOT NULL REFERENCES games(id) ON DELETE CASCADE,
  country_code TEXT NOT NULL,
  name TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT(datetime('now')),
  UNIQUE(game_id, country_code),
  UNIQUE(game_id, name)
);

INSERT OR IGNORE INTO game_countries(id, game_id, country_code, name, sort_order, active)
SELECT 'TH-' || id, id, 'TH', 'ประเทศไทย', 0, 1
FROM games;

ALTER TABLE packages ADD COLUMN country_id TEXT REFERENCES game_countries(id) ON DELETE SET NULL;

UPDATE packages
SET country_id = (
  SELECT c.id
  FROM game_countries c
  WHERE c.game_id = packages.game_id AND c.country_code = 'TH'
)
WHERE country_id IS NULL;
