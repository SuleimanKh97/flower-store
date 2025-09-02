-- Check and Fix Analytics Table Issues
-- Run this in your Supabase SQL Editor to diagnose and fix analytics problems

-- First, let's check if the analytics_events table exists
DO $$
BEGIN
    IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'analytics_events') THEN
        RAISE NOTICE 'analytics_events table does not exist. Creating it now...';
        
        -- Create the analytics_events table
        CREATE TABLE analytics_events (
            id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
            session_id VARCHAR(255),
            user_id UUID REFERENCES auth.users(id),
            event_type VARCHAR(100) NOT NULL,
            event_category VARCHAR(50),
            event_action VARCHAR(100),
            event_label VARCHAR(255),
            event_value DECIMAL(10,2),
            event_data JSONB,
            page_url TEXT,
            referrer_url TEXT,
            user_agent TEXT,
            ip_address INET,
            timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
        
        -- Create indexes
        CREATE INDEX idx_analytics_events_session_id ON analytics_events(session_id);
        CREATE INDEX idx_analytics_events_event_type ON analytics_events(event_type);
        CREATE INDEX idx_analytics_events_timestamp ON analytics_events(timestamp);
        CREATE INDEX idx_analytics_events_user_id ON analytics_events(user_id);
        
        -- Enable RLS
        ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;
        
        -- Create policies
        DROP POLICY IF EXISTS "Users can insert their own analytics events" ON analytics_events;
        CREATE POLICY "Users can insert their own analytics events" ON analytics_events
            FOR INSERT WITH CHECK (auth.uid() = user_id OR user_id IS NULL);
        
        DROP POLICY IF EXISTS "Service role can read all analytics events" ON analytics_events;
        CREATE POLICY "Service role can read all analytics events" ON analytics_events
            FOR SELECT USING (auth.role() = 'service_role');
        
        -- Grant permissions
        GRANT ALL ON analytics_events TO anon, authenticated;
        GRANT ALL ON analytics_events TO service_role;
        
        RAISE NOTICE 'analytics_events table created successfully!';
    ELSE
        RAISE NOTICE 'analytics_events table already exists.';
    END IF;
END $$;

-- Check if we can insert a test record
DO $$
BEGIN
    BEGIN
        INSERT INTO analytics_events (event_type, event_data) 
        VALUES ('test', '{"test": true}'::jsonb);
        
        RAISE NOTICE 'Test insert successful - table is working correctly!';
        
        -- Clean up test record
        DELETE FROM analytics_events WHERE event_type = 'test';
        
    EXCEPTION WHEN OTHERS THEN
        RAISE NOTICE 'Error inserting test record: %', SQLERRM;
        RAISE NOTICE 'This indicates a permissions or schema issue.';
    END;
END $$;

-- Show table structure
SELECT 
    column_name, 
    data_type, 
    is_nullable,
    column_default
FROM information_schema.columns 
WHERE table_name = 'analytics_events' 
ORDER BY ordinal_position;

-- Show policies
SELECT 
    schemaname,
    tablename,
    policyname,
    permissive,
    roles,
    cmd,
    qual,
    with_check
FROM pg_policies 
WHERE tablename = 'analytics_events';

-- Success message
SELECT 'Analytics table check completed!' as status;
