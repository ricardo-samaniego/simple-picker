-- Seed sample references for development
-- Run after 001_initial_schema.sql

INSERT INTO product_references (id, description, image_url, ean) VALUES
  ('REF-3301', 'Tomate triturado 400g', 'https://placehold.co/96x96/f5f5f4/78716c?text=Tomate', '8412345678011'),
  ('REF-4420', 'Conserva atún aceite', 'https://placehold.co/96x96/f5f5f4/78716c?text=Atún', '8412345678028'),
  ('REF-8842', 'Aceite de oliva 1L', 'https://placehold.co/96x96/f5f5f4/78716c?text=Aceite', '8412345678035'),
  ('REF-9201', 'Arroz integral 1kg', 'https://placehold.co/96x96/f5f5f4/78716c?text=Arroz', '8412345678042'),
  ('REF-5512', 'Leche entera 1L', 'https://placehold.co/96x96/f5f5f4/78716c?text=Leche', '8412345678059'),
  ('REF-7710', 'Harina trigo 500g', 'https://placehold.co/96x96/f5f5f4/78716c?text=Harina', '8412345678066'),
  ('REF-9923', 'Azúcar blanco 1kg', 'https://placehold.co/96x96/f5f5f4/78716c?text=Azúcar', '8412345678073'),
  ('REF-1105', 'Aceitunas verdes 200g', 'https://placehold.co/96x96/f5f5f4/78716c?text=Aceitunas', '8412345678080'),
  ('REF-2201', 'Legumbres cocidas 400g', 'https://placehold.co/96x96/f5f5f4/78716c?text=Legumbres', '8412345678097')
ON CONFLICT (id) DO UPDATE SET description = EXCLUDED.description, image_url = EXCLUDED.image_url, ean = EXCLUDED.ean;
