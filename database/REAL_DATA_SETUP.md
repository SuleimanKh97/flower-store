# Real Data Setup for Admin Panel

This guide will help you set up real data for your flower store admin panel by connecting it to your Supabase database.

## Prerequisites

1. You have a Supabase project set up
2. Your environment variables are configured in `.env.local`:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

## Step 1: Set Up Database Tables

1. Go to your Supabase dashboard
2. Navigate to the SQL Editor
3. Copy and paste the contents of `database/setup-admin-tables-dev.sql` (development version with RLS disabled)
4. Run the script

This will create all the necessary tables:
- `categories` - Product categories
- `products` - Product information
- `product_images` - Product images
- `product_variants` - Product variants (size, color, etc.)
- `product_specifications` - Product specifications
- `customers` - Customer information
- `orders` - Order information
- `order_items` - Individual items in orders
- `store_settings` - Store configuration

## Step 2: Set Up Storage Bucket

1. **Run the storage setup script:**
   - Go to your Supabase dashboard
   - Navigate to SQL Editor
   - Copy and paste the contents of `database/setup-storage.sql`
   - Click "Run"

2. **Or manually create the bucket:**
   - In your Supabase dashboard, go to Storage
   - Create a new bucket called `product-images`
   - Set it to public
   - Configure the bucket policies to allow authenticated users to upload images

**For Development (if you encounter upload issues):**
- Go to Storage > Policies in your Supabase dashboard
- Disable RLS for the `product-images` bucket temporarily

## Step 3: Configure Row Level Security (RLS) and Admin Authentication

**For Development**: The `setup-admin-tables-dev.sql` script disables RLS for easier development and testing.

**For Production with Admin Authentication**: 
1. Run `database/setup-admin-tables.sql` to create tables with RLS enabled
2. Run `database/setup-admin-auth.sql` to set up proper RLS policies for admin access
3. Create an admin user in Supabase Auth:
   - Go to Authentication > Users in your Supabase dashboard
   - Create a new user with email ending in `@admin.com` (e.g., `admin@flowerstore.com`)
   - OR set user metadata with `role: 'admin'`
4. Test admin login at `/admin/login`

## Step 4: Test the Connection

1. Start your development server: `pnpm dev`
2. Navigate to `/admin/login` in your browser
3. Sign in with your admin credentials
4. You should be redirected to `/admin/dashboard`
5. Check the browser console for any errors
6. Try to:
   - View the dashboard (should show real stats)
   - Add a new category
   - Add a new product
   - Edit existing data
   - Test logout functionality

## Step 5: Add Sample Data (Optional)

You can add sample data to test the functionality:

### Add Sample Categories
```sql
INSERT INTO categories (name, description, slug, sort_order) VALUES
('Sunflowers', 'Bright and cheerful sunflowers', 'sunflowers', 6),
('Daisies', 'Simple and elegant daisies', 'daisies', 7),
('Carnations', 'Long-lasting carnations', 'carnations', 8);
```

### Add Sample Products
```sql
INSERT INTO products (name, description, category_id, price, stock_quantity, is_active) VALUES
('Classic Red Rose Bouquet', 'A beautiful arrangement of premium red roses', 
 (SELECT id FROM categories WHERE name = 'Roses'), 45.00, 25, true),
('Pure White Rose Bouquet', 'Elegant white roses for special occasions',
 (SELECT id FROM categories WHERE name = 'Roses'), 42.00, 20, true);
```

## Troubleshooting

### Common Issues

1. **"Error fetching products"**
   - Check if the `products` table exists
   - Verify RLS policies are configured correctly
   - Check browser console for specific error messages

2. **"Error creating product"**
   - Ensure all required fields are filled
   - Check if the category_id exists
   - Verify the user has proper permissions

3. **Images not uploading**
   - Check if the `product-images` storage bucket exists
   - Verify storage policies allow uploads
   - Check file size limits

4. **Authentication errors**
   - Ensure user is logged in
   - Check RLS policies for authenticated users
   - For development, use the dev setup script that disables RLS

5. **RLS Policy Violation errors**
   - If you see "new row violates row-level security policy" errors
   - For development: Run `database/disable-rls-for-development.sql` to disable RLS temporarily
   - For production: Ensure you're logged in as an admin user and RLS policies are properly configured
   - Verify Supabase client configuration

6. **Authentication errors**
   - Ensure you're using the correct admin credentials
   - Check that your email ends with `@admin.com` or has `role: 'admin'` in user metadata
   - Verify the admin user exists in Supabase Auth
   - Check browser console for specific auth error messages

### Debug Mode

To see detailed error messages, check the browser console and look for:
- Network requests to Supabase
- Error responses from the API
- JavaScript errors in the admin components

## Data Structure

### Products Table
- `id` - Unique identifier (UUID)
- `name` - Product name
- `description` - Full description
- `short_description` - Brief description for cards
- `category_id` - Reference to categories table
- `price` - Product price
- `compare_price` - Original price for sales
- `stock_quantity` - Available stock
- `is_active` - Whether product is visible
- `is_featured` - Whether to show in featured section
- `tags` - Array of tags for search

### Categories Table
- `id` - Unique identifier (UUID)
- `name` - Category name
- `description` - Category description
- `slug` - URL-friendly name
- `is_active` - Whether category is visible
- `sort_order` - Display order

## Next Steps

1. **Add more features:**
   - Order management
   - Customer management
   - Inventory tracking
   - Sales analytics

2. **Enhance security:**
   - Role-based access control
   - Admin user management
   - Audit logging

3. **Improve UX:**
   - Bulk operations
   - Advanced filtering
   - Export functionality
   - Real-time updates

## Support

If you encounter issues:
1. Check the browser console for errors
2. Verify your Supabase configuration
3. Test the API endpoints directly in Supabase
4. Review the RLS policies and permissions
