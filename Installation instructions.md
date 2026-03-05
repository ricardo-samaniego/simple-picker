# Simple Picker Installation

## Prerequisites

Complete prerequisites list can be found in the full article in this repository (From zero to hero - With SDD superpowers.md)

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/simple-picker.git
cd simple-picker
```

### 2. Database

Create a database and run migrations:

```bash
createdb simple_picker
export DATABASE_URL=postgresql://user:password@localhost:5432/simple_picker
cd server && psql $DATABASE_URL -f migrations/001_initial_schema.sql
psql $DATABASE_URL -f migrations/002_seed_references.sql
psql $DATABASE_URL -f migrations/003_users_credentials.sql
psql $DATABASE_URL -f migrations/004_session.sql
```

**NOTE**: You can launch PostgreSQL server from docker:

```bash
docker volume create postgres-data
docker run --name simple-picker-postgres-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_USER=postgres -e POSTGRES_DB=simple-picker-db -p 5432:5432 -v postgres-data:/var/lib/postgresql -d postgres
```

### 3. Server

```bash
cd server
cp .env.example .env
# Edit .env with your DATABASE_URL
npm install
npm start
```

Server runs on http://localhost:3001

### 4. Client

```bash
cd client
npm install
REACT_APP_API_URL=http://localhost:3001/api npm start
```

Client runs on http://localhost:3000 (CRA default)

## Environment

- **Server:** `PORT` (default 3001), `DATABASE_URL`, `SESSION_SECRET`, `CORS_ORIGIN` (default http://localhost:3000)
- **Client:** `REACT_APP_API_URL` (default http://localhost:3001/api)

## First admin user

After running migrations, create the first administrator via SQL. See `server/migrations/README.md` for instructions.
