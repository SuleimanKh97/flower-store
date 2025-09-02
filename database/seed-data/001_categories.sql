-- Seed data for categories
-- Run this after creating the schema to populate initial categories

INSERT INTO categories (id, name, slug, description, image_url, sort_order, is_active) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Roses', 'roses', 'Beautiful roses for every occasion', 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=400', 1, true),
('550e8400-e29b-41d4-a716-446655440002', 'Tulips', 'tulips', 'Elegant tulips in various colors', 'https://images.unsplash.com/photo-1520637836862-4d197d17c90a?w=400', 2, true),
('550e8400-e29b-41d4-a716-446655440003', 'Lilies', 'lilies', 'Graceful lilies with stunning fragrance', 'https://images.unsplash.com/photo-1524386416438-98b9b2d4b433?w=400', 3, true),
('550e8400-e29b-41d4-a716-446655440004', 'Orchids', 'orchids', 'Exotic orchids for sophisticated taste', 'https://images.unsplash.com/photo-1452827073306-6e6e661baf57?w=400', 4, true),
('550e8400-e29b-41d4-a716-446655440005', 'Sunflowers', 'sunflowers', 'Bright and cheerful sunflowers', 'https://images.unsplash.com/photo-1470509037663-253afd7f0f51?w=400', 5, true),
('550e8400-e29b-41d4-a716-446655440006', 'Bouquets', 'bouquets', 'Carefully crafted flower bouquets', 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=400', 6, true),
('550e8400-e29b-41d4-a716-446655440007', 'Arrangements', 'arrangements', 'Professional flower arrangements', 'https://images.unsplash.com/photo-1487070183336-b863922373d4?w=400', 7, true),
('550e8400-e29b-41d4-a716-446655440008', 'Plants', 'plants', 'Indoor and outdoor plants', 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400', 8, true),
('550e8400-e29b-41d4-a716-446655440009', 'Wedding Flowers', 'wedding-flowers', 'Special flowers for your wedding day', 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400', 9, true),
('550e8400-e29b-41d4-a716-446655440010', 'Sympathy Flowers', 'sympathy-flowers', 'Respectful flowers for sympathy', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400', 10, true);

-- Subcategories for roses
INSERT INTO categories (id, name, slug, description, parent_id, sort_order, is_active) VALUES
('550e8400-e29b-41d4-a716-446655440011', 'Red Roses', 'red-roses', 'Classic red roses', '550e8400-e29b-41d4-a716-446655440001', 1, true),
('550e8400-e29b-41d4-a716-446655440012', 'White Roses', 'white-roses', 'Pure white roses', '550e8400-e29b-41d4-a716-446655440001', 2, true),
('550e8400-e29b-41d4-a716-446655440013', 'Pink Roses', 'pink-roses', 'Romantic pink roses', '550e8400-e29b-41d4-a716-446655440001', 3, true),
('550e8400-e29b-41d4-a716-446655440014', 'Yellow Roses', 'yellow-roses', 'Cheerful yellow roses', '550e8400-e29b-41d4-a716-446655440001', 4, true);

