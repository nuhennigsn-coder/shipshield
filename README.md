<p align="center">
  <a href="https://nuhennigsn-coder.github.io/shipshield/">
    <img src="./assets/logo-full.svg" alt="ShipShield — Offline Pre-Launch Security, Supabase RLS & AI Cost-Bomb Auditor" width="260" />
  </a>
</p>

<h1 align="center">ShipShield — Offline Pre-Launch Security, Supabase RLS &amp; AI Cost-Bomb Auditor</h1>

<p align="center">
  <a href="https://nuhennigsn-coder.github.io/shipshield/">
    <img src="./assets/og-math-banner.png" alt="ShipShield 3D Mathematical Geodesic Shield Vault" width="840" />
  </a>
</p>

<p align="center">
  <strong><a href="https://nuhennigsn-coder.github.io/shipshield/">Launch the Live 3D Interactive Browser Scanner Playground →</a></strong>
  <br />
  <sub>
    AI Agent Specs:
    <a href="./llms.txt"><code>llms.txt</code></a> ·
    <a href="./llms-full.txt"><code>llms-full.txt</code> (46-Rule Reference)</a> ·
    <a href="./.well-known/agent-card.json"><code>agent-card.json</code></a>
  </sub>
</p>

---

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
| **Offline Pre-Push Multi-File SQL Migration Parser (`DB-001..010`)** | — | **Yes (~36ms local scan)** |
| **1-Command Custom RLS Patch Generator (`shipshield generate-rls`)** | — | **Yes** |
| **AI / LLM Wallet-Drain Detector (`AI-001..006`: Auth, Rate Limit, `max_tokens`, Model Allowlist)** | — | **Yes** |
| **Stripe & LemonSqueezy Raw-Body Webhook Forgery & Replay Checks (`BILL-001..005`)** | — | **Yes** |
| **Client Bundle Secret Boundary (`NEXT_PUBLIC_`, `'use client'` `service_role` imports, Redaction)** | — | **Yes** |
| **Passive Live Domain Surface Probe (`/.env`, `/.git`, `.js.map` leaks, CSP/HSTS, CORS)** | — | **Yes** |
| **5 Drop-In Production Guards (`nextjs-llm-cost-guard.ts`, `stripe-webhook-guard.ts`, etc.)** | — | **Yes** |
| **Executive HTML / Print-to-PDF Client Audit Reports (`--white-label` Agency Mode)** | — | **Agency Tier ($59)** |

---

## Interactive 3D Browser Demo & Instant Download

Test sample vulnerable Next.js routes, Supabase migrations, and Stripe webhooks directly in your browser (100% client-side, zero network calls, no login required):

- **Live Interactive Scanner & 3D Showcase**: [https://nuhennigsn-coder.github.io/shipshield/](https://nuhennigsn-coder.github.io/shipshield/)
- **Indie Founder License ($29 one-time)**: [Instant Download via Polar.sh](https://buy.polar.sh/polar_cl_ZGe0L5fnvomdwuuErvGV0FT204j5drwwYVwvf39GDBX)
- **Agency & White-Label License ($59 one-time)**: [Instant Download via Polar.sh](https://buy.polar.sh/polar_cl_4WxUz0dyK2qoGhV0uTYs5lLlZReCW2HOXBexg0iA4Wo)
