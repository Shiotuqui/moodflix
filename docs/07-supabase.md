# 07 · Supabase: watchlist, login and the super admin

Sources: https://supabase.com/docs/guides/auth · https://supabase.com/docs/guides/auth/passwords ·
https://supabase.com/docs/guides/database/postgres/row-level-security · https://supabase.com/docs/reference/javascript/auth-signinwithpassword ·
https://supabase.com/docs/guides/auth/managing-user-data

## Watchlist (already live)
`public.watchlist`, keyed by a random `device_id` stored in the browser, so visitors need no account.

## Login (new)
- Supabase Auth, **email + password** (`signUp`, `signInWithPassword`, `signOut`, `resetPasswordForEmail`).
- `public.profiles` (id → `auth.users.id`, email, `role` default `user`). A trigger creates the row on sign-up.
- RLS: a user can **read only their own** profile and has **no update policy**, so nobody can promote themselves.
- `supabase/manual/promote-super-admin.sql` is run once by hand in the SQL editor to make the owner `super_admin`.

## How functions check the role
1. `GET {SUPABASE_URL}/auth/v1/user` with the user's access token → user id (Supabase validates the JWT).
2. `GET {SUPABASE_URL}/rest/v1/profiles?id=eq.<id>&select=role` with the same token → RLS returns only their row.
3. Continue only if `role === "super_admin"`.
Only the public URL and anon (publishable) key are used; the service-role key is never needed.

## Google sign-in
Optional (Supabase → Auth → Providers → Google). Email login is enough for the class demo; Google can be added
later without code changes beyond one button.
