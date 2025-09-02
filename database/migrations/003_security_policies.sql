-- Row Level Security Policies
-- Run this after creating the tables to enable proper security

-- Enable RLS on all tables
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE coupon_usage ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlists ENABLE ROW LEVEL SECURITY;

-- Analytics tables (more permissive for tracking)
ALTER TABLE user_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE page_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE search_queries ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE checkout_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_interactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE ab_tests ENABLE ROW LEVEL SECURITY;
ALTER TABLE ab_test_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE performance_metrics ENABLE ROW LEVEL SECURITY;

-- Public read access for catalog data
CREATE POLICY "Categories are viewable by everyone" ON categories
    FOR SELECT USING (is_active = true);

CREATE POLICY "Products are viewable by everyone" ON products
    FOR SELECT USING (is_active = true);

CREATE POLICY "Product variants are viewable by everyone" ON product_variants
    FOR SELECT USING (is_active = true);

CREATE POLICY "Approved reviews are viewable by everyone" ON reviews
    FOR SELECT USING (is_approved = true);

-- User profile policies
CREATE POLICY "Users can view own profile" ON user_profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON user_profiles
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON user_profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- User addresses policies
CREATE POLICY "Users can view own addresses" ON user_addresses
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own addresses" ON user_addresses
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own addresses" ON user_addresses
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own addresses" ON user_addresses
    FOR DELETE USING (auth.uid() = user_id);

-- Orders policies
CREATE POLICY "Users can view own orders" ON orders
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own orders" ON orders
    FOR INSERT WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Order items viewable by order owner" ON order_items
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM orders 
            WHERE orders.id = order_items.order_id 
            AND (orders.user_id = auth.uid() OR orders.user_id IS NULL)
        )
    );

CREATE POLICY "Order items insertable by order owner" ON order_items
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM orders 
            WHERE orders.id = order_items.order_id 
            AND (orders.user_id = auth.uid() OR orders.user_id IS NULL)
        )
    );

-- Reviews policies
CREATE POLICY "Users can view all approved reviews" ON reviews
    FOR SELECT USING (is_approved = true);

CREATE POLICY "Users can insert own reviews" ON reviews
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own reviews" ON reviews
    FOR UPDATE USING (auth.uid() = user_id AND is_approved = false);

-- Wishlist policies
CREATE POLICY "Users can view own wishlist" ON wishlists
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own wishlist" ON wishlists
    FOR ALL USING (auth.uid() = user_id);

-- Newsletter policies (allow anonymous subscriptions)
CREATE POLICY "Anyone can subscribe to newsletter" ON newsletter_subscriptions
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can view own subscription" ON newsletter_subscriptions
    FOR SELECT USING (
        auth.uid() IS NOT NULL AND 
        email = (SELECT email FROM auth.users WHERE id = auth.uid())
    );

-- Analytics policies (allow anonymous tracking)
CREATE POLICY "Allow anonymous session tracking" ON user_sessions
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow session updates" ON user_sessions
    FOR UPDATE USING (true);

CREATE POLICY "Allow anonymous page view tracking" ON page_views
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow anonymous product view tracking" ON product_views
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow product view updates" ON product_views
    FOR UPDATE USING (true);

CREATE POLICY "Allow anonymous analytics events" ON analytics_events
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow anonymous search tracking" ON search_queries
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow anonymous cart event tracking" ON cart_events
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow anonymous checkout tracking" ON checkout_events
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow anonymous interaction tracking" ON user_interactions
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow anonymous performance tracking" ON performance_metrics
    FOR INSERT WITH CHECK (true);

-- Admin policies (for dashboard access)
-- Note: You'll need to create an admin role and assign it to admin users

-- Create admin role
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'admin') THEN
        CREATE ROLE admin;
    END IF;
END
$$;

-- Grant admin access to all tables
GRANT ALL ON ALL TABLES IN SCHEMA public TO admin;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO admin;

-- Admin policies for full access
CREATE POLICY "Admins can do everything on categories" ON categories
    FOR ALL TO admin USING (true) WITH CHECK (true);

CREATE POLICY "Admins can do everything on products" ON products
    FOR ALL TO admin USING (true) WITH CHECK (true);

CREATE POLICY "Admins can do everything on orders" ON orders
    FOR ALL TO admin USING (true) WITH CHECK (true);

CREATE POLICY "Admins can do everything on reviews" ON reviews
    FOR ALL TO admin USING (true) WITH CHECK (true);

-- Function to check if user is admin
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM user_profiles 
        WHERE id = auth.uid() 
        AND (auth.jwt() ->> 'role') = 'admin'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Coupons policies (admin only for management)
CREATE POLICY "Admins can manage coupons" ON coupons
    FOR ALL USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Anyone can view active coupons" ON coupons
    FOR SELECT USING (is_active = true AND (expires_at IS NULL OR expires_at > NOW()));

-- Coupon usage tracking
CREATE POLICY "Users can view own coupon usage" ON coupon_usage
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Anyone can insert coupon usage" ON coupon_usage
    FOR INSERT WITH CHECK (true);

