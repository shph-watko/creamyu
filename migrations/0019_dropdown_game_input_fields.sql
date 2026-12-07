-- Add dropdown player input fields and persist their configured options.
-- Rebuild the table so existing records are preserved while expanding the input type constraint.
CREATE TABLE game_input_fields_new (
  id TEXT PRIMARY KEY,
  game_id TEXT NOT NULL REFERENCES games(id) ON DELETE CASCADE,
  field_key TEXT NOT NULL,
  label TEXT NOT NULL,
  input_type TEXT NOT NULL DEFAULT 'text' CHECK(input_type IN ('text','password','email','url','number','image','file','dropdown')),
  placeholder TEXT NOT NULL DEFAULT '',
  required INTEGER NOT NULL DEFAULT 1,
  is_sensitive INTEGER NOT NULL DEFAULT 0,
  active INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 0,
  max_files INTEGER NOT NULL DEFAULT 1 CHECK(max_files BETWEEN 1 AND 10),
  options TEXT NOT NULL DEFAULT '[]',
  UNIQUE(game_id,field_key)
);

INSERT INTO game_input_fields_new
  (id,game_id,field_key,label,input_type,placeholder,required,is_sensitive,active,sort_order,max_files,options)
SELECT
  id,game_id,field_key,label,input_type,placeholder,required,is_sensitive,active,sort_order,max_files,'[]'
FROM game_input_fields;

DROP TABLE game_input_fields;
ALTER TABLE game_input_fields_new RENAME TO game_input_fields;
