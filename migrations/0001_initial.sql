-- Reservas: 1 por livro (RN-01, RF-19). O livro em si vive em data/books.json; aqui só o id.
CREATE TABLE reservations (
  book_id     TEXT PRIMARY KEY,
  name        TEXT NOT NULL
              CHECK (length(trim(name)) BETWEEN 2 AND 100),  -- RN-03
  token_hash  TEXT NOT NULL,                                  -- SHA-256 do código de cancelamento
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Registro do que acontece, para investigar trotes (medida 6 da seção 10.4 dos requisitos).
CREATE TABLE events (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  type        TEXT NOT NULL,   -- 'reservation_created' | 'reservation_cancelled' | 'reservation_removed_by_admin'
  book_id     TEXT NOT NULL,
  name        TEXT,
  ip_hash     TEXT,            -- IP com "sal" (LGPD): agrupa sem identificar
  user_agent  TEXT,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
