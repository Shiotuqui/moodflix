Source: https://supabase.com/docs/guides/auth/passwords · https://supabase.com/docs/guides/auth/managing-user-data · https://supabase.com/docs/guides/database/postgres/row-level-security · https://supabase.com/docs/reference/javascript/auth-signinwithpassword · Retrieved 2026-12-14

# Supabase Auth and RLS

- Email sign-up: `supabase.auth.signUp({ email, password })`. By default the user must confirm their email before signing in.
- Sign-in: `signInWithPassword`; sign-out: `signOut`; reset: `resetPasswordForEmail(email, { redirectTo })`.
- Session: `auth.getSession()` → `session.access_token` (a JWT). `onAuthStateChange` fires on sign-in/out.
- Public profile data lives in a `public.profiles` table referencing `auth.users(id)`; create it with a trigger
  (`after insert on auth.users`, function `security definer` with `set search_path = ''`).
- RLS: once enabled, **no rows are visible** unless a policy allows it. `auth.uid()` returns the caller's id.
- Without an `update` policy, users cannot update rows at all — that is how we stop self-promotion.
- Server check: `GET /auth/v1/user` with `apikey` + `Authorization: Bearer <access_token>` returns the user if the token is valid.
