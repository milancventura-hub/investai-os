-- ============================================================
-- InvestAI OS — Schema Supabase
-- Cole no SQL Editor do Supabase e execute
-- ============================================================

-- Status por área (semáforos)
CREATE TABLE IF NOT EXISTS status_areas (
  area        TEXT PRIMARY KEY,
  status      TEXT NOT NULL DEFAULT 'atencao' CHECK (status IN ('ok', 'atencao', 'critico')),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Tarefas (backlog unificado)
CREATE TABLE IF NOT EXISTS tarefas (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  area        TEXT NOT NULL,
  titulo      TEXT NOT NULL,
  prioridade  TEXT NOT NULL DEFAULT 'media' CHECK (prioridade IN ('alta', 'media', 'baixa')),
  status      TEXT NOT NULL DEFAULT 'pendente' CHECK (status IN ('pendente', 'em_andamento', 'concluido')),
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Bugs
CREATE TABLE IF NOT EXISTS bugs (
  id           SERIAL PRIMARY KEY,
  descricao    TEXT NOT NULL,
  severidade   TEXT NOT NULL DEFAULT 'media' CHECK (severidade IN ('alta', 'media', 'baixa')),
  status       TEXT NOT NULL DEFAULT 'aberto' CHECK (status IN ('aberto', 'investigando', 'resolvido')),
  created_at   TIMESTAMPTZ DEFAULT NOW(),
  resolved_at  TIMESTAMPTZ
);

-- Reuniões / Sprints
CREATE TABLE IF NOT EXISTS reunioes (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  data        DATE NOT NULL,
  tipo        TEXT NOT NULL DEFAULT 'review',
  conteudo    TEXT NOT NULL DEFAULT '',
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Decisões
CREATE TABLE IF NOT EXISTS decisoes (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  area        TEXT NOT NULL,
  decisao     TEXT NOT NULL,
  motivo      TEXT NOT NULL DEFAULT '',
  impacto     TEXT NOT NULL DEFAULT '',
  data        DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Notas livres por área
CREATE TABLE IF NOT EXISTS notas (
  area        TEXT PRIMARY KEY,
  conteudo    TEXT NOT NULL DEFAULT '',
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Índices
CREATE INDEX IF NOT EXISTS idx_tarefas_area   ON tarefas(area);
CREATE INDEX IF NOT EXISTS idx_tarefas_status ON tarefas(status);
CREATE INDEX IF NOT EXISTS idx_reunioes_data  ON reunioes(data DESC);
CREATE INDEX IF NOT EXISTS idx_decisoes_area  ON decisoes(area, data DESC);

-- RLS (Row Level Security) — desabilitado por enquanto, acesso via anon key
ALTER TABLE status_areas DISABLE ROW LEVEL SECURITY;
ALTER TABLE tarefas      DISABLE ROW LEVEL SECURITY;
ALTER TABLE bugs         DISABLE ROW LEVEL SECURITY;
ALTER TABLE reunioes     DISABLE ROW LEVEL SECURITY;
ALTER TABLE decisoes     DISABLE ROW LEVEL SECURITY;
ALTER TABLE notas        DISABLE ROW LEVEL SECURITY;
