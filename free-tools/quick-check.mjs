#!/usr/bin/env node
/**
 * ShipShield Free Surface Teaser (Read-Only 5-Signal Quick Check)
 * Zero dependencies, 100% offline. Counts exposed SQL, .env, LLM, and Webhook surfaces.
 *
 * Full 46-rule deep AST/SQL lexer CLI + Auto-Generated RLS SQL + 5 Production Guards:
 * -> https://nuhennigsn-coder.github.io/shipshield/
 */

import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] || '.');
const skip = new Set(['node_modules', '.git', '.next', 'dist', 'build', 'out', 'coverage']);

let files = 0;
let sqlTables = 0;
let sqlRlsEnables = 0;
let llmRoutes = 0;
let webhookRoutes = 0;
let publicSecretHints = 0;

function walk(dir, depth = 0) {
  if (depth > 15) return;
  let entries = [];
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    if (e.isSymbolicLink() || skip.has(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) { walk(full, depth + 1); continue; }
    if (!/\.(?:ts|tsx|js|jsx|mjs|sql|env.*)$/i.test(e.name) && !e.name.startsWith('.env')) continue;
    let txt = '';
    try {
      const st = fs.statSync(full);
      if (st.size > 512_000) continue;
      txt = fs.readFileSync(full, 'utf8');
    } catch { continue; }
    files++;
    if (e.name.endsWith('.sql')) {
      sqlTables += (txt.match(/\bCREATE\s+TABLE\b/gi) || []).length;
      sqlRlsEnables += (txt.match(/\bENABLE\s+ROW\s+LEVEL\s+SECURITY\b/gi) || []).length;
    }
    if (/\b(?:NEXT_PUBLIC|VITE|EXPO_PUBLIC)_[A-Z0-9_]*(?:SERVICE_ROLE|SECRET|OPENAI|ANTHROPIC|STRIPE_SK)/i.test(txt)) {
      publicSecretHints++;
    }
    if (/\/api\//.test(full.replace(/\\/g, '/'))) {
      if (/\b(?:openai|anthropic|generateText|streamText|generateContent)\b/.test(txt)) llmRoutes++;
      if (/webhook|stripe|lemonsqueezy/i.test(full)) webhookRoutes++;
    }
  }
}

walk(root);

console.log('\n🛡️  ShipShield Free Surface Quick-Check (5-Signal Preview)');
console.log('──────────────────────────────────────────────────────────────');
console.log(`Scanned Files:              ${files}`);
console.log(`SQL Tables vs RLS Enables:  ${sqlTables} tables / ${sqlRlsEnables} RLS statements`);
console.log(`AI / LLM API Endpoints:     ${llmRoutes} route(s) requiring cost/auth/token audit`);
console.log(`Payment Webhook Endpoints:  ${webhookRoutes} route(s) requiring raw-body HMAC audit`);
console.log(`Public Prefix Secret Leaks: ${publicSecretHints} potential client-bundle exposure(s)`);
console.log('──────────────────────────────────────────────────────────────');
console.log('Unlock full 46-rule offline audit (exact file:line redaction, cross-file RLS');
console.log('SQL generator, 5 drop-in TypeScript/SQL guards & PDF report — Code LAUNCH20):');
console.log('👉 https://nuhennigsn-coder.github.io/shipshield/\n');
