-- Allow a game input field to appear only for a selected country/server/top-up method.
-- Fields without a scope remain visible for every package, preserving existing behavior.
CREATE TABLE IF NOT EXISTS game_input_field_scopes (
  field_id TEXT PRIMARY KEY REFERENCES game_input_fields(id) ON DELETE CASCADE,
  country_id TEXT NOT NULL REFERENCES game_countries(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_game_input_field_scopes_country
  ON game_input_field_scopes(country_id);

-- Roblox password is needed only for ID-Pass, never for Username packages.
INSERT OR IGNORE INTO game_input_field_scopes(field_id, country_id)
SELECT f.id, c.id
FROM game_input_fields f
JOIN games g ON g.id=f.game_id
JOIN game_countries c ON c.game_id=g.id AND c.name='ID-Pass'
WHERE g.slug='roblox'
  AND f.field_key='field_4b8497578d6942f5'
  AND f.input_type='password';
