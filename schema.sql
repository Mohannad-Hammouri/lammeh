-- قاعدة بيانات لمّة (Cloudflare D1)
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  created_at INTEGER NOT NULL,
  paddle_customer TEXT,
  sub_id TEXT,
  sub_status TEXT,
  plus_until INTEGER NOT NULL DEFAULT 0,
  pass_until INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS users_customer ON users(paddle_customer);
CREATE INDEX IF NOT EXISTS users_sub ON users(sub_id);

CREATE TABLE IF NOT EXISTS codes (
  email TEXT PRIMARY KEY,
  code_hash TEXT NOT NULL,
  expires INTEGER NOT NULL,
  tries INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id);

CREATE TABLE IF NOT EXISTS events (
  id TEXT PRIMARY KEY,
  at INTEGER NOT NULL,
  note TEXT
);

CREATE TABLE IF NOT EXISTS content (
  game TEXT NOT NULL,
  pack TEXT NOT NULL,
  body TEXT NOT NULL,
  PRIMARY KEY (game, pack)
);
