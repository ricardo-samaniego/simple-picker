# Database Migrations

Run migrations manually. Ensure PostgreSQL is running and `DATABASE_URL` is set.

```bash
# Create database (if needed)
createdb simple_picker

# Run schema
psql $DATABASE_URL -f migrations/001_initial_schema.sql

# Seed references
psql $DATABASE_URL -f migrations/002_seed_references.sql

# Phase 3: Users and credentials
psql $DATABASE_URL -f migrations/003_users_credentials.sql

# Phase 3: Session table
psql $DATABASE_URL -f migrations/004_session.sql
```

## Creating the first admin user (Phase 3)

After running migrations 003 and 004, create the first administrator via SQL. Replace the user ID, username, display name, and password hash with your values. Generate a bcrypt hash for your password (e.g. using Node: `require('bcrypt').hashSync('yourpassword', 10)`).

```sql
-- Example: create admin user (replace values)
INSERT INTO users (id, username, display_name, profile)
VALUES (
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  'admin',
  'Administrator',
  'administrator'
);

INSERT INTO credentials (user_id, password_hash)
VALUES (
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  '$2b$10$...'  -- bcrypt hash of your password (min 8 chars)
);
```

On Windows (PowerShell):

```powershell
$env:PGPASSWORD = "yourpassword"
psql -U postgres -d simple_picker -f migrations/001_initial_schema.sql
psql -U postgres -d simple_picker -f migrations/002_seed_references.sql
psql -U postgres -d simple_picker -f migrations/003_users_credentials.sql
psql -U postgres -d simple_picker -f migrations/004_session.sql
```
