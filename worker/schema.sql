-- Tek tablo, iki satır. Çalıştırmak tekrar çalıştırılabilir (mevcut sayıları sıfırlamaz).
CREATE TABLE IF NOT EXISTS counters (
  name TEXT PRIMARY KEY,
  n    INTEGER NOT NULL DEFAULT 0
);

INSERT OR IGNORE INTO counters (name, n) VALUES ('views', 0), ('tests', 0);

-- "Herkes" seçilen mesajlar. approved = 1 olanlar sitede görünür.
CREATE TABLE IF NOT EXISTS messages (
  id      INTEGER PRIMARY KEY AUTOINCREMENT,
  text    TEXT NOT NULL,
  nick    TEXT NOT NULL DEFAULT '',
  approved INTEGER NOT NULL DEFAULT 0,
  created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
