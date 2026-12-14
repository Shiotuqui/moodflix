---
name: supabase-auth
description: Supabase login and role checks for MoodFlix - client sign-in, server-side token verification, profiles RLS. Use for login UI, role checks or SQL policies.
---
# Supabase auth

- Browser: `supabase.createClient(url, anonKey)`; `auth.signUp`, `auth.signInWithPassword`, `auth.signOut`, `auth.resetPasswordForEmail`; send `session.access_token` as `Authorization: Bearer` to our functions.
- Server: `GET ${SUPABASE_URL}/auth/v1/user` (headers `apikey`, `Authorization: Bearer <token>`) → user; then `GET /rest/v1/profiles?id=eq.<id>&select=role` with the same token.
- `profiles`: RLS on, select own row only, **no** insert/update/delete policies for users; a `security definer` trigger creates the row on sign-up.
- Promotion to `super_admin` only by hand in the SQL editor (`supabase/manual/promote-super-admin.sql`).
- Sources: https://supabase.com/docs/guides/auth · https://supabase.com/docs/guides/database/postgres/row-level-security
