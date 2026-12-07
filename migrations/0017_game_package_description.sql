ALTER TABLE games
ADD COLUMN package_description TEXT NOT NULL
DEFAULT 'เลือกประเทศ / เซิร์ฟเวอร์ แล้วเลือกแพ็กเกจที่ต้องการเติม';
