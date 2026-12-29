# ShipShield — Offline Pre-Launch Security, Supabase RLS & AI Cost-Bomb Auditor

![ShipShield Cover](./cover.jpg)

**[Try the Live Interactive Browser Scanner Playground →](https://nuhennigsn-coder.github.io/shipshield/)**

AI coding assistants (Cursor, Claude Code, Bolt, Lovable, v0) help you ship features 5x faster—and silently leave **$5,000 overnight LLM billing bombs**, **wide-open Supabase tables**, **forgeable Stripe/LemonSqueezy webhooks**, and **`NEXT_PUBLIC_` secret leaks** in your production tree.

Generic tools like `npm audit` only check outdated npm versions. **ShipShield** deterministically audits your actual application routes, client/server import boundaries, and cross-file SQL migrations **100% offline in under 2 seconds** (zero `node_modules` dependencies, zero telemetry, pure Node.js 18+ standard library).

---

## Free 30-Second Supabase Live Diagnostic

Want a quick sanity check on a live Supabase database right now? Run [`free-tools/supabase-rls-quick-check.sql`](./free-tools/supabase-rls-quick-check.sql) (read-only `SELECT` queries) inside your Supabase SQL Editor to check for:
1. `public` tables missing `ENABLE ROW LEVEL SECURITY` (exposed to `NEXT_PUBLIC_SUPABASE_ANON_KEY` via PostgREST).
2. RLS policies trusting client-editable `auth.jwt() -> 'user_metadata'` (self-admin privilege escalation).
3. Unrestricted `USING (true)` write policies.

---

## Free SQL Check vs. Full ShipShield v1.0.0 CLI + Hardening Kit

| Capability | Free SQL Query | **ShipShield v1.0.0 Full Kit ($29 / $59)** |
| :--- | :---: | :---: |
| Live `pg_tables` / `pg_policies` SQL Editor check | Yes | Yes |
| **Offline Pre-Push Multi-File SQL Migration Parser (`DB-001..010`)** | — | **Yes (~35ms local scan)** |
| **1-Command Custom RLS Patch Generator (`shipshield generate-rls`)** | — | **Yes** |
| **AI / LLM Wallet-Drain Detector (`AI-001..006`: Auth, Rate Limit, `max_tokens`, Model Allowlist)** | — | **Yes** |
| **Stripe & LemonSqueezy Raw-Body Webhook Forgery & Replay Checks (`BILL-001..005`)** | — | **Yes** |
| **Client Bundle Secret Boundary (`NEXT_PUBLIC_`, `'use client'` `service_role` imports, Redaction)** | — | **Yes** |
| **Passive Live Domain Surface Probe (`/.env`, `/.git`, `.js.map` leaks, CSP/HSTS, CORS)** | — | **Yes** |
| **5 Drop-In Production Guards (`nextjs-llm-cost-guard.ts`, `stripe-webhook-guard.ts`, etc.)** | — | **Yes** |
| **Executive HTML / Print-to-PDF Client Audit Reports (`--white-label` Agency Mode)** | — | **Agency Tier ($59)** |

---

## Interactive Browser Demo & Download

Test sample vulnerable Next.js routes, Supabase migrations, and Stripe webhooks directly in your browser (100% client-side, no login required):

👉 **[https://nuhennigsn-coder.github.io/shipshield/](https://nuhennigsn-coder.github.io/shipshield/)**
