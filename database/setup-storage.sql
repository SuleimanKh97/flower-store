-- Storage Setup for Flower Store
-- This script sets up the storage bucket for image uploads
-- Run this in your Supabase SQL editor

-- Create storage bucket for product images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'product-images',
  'product-images',
  true,
  10485760, -- 10MB limit
  ARRAY['image/jpeg', 'image/png', 'image/gif', 'image/webp']
) ON CONFLICT (id) DO NOTHING;

-- Create storage policies for public read access
CREATE POLICY "Public read access for product-images" ON storage.objects
FOR SELECT USING (bucket_id = 'product-images');

-- Create storage policies for authenticated users to upload
CREATE POLICY "Authenticated users can upload to product-images" ON storage.objects
FOR INSERT WITH CHECK (
  bucket_id = 'product-images' 
  AND auth.role() = 'authenticated'
);

-- Create storage policies for authenticated users to update their uploads
CREATE POLICY "Authenticated users can update product-images" ON storage.objects
FOR UPDATE USING (
  bucket_id = 'product-images' 
  AND auth.role() = 'authenticated'
);

-- Create storage policies for authenticated users to delete their uploads
CREATE POLICY "Authenticated users can delete product-images" ON storage.objects
FOR DELETE USING (
  bucket_id = 'product-images' 
  AND auth.role() = 'authenticated'
);

-- For development (if you want to allow all operations without authentication)
-- Uncomment the following lines if you want to disable storage RLS for development:

-- ALTER TABLE storage.objects DISABLE ROW LEVEL SECURITY;
-- ALTER TABLE storage.buckets DISABLE ROW LEVEL SECURITY;

-- Note: The storage bucket will be created automatically when you first upload a file
-- This script just ensures the bucket exists with the correct settings
