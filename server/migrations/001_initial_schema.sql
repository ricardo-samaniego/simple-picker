-- Simple Picker Phase 2: Initial schema
-- Run manually: psql -f migrations/001_initial_schema.sql $DATABASE_URL

CREATE TABLE IF NOT EXISTS product_references (
  id TEXT PRIMARY KEY,
  description TEXT NOT NULL,
  image_url TEXT,
  ean TEXT
);

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  client TEXT NOT NULL,
  reception_date TIMESTAMPTZ NOT NULL,
  priority INTEGER NOT NULL,
  comments TEXT NOT NULL DEFAULT '',
  state TEXT NOT NULL CHECK (state IN ('Pending', 'InProgress', 'Served', 'Cancelled')),
  picking_type TEXT NOT NULL CHECK (picking_type IN ('byReference', 'byLocation')),
  reserved_by_operator_id TEXT,
  served_at TIMESTAMPTZ,
  cancelled_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_lines (
  id SERIAL PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  reference_id TEXT NOT NULL REFERENCES product_references(id),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  quantity_picked INTEGER NOT NULL DEFAULT 0 CHECK (quantity_picked >= 0),
  location_code TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_orders_state ON orders(state);
CREATE INDEX IF NOT EXISTS idx_orders_reception_date ON orders(reception_date);
CREATE INDEX IF NOT EXISTS idx_orders_served_at ON orders(served_at);
CREATE INDEX IF NOT EXISTS idx_orders_cancelled_at ON orders(cancelled_at);
CREATE INDEX IF NOT EXISTS idx_order_lines_order_id ON order_lines(order_id);
