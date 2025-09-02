# Quick Fix for Analytics 400 Errors

## Problem
You're getting 400 (Bad Request) errors when the app tries to track analytics events because the `analytics_events` table doesn't exist in your Supabase database.

## Solution

### Step 1: Run the Analytics Setup Script

1. **Go to your Supabase Dashboard**
   - Navigate to your Supabase project
   - Click on **SQL Editor** in the left sidebar

2. **Create a New Query**
   - Click **"New query"** button
   - Give it a name like "Setup Analytics Tables"

3. **Copy and Paste the SQL Script**
   - Copy the entire contents of `flowerstore/database/setup-analytics-only.sql`
   - Paste it into the SQL Editor

4. **Run the Script**
   - Click the **"Run"** button
   - You should see a success message: "Analytics tables created successfully!"

### Step 2: Verify the Tables Were Created

1. **Check Tables**
   - Go to **Table Editor** in your Supabase dashboard
   - You should see two new tables:
     - `user_sessions`
     - `analytics_events`

2. **Test the Fix**
   - Refresh your React app
   - The 400 errors should be gone
   - Analytics events will now be properly tracked

## What This Script Does

- Creates the `user_sessions` table (required for analytics)
- Creates the `analytics_events` table (the one causing the 400 errors)
- Sets up proper indexes for performance
- Enables Row Level Security (RLS)
- Creates security policies
- Grants necessary permissions
- Creates an analytics summary view

## Alternative: Disable Analytics Temporarily

If you don't want analytics tracking right now, you can temporarily disable it by editing `src/lib/supabase.js` and commenting out the analytics code.

## Next Steps

After running the script:
1. Your app will work without 400 errors
2. Analytics events will be properly tracked
3. You can view analytics data in your Supabase dashboard
4. The login/register pages will work perfectly

## Troubleshooting

If you still get errors:
1. Make sure you're in the correct Supabase project
2. Check that the SQL script ran successfully
3. Verify the tables exist in the Table Editor
4. Clear your browser cache and refresh the app
