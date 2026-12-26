ALTER TABLE banners ADD COLUMN text_size_px INTEGER NOT NULL DEFAULT 22 CHECK(text_size_px BETWEEN 12 AND 48);
ALTER TABLE banners ADD COLUMN text_color TEXT NOT NULL DEFAULT '#ffffff';
UPDATE banners SET overlay_opacity=1;
