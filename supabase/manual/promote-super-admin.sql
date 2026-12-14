-- Make YOUR account the one super admin. Run by hand in Supabase SQL Editor.
-- First create your account on the live site: /agents.html > Sign in > Create account (then confirm the email).

-- Step 1: find your account
select id, email, role from public.profiles order by created_at desc;

-- Step 2: promote it (change the email to yours)
update public.profiles set role = 'super_admin' where email = 'YOUR_EMAIL_HERE';

-- Check
select email, role from public.profiles where role = 'super_admin';
