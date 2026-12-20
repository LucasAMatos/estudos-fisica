-- 0001: tabela de sugestões enviadas pelo site
CREATE TABLE IF NOT EXISTS sugestoes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  mensagem TEXT NOT NULL,
  disciplina TEXT,
  contato TEXT,
  status TEXT NOT NULL DEFAULT 'nova',
  ip_hash TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS ix_sugestoes_created_at ON sugestoes (created_at);
CREATE INDEX IF NOT EXISTS ix_sugestoes_ip ON sugestoes (ip_hash, created_at);
