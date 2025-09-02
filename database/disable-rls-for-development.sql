-- Temporary script to disable RLS for development
-- WARNING: This should only be used for development/testing
-- In production, you should use proper authentication and RLS policies

-- Disable RLS on all tables
ALTER TABLE categories DISABLE ROW LEVEL SECURITY;
ALTER TABLE products DISABLE ROW LEVEL SECURITY;
ALTER TABLE product_images DISABLE ROW LEVEL SECURITY;
ALTER TABLE product_variants DISABLE ROW LEVEL SECURITY;
ALTER TABLE product_specifications DISABLE ROW LEVEL SECURITY;
ALTER TABLE customers DISABLE ROW LEVEL SECURITY;
ALTER TABLE orders DISABLE ROW LEVEL SECURITY;
ALTER TABLE order_items DISABLE ROW LEVEL SECURITY;
ALTER TABLE store_settings DISABLE ROW LEVEL SECURITY;

-- Drop existing policies (optional, since RLS is disabled)
DROP POLICY IF EXISTS "Public read access for categories" ON categories;
DROP POLICY IF EXISTS "Public read access for products" ON products;
DROP POLICY IF EXISTS "Public read access for product_images" ON product_images;
DROP POLICY IF EXISTS "Public read access for product_variants" ON product_variants;
DROP POLICY IF EXISTS "Public read access for product_specifications" ON product_specifications;
DROP POLICY IF EXISTS "Public read access for store_settings" ON store_settings;

DROP POLICY IF EXISTS "Authenticated users can manage categories" ON categories;
DROP POLICY IF EXISTS "Authenticated users can manage products" ON products;
DROP POLICY IF EXISTS "Authenticated users can manage product_images" ON product_images;
DROP POLICY IF EXISTS "Authenticated users can manage product_variants" ON product_variants;
DROP POLICY IF EXISTS "Authenticated users can manage product_specifications" ON product_specifications;
DROP POLICY IF EXISTS "Authenticated users can manage customers" ON customers;
DROP POLICY IF EXISTS "Authenticated users can manage orders" ON orders;
DROP POLICY IF EXISTS "Authenticated users can manage order_items" ON order_items;
DROP POLICY IF EXISTS "Authenticated users can manage store_settings" ON store_settings;

-- Note: To re-enable RLS later, run the setup-admin-tables.sql script again
