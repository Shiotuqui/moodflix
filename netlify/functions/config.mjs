// Hands the browser the PUBLIC Supabase settings (URL + anon key) from env vars,
// so nothing is hard-coded in the repo. The anon key is safe to expose; RLS protects the table.
export default async () =>
  Response.json({
    supabaseUrl: process.env.SUPABASE_URL || "",
    supabaseAnonKey: process.env.SUPABASE_ANON_KEY || "",
  });
