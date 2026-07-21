CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS bootstrap_checks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  label text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);