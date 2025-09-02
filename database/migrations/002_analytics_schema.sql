-- Analytics and Customer Tracking Schema
-- This schema tracks every customer interaction on the website
-- Run this after the initial schema

-- User sessions tracking
CREATE TABLE user_sessions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    session_id VARCHAR(255) UNIQUE NOT NULL,
    user_id UUID REFERENCES auth.users(id), -- NULL for anonymous users
    ip_address INET,
    user_agent TEXT,
    device_type VARCHAR(50), -- desktop, mobile, tablet
    browser VARCHAR(100),
    operating_system VARCHAR(100),
    country VARCHAR(2),
    city VARCHAR(255),
    referrer_url TEXT,
    landing_page TEXT,
    utm_source VARCHAR(255),
    utm_medium VARCHAR(255),
    utm_campaign VARCHAR(255),
    utm_term VARCHAR(255),
    utm_content VARCHAR(255),
    started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    ended_at TIMESTAMP WITH TIME ZONE,
    duration_seconds INTEGER,
    page_views_count INTEGER DEFAULT 0,
    is_bounce BOOLEAN DEFAULT false, -- Single page visit
    converted BOOLEAN DEFAULT false -- Made a purchase
);

-- Page views tracking
CREATE TABLE page_views (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    session_id VARCHAR(255) REFERENCES user_sessions(session_id),
    user_id UUID REFERENCES auth.users(id),
    page_url TEXT NOT NULL,
    page_title VARCHAR(255),
    page_type VARCHAR(50), -- home, product, category, cart, checkout, etc.
    referrer_url TEXT,
    time_on_page_seconds INTEGER,
    scroll_depth_percentage INTEGER, -- How far user scrolled
    viewport_width INTEGER,
    viewport_height INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    exited_at TIMESTAMP WITH TIME ZONE
);

