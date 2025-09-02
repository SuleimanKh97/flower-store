-- Admin Authentication Setup for Flower Store
-- This script sets up proper RLS policies for admin access
-- Run this after setting up your tables

-- Enable RLS on all tables (if not already enabled)
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_specifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE store_settings ENABLE ROW LEVEL SECURITY;

-- Drop existing policies (if any)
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

-- Create policies for public read access (for the store frontend)
CREATE POLICY "Public read access for categories" ON categories FOR SELECT USING (is_active = true);
CREATE POLICY "Public read access for products" ON products FOR SELECT USING (is_active = true);
CREATE POLICY "Public read access for product_images" ON product_images FOR SELECT USING (true);
CREATE POLICY "Public read access for product_variants" ON product_variants FOR SELECT USING (true);
CREATE POLICY "Public read access for product_specifications" ON product_specifications FOR SELECT USING (true);
CREATE POLICY "Public read access for store_settings" ON store_settings FOR SELECT USING (true);

-- Create policies for admin users (full CRUD access)
-- Admin users are identified by having role='admin' in user_metadata or email ending with @admin.com

-- Categories policies
CREATE POLICY "Admin full access to categories" ON categories FOR ALL USING (
  auth.role() = 'authenticated' AND (
    auth.jwt() ->> 'user_metadata' ->> 'role' = 'admin' OR
    auth.jwt() ->> 'email' LIKE '%@admin.com'
  )
);

-- Products policies
CREATE POLICY "Admin full access to products" ON products FOR ALL USING (
  auth.role() = 'authenticated' AND (
    auth.jwt() ->> 'user_metadata' ->> 'role' = 'admin' OR
    auth.jwt() ->> 'email' LIKE '%@admin.com'
  )
);

-- Product Images policies
CREATE POLICY "Admin full access to product_images" ON product_images FOR ALL USING (
  auth.role() = 'authenticated' AND (
    auth.jwt() ->> 'user_metadata' ->> 'role' = 'admin' OR
    auth.jwt() ->> 'email' LIKE '%@admin.com'
  )
);

-- Product Variants policies
CREATE POLICY "Admin full access to product_variants" ON product_variants FOR ALL USING (
  auth.role() = 'authenticated' AND (
    auth.jwt() ->> 'user_metadata' ->> 'role' = 'admin' OR
    auth.jwt() ->> 'email' LIKE '%@admin.com'
  )
);

-- Product Specifications policies
CREATE POLICY "Admin full access to product_specifications" ON product_specifications FOR ALL USING (
  auth.role() = 'authenticated' AND (
    auth.jwt() ->> 'user_metadata' ->> 'role' = 'admin' OR
    auth.jwt() ->> 'email' LIKE '%@admin.com'
  )
);

-- Customers policies
CREATE POLICY "Admin full access to customers" ON customers FOR ALL USING (
  auth.role() = 'authenticated' AND (
    auth.jwt() ->> 'user_metadata' ->> 'role' = 'admin' OR
    auth.jwt() ->> 'email' LIKE '%@admin.com'
  )
);

-- Orders policies
CREATE POLICY "Admin full access to orders" ON orders FOR ALL USING (
  auth.role() = 'authenticated' AND (
    auth.jwt() ->> 'user_metadata' ->> 'role' = 'admin' OR
    auth.jwt() ->> 'email' LIKE '%@admin.com'
  )
);

-- Order Items policies
CREATE POLICY "Admin full access to order_items" ON order_items FOR ALL USING (
  auth.role() = 'authenticated' AND (
    auth.jwt() ->> 'user_metadata' ->> 'role' = 'admin' OR
    auth.jwt() ->> 'email' LIKE '%@admin.com'
  )
);

-- Store Settings policies
CREATE POLICY "Admin full access to store_settings" ON store_settings FOR ALL USING (
  auth.role() = 'authenticated' AND (
    auth.jwt() ->> 'user_metadata' ->> 'role' = 'admin' OR
    auth.jwt() ->> 'email' LIKE '%@admin.com'
  )
);

-- Create a function to check if user is admin
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN (
    auth.role() = 'authenticated' AND (
      auth.jwt() ->> 'user_metadata' ->> 'role' = 'admin' OR
      auth.jwt() ->> 'email' LIKE '%@admin.com'
    )
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;

-- Note: Make sure to create an admin user in Supabase Auth with:
-- 1. Email ending with @admin.com, OR
-- 2. User metadata with role: 'admin'
