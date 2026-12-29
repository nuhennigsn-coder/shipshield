-- ============================================================================
-- ShipShield Free Diagnostic Snippet — 30-Second Supabase Live RLS Health Check
-- Paste safely into your Supabase SQL Editor (Read-Only SELECT queries only).
--
-- Want to audit your entire local Next.js / TypeScript / SQL migration repo
-- offline in <2s (including OpenAI/Anthropic billing-bomb routes, Stripe
-- webhook HMAC forgery, NEXT_PUBLIC_ secret leaks, and auto-generated RLS SQL)?
-- -> Live Interactive Playground & Full CLI: https://nuhennigsn-coder.github.io/shipshield/
-- ============================================================================

-- 1. CRITICAL: List every table in `public` exposed to PostgREST without RLS
SELECT
  t.schemaname,
  t.tablename,
  t.rowsecurity AS rls_enabled,
  'CRITICAL (DB-001): Public table exposed to anon key without RLS' AS finding
FROM pg_tables t
WHERE t.schemaname = 'public'
  AND t.rowsecurity = false
ORDER BY t.tablename;

-- 2. CRITICAL: Detect RLS policies trusting client-writable `user_metadata`
-- (Any logged-in user can run `supabase.auth.updateUser({ data: { role: 'admin' } })`!)
SELECT
  schemaname,
  tablename,
  policyname,
  cmd,
  'CRITICAL (DB-008): Policy trusts client-mutable user_metadata instead of app_metadata' AS finding
FROM pg_policies
WHERE schemaname = 'public'
  AND (
    COALESCE(qual, '') ILIKE '%user_metadata%'
    OR COALESCE(with_check, '') ILIKE '%user_metadata%'
  );

-- 3. HIGH: Detect overly permissive `USING (true)` or `WITH CHECK (true)` write policies
SELECT
  schemaname,
  tablename,
  policyname,
  cmd,
  roles,
  'CRITICAL/HIGH (DB-003): Unrestricted write policy evaluates to true' AS finding
FROM pg_policies
WHERE schemaname = 'public'
  AND cmd IN ('ALL', 'INSERT', 'UPDATE', 'DELETE')
  AND NOT ('service_role' = ANY(roles) AND array_length(roles, 1) = 1)
  AND (
    TRIM(COALESCE(qual, '')) = 'true'
    OR TRIM(COALESCE(with_check, '')) = 'true'
  );
