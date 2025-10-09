-- This script creates an admin user
-- IMPORTANT: Run this AFTER you create your first user account through the registration page
-- Replace 'your-email@example.com' with the email you used to register

-- Update the user's role to admin
UPDATE profiles 
SET role = 'admin' 
WHERE email = 'admin@comercialpalermo.com';

-- If you want to create a new admin user directly, use this instead:
-- First, you need to create the user in Supabase Auth Dashboard:
-- 1. Go to Authentication → Users
-- 2. Click "Add User"
-- 3. Email: admin@comercialpalermo.com
-- 4. Password: Admin123456
-- 5. Check "Auto Confirm User"
-- 6. Then run this script to set the role to admin
