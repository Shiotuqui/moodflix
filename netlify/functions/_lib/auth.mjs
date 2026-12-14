// Server-side check: is the caller a signed-in Supabase user with role super_admin?
// Uses only the public URL + anon key; Supabase validates the JWT, RLS returns only the caller's own profile.

export async function requireSuperAdmin(req) {
  const url = process.env.SUPABASE_URL;
  const anon = process.env.SUPABASE_ANON_KEY;
  if (!url || !anon) return { error: "Login is not configured on this site", status: 503 };

  const auth = req.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!token) return { error: "Please sign in", status: 401 };

  const headers = { apikey: anon, Authorization: `Bearer ${token}` };
  const u = await fetch(`${url}/auth/v1/user`, { headers });
  if (!u.ok) return { error: "Your session expired. Please sign in again.", status: 401 };
  const user = await u.json();

  const p = await fetch(`${url}/rest/v1/profiles?id=eq.${encodeURIComponent(user.id)}&select=role`, { headers });
  if (!p.ok) return { error: "Could not read your profile", status: 403 };
  const role = (await p.json())?.[0]?.role;
  if (role !== "super_admin") return { error: "No access: only the super admin can use the agents.", status: 403 };
  return { user };
}
