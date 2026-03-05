-- Add operator user (username: operator)
-- Run manually: psql $DATABASE_URL -f migrations/005_seed_operator.sql
-- Change 'changeme' to your desired password before running.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

INSERT INTO users (id, username, display_name, profile)
VALUES (
  gen_random_uuid(),
  'operator',
  'Operator',
  'operator'
)
ON CONFLICT (username) DO NOTHING;

INSERT INTO credentials (user_id, password_hash)
SELECT id, crypt('changeme', gen_salt('bf'))
FROM users WHERE username = 'operator'
AND NOT EXISTS (SELECT 1 FROM credentials c WHERE c.user_id = users.id);
