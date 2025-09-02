# Flower Store Database Setup Guide

This guide will help you set up the complete database schema for the Flower Store e-commerce platform with comprehensive analytics tracking.

## Prerequisites

1. A Supabase account (sign up at [supabase.com](https://supabase.com))
2. A new Supabase project created

## Setup Instructions

### Step 1: Create a New Supabase Project

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Click "New Project"
3. Choose your organization
4. Enter project details:
   - **Name**: Flower Store
   - **Database Password**: Choose a strong password
   - **Region**: Select the closest region to your users
5. Click "Create new project"
6. Wait for the project to be ready (usually 1-2 minutes)

### Step 2: Get Your Project Credentials

1. In your Supabase dashboard, go to **Settings** > **API**
2. Copy the following values:
   - **Project URL** (something like `https://xxxxx.supabase.co`)
   - **Anon public key** (starts with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9`)

### Step 3: Configure Environment Variables

1. In your React project root, create a `.env` file:
```bash
cp .env.example .env
```

2. Edit the `.env` file and add your Supabase credentials:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
VITE_APP_NAME=Flower Store
VITE_APP_URL=http://localhost:5173
VITE_ENABLE_ANALYTICS=true
```

### Step 4: Run Database Migrations

Execute the SQL files in order in your Supabase SQL Editor:

#### 4.1 Initial Schema
1. Go to **SQL Editor** in your Supabase dashboard
2. Create a new query
3. Copy and paste the contents of `migrations/001_initial_schema.sql`
4. Click "Run" to execute

#### 4.2 Analytics Schema
1. Create another new query
2. Copy and paste the contents of `migrations/002_analytics_schema.sql`
3. Click "Run" to execute

#### 4.3 Security Policies
1. Create another new query
2. Copy and paste the contents of `migrations/003_security_policies.sql`
3. Click "Run" to execute

### Step 5: Seed Initial Data (Optional)

To populate your database with sample data:

#### 5.1 Categories
1. Create a new query
2. Copy and paste the contents of `seed-data/001_categories.sql`
3. Click "Run" to execute

#### 5.2 Products
1. Create a new query
2. Copy and paste the contents of `seed-data/002_products.sql`
3. Click "Run" to execute

### Step 6: Enable Authentication

1. Go to **Authentication** > **Settings** in your Supabase dashboard
2. Configure your authentication providers:
   - **Email**: Enable email authentication
   - **Social providers**: Optionally enable Google, Facebook, etc.
3. Configure email templates if needed

### Step 7: Set Up Storage (Optional)

For product images and user uploads:

1. Go to **Storage** in your Supabase dashboard
2. Create a new bucket called `product-images`
3. Set the bucket to public if you want direct image access
4. Configure upload policies as needed

## Database Schema Overview

### Core E-commerce Tables

- **categories**: Product categories and subcategories
- **products**: Main product catalog
- **product_variants**: Product variations (size, color, etc.)
- **user_profiles**: Extended user information
- **user_addresses**: Customer shipping/billing addresses
- **orders**: Customer orders
- **order_items**: Individual items in orders
- **reviews**: Product reviews and ratings
- **coupons**: Discount codes and promotions
- **wishlists**: Customer wishlist items
- **newsletter_subscriptions**: Email newsletter subscribers

### Analytics Tables

- **user_sessions**: Track user sessions and behavior
- **page_views**: Track page visits and time spent
- **product_views**: Detailed product viewing analytics
- **analytics_events**: General event tracking
- **search_queries**: Search behavior tracking
- **cart_events**: Shopping cart interactions
- **checkout_events**: Checkout funnel tracking
- **user_interactions**: Click and interaction tracking
- **performance_metrics**: Website performance data

### Key Features

1. **Comprehensive Analytics**: Track every customer interaction
2. **Multi-language Support**: Ready for English/Arabic content
3. **Row Level Security**: Secure data access policies
4. **Product Variants**: Support for different sizes, colors, etc.
5. **Order Management**: Complete order lifecycle tracking
6. **Review System**: Customer reviews and ratings
7. **Coupon System**: Flexible discount and promotion system
8. **Wishlist**: Customer wishlist functionality

## Analytics Tracking

The database is designed to track:

- **Session Data**: User sessions, device info, location
- **Page Views**: Every page visit with time spent
- **Product Views**: Detailed product interaction tracking
- **Search Behavior**: What users search for and click
- **Cart Interactions**: Add/remove/update cart items
- **Checkout Funnel**: Step-by-step checkout tracking
- **User Interactions**: Clicks, hovers, form interactions
- **Performance**: Page load times and performance metrics

## Security

- **Row Level Security (RLS)** enabled on all tables
- **User-specific data** protected by authentication
- **Anonymous tracking** allowed for analytics
- **Admin role** for management access
- **Secure policies** for data access control

## Maintenance

### Regular Tasks

1. **Monitor Analytics**: Check the analytics views for insights
2. **Clean Old Data**: Periodically clean old analytics data
3. **Update Products**: Keep product catalog updated
4. **Review Performance**: Monitor database performance

### Useful Queries

Check daily analytics:
```sql
SELECT * FROM daily_analytics ORDER BY date DESC LIMIT 30;
```

View product performance:
```sql
SELECT * FROM product_performance ORDER BY total_views DESC LIMIT 20;
```

Monitor conversion funnel:
```sql
SELECT * FROM conversion_funnel;
```

## Troubleshooting

### Common Issues

1. **Permission Errors**: Make sure RLS policies are correctly applied
2. **Connection Issues**: Verify your environment variables
3. **Missing Data**: Check if seed data was properly inserted
4. **Analytics Not Working**: Verify analytics tables were created

### Support

For issues with this database setup:
1. Check the Supabase documentation
2. Review the SQL error messages
3. Verify all migrations ran successfully
4. Check the browser console for JavaScript errors

## Next Steps

After setting up the database:

1. Test the connection from your React app
2. Implement the analytics tracking in your frontend
3. Set up the admin dashboard for managing products
4. Configure email notifications for orders
5. Set up backup and monitoring

Your Flower Store database is now ready for production use!

