CREATE TABLE IF NOT EXISTS subscribers (
  email TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  source TEXT
);

CREATE INDEX IF NOT EXISTS idx_subscribers_created_at ON subscribers (created_at);