-- Product views tracking (detailed product interaction)
CREATE TABLE product_views (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    session_id VARCHAR(255) REFERENCES user_sessions(session_id),
    user_id UUID REFERENCES auth.users(id),
    product_id UUID REFERENCES products(id),
    product_name VARCHAR(255),
    product_price DECIMAL(10,2),
    category_id UUID REFERENCES categories(id),
    view_source VARCHAR(50), -- search, category, featured, related, etc.
    time_spent_seconds INTEGER DEFAULT 0,
    images_viewed JSONB, -- Array of image URLs viewed
    zoom_interactions INTEGER DEFAULT 0,
    variant_views JSONB, -- Which variants were viewed
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_interaction_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- General analytics events
CREATE TABLE analytics_events (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    session_id VARCHAR(255) REFERENCES user_sessions(session_id),
    user_id UUID REFERENCES auth.users(id),
    event_type VARCHAR(100) NOT NULL, -- page_view, product_view, add_to_cart, search, etc.
    event_category VARCHAR(50), -- engagement, ecommerce, navigation, etc.
    event_action VARCHAR(100),
    event_label VARCHAR(255),
    event_value DECIMAL(10,2),
    event_data JSONB, -- Additional event-specific data
    page_url TEXT,
    referrer_url TEXT,
    user_agent TEXT,
    ip_address INET,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Search tracking
CREATE TABLE search_queries (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    session_id VARCHAR(255) REFERENCES user_sessions(session_id),
    user_id UUID REFERENCES auth.users(id),
    query TEXT NOT NULL,
    results_count INTEGER,
    clicked_result_position INTEGER, -- Which result was clicked (1-based)
    clicked_product_id UUID REFERENCES products(id),
    filters_applied JSONB, -- Price range, category, etc.
    sort_order VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Cart interactions
CREATE TABLE cart_events (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    session_id VARCHAR(255) REFERENCES user_sessions(session_id),
    user_id UUID REFERENCES auth.users(id),
    event_type VARCHAR(50) NOT NULL, -- add, remove, update_quantity, view, abandon
    product_id UUID REFERENCES products(id),
    product_variant_id UUID REFERENCES product_variants(id),
    quantity INTEGER,
    unit_price DECIMAL(10,2),
    cart_total DECIMAL(10,2),
    cart_items_count INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Checkout funnel tracking
CREATE TABLE checkout_events (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    session_id VARCHAR(255) REFERENCES user_sessions(session_id),
    user_id UUID REFERENCES auth.users(id),
    order_id UUID REFERENCES orders(id),
    step VARCHAR(50) NOT NULL, -- start, shipping, payment, review, complete, abandon
    step_number INTEGER,
    cart_value DECIMAL(10,2),
    payment_method VARCHAR(50),
    shipping_method VARCHAR(50),
    error_message TEXT, -- If step failed
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User interactions (clicks, hovers, form interactions)
CREATE TABLE user_interactions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    session_id VARCHAR(255) REFERENCES user_sessions(session_id),
    user_id UUID REFERENCES auth.users(id),
    interaction_type VARCHAR(50) NOT NULL, -- click, hover, scroll, form_focus, form_submit
    element_type VARCHAR(50), -- button, link, image, form, input
    element_id VARCHAR(255),
    element_class VARCHAR(255),
    element_text TEXT,
    page_url TEXT,
    x_coordinate INTEGER,
    y_coordinate INTEGER,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Email interactions (if using email marketing)
CREATE TABLE email_events (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id),
    email_address VARCHAR(255),
    campaign_id VARCHAR(255),
    email_type VARCHAR(50), -- newsletter, promotional, transactional
    event_type VARCHAR(50), -- sent, delivered, opened, clicked, bounced, unsubscribed
    link_url TEXT, -- For click events
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- A/B test tracking
CREATE TABLE ab_tests (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    test_name VARCHAR(255) NOT NULL,
    variant_name VARCHAR(255) NOT NULL,
    description TEXT,
    start_date TIMESTAMP WITH TIME ZONE,
    end_date TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE ab_test_assignments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    test_id UUID REFERENCES ab_tests(id),
    session_id VARCHAR(255) REFERENCES user_sessions(session_id),
    user_id UUID REFERENCES auth.users(id),
    variant_name VARCHAR(255) NOT NULL,
    assigned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Performance metrics
CREATE TABLE performance_metrics (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    session_id VARCHAR(255) REFERENCES user_sessions(session_id),
    page_url TEXT,
    metric_type VARCHAR(50), -- page_load_time, first_contentful_paint, etc.
    metric_value DECIMAL(10,3),
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for analytics tables
CREATE INDEX idx_user_sessions_session_id ON user_sessions(session_id);
CREATE INDEX idx_user_sessions_user_id ON user_sessions(user_id);
CREATE INDEX idx_user_sessions_started_at ON user_sessions(started_at);

CREATE INDEX idx_page_views_session_id ON page_views(session_id);
CREATE INDEX idx_page_views_user_id ON page_views(user_id);
CREATE INDEX idx_page_views_page_type ON page_views(page_type);
CREATE INDEX idx_page_views_created_at ON page_views(created_at);

CREATE INDEX idx_product_views_session_id ON product_views(session_id);
CREATE INDEX idx_product_views_product_id ON product_views(product_id);
CREATE INDEX idx_product_views_user_id ON product_views(user_id);
CREATE INDEX idx_product_views_created_at ON product_views(created_at);

CREATE INDEX idx_analytics_events_session_id ON analytics_events(session_id);
CREATE INDEX idx_analytics_events_event_type ON analytics_events(event_type);
CREATE INDEX idx_analytics_events_timestamp ON analytics_events(timestamp);

CREATE INDEX idx_search_queries_session_id ON search_queries(session_id);
CREATE INDEX idx_search_queries_query ON search_queries USING gin(query gin_trgm_ops);
CREATE INDEX idx_search_queries_created_at ON search_queries(created_at);

CREATE INDEX idx_cart_events_session_id ON cart_events(session_id);
CREATE INDEX idx_cart_events_product_id ON cart_events(product_id);
CREATE INDEX idx_cart_events_event_type ON cart_events(event_type);

CREATE INDEX idx_checkout_events_session_id ON checkout_events(session_id);
CREATE INDEX idx_checkout_events_order_id ON checkout_events(order_id);
CREATE INDEX idx_checkout_events_step ON checkout_events(step);

CREATE INDEX idx_user_interactions_session_id ON user_interactions(session_id);
CREATE INDEX idx_user_interactions_interaction_type ON user_interactions(interaction_type);
CREATE INDEX idx_user_interactions_timestamp ON user_interactions(timestamp);

-- Create views for common analytics queries
CREATE VIEW daily_analytics AS
SELECT 
    DATE(created_at) as date,
    COUNT(DISTINCT session_id) as unique_sessions,
    COUNT(*) as total_page_views,
    AVG(time_on_page_seconds) as avg_time_on_page
FROM page_views 
GROUP BY DATE(created_at)
ORDER BY date DESC;

CREATE VIEW product_performance AS
SELECT 
    p.id,
    p.name,
    p.price,
    COUNT(pv.id) as total_views,
    AVG(pv.time_spent_seconds) as avg_time_spent,
    COUNT(DISTINCT pv.session_id) as unique_viewers,
    COUNT(ce.id) FILTER (WHERE ce.event_type = 'add') as add_to_cart_count
FROM products p
LEFT JOIN product_views pv ON p.id = pv.product_id
LEFT JOIN cart_events ce ON p.id = ce.product_id
GROUP BY p.id, p.name, p.price
ORDER BY total_views DESC;

CREATE VIEW conversion_funnel AS
SELECT 
    'Sessions' as step,
    COUNT(DISTINCT session_id) as count,
    100.0 as percentage
FROM user_sessions
UNION ALL
SELECT 
    'Product Views' as step,
    COUNT(DISTINCT session_id) as count,
    (COUNT(DISTINCT session_id) * 100.0 / (SELECT COUNT(DISTINCT session_id) FROM user_sessions)) as percentage
FROM product_views
UNION ALL
SELECT 
    'Add to Cart' as step,
    COUNT(DISTINCT session_id) as count,
    (COUNT(DISTINCT session_id) * 100.0 / (SELECT COUNT(DISTINCT session_id) FROM user_sessions)) as percentage
FROM cart_events WHERE event_type = 'add'
UNION ALL
SELECT 
    'Checkout Started' as step,
    COUNT(DISTINCT session_id) as count,
    (COUNT(DISTINCT session_id) * 100.0 / (SELECT COUNT(DISTINCT session_id) FROM user_sessions)) as percentage
FROM checkout_events WHERE step = 'start'
UNION ALL
SELECT 
    'Orders Completed' as step,
    COUNT(DISTINCT session_id) as count,
    (COUNT(DISTINCT session_id) * 100.0 / (SELECT COUNT(DISTINCT session_id) FROM user_sessions)) as percentage
FROM checkout_events WHERE step = 'complete';

