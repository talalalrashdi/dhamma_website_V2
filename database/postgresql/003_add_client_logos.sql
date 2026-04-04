CREATE TABLE IF NOT EXISTS client_logos (
  id BIGSERIAL PRIMARY KEY,
  image_path TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_client_logos_active_position
  ON client_logos(active, position, id);
