#!/usr/bin/env node

/**
 * MARKIR MCP Server — Supabase database inspector for Cursor AI
 * Phases 2–5: Server foundation, tool definitions, handlers, stdio transport
 */

import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import dotenv from 'dotenv';
import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

// ---------------------------------------------------------------------------
// Phase 2: Environment + Supabase client
// ---------------------------------------------------------------------------

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, '.env') });

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error(
    '[markir-mcp-server] Missing SUPABASE_URL or SUPABASE_ANON_KEY. Copy .env placeholders and fill in real values.'
  );
  process.exit(1);
}

const supabaseAnon = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

// This server's tools query profiles/motorcycles/transactions directly —
// tables that (correctly) have RLS policies keyed off auth.uid(). The anon
// key alone has no logged-in session, so auth.uid() is NULL for every
// query it makes, and none of those policies grant anon-level read access
// (by design — see database/04_rls_policies.sql). Without a service role
// key, EVERY tool below silently returns empty/zero results instead of an
// error, which is a dangerous false-negative right before you rely on this
// for a "the database is healthy" check.
//
// SUPABASE_SERVICE_ROLE_KEY bypasses RLS entirely and is meant exactly for
// trusted server-side/dev tooling like this — never for a mobile app
// bundle. Get it from Supabase Dashboard -> Project Settings -> API ->
// "service_role" secret. Keep it in markir-mcp-server/.env ONLY (already
// gitignored) — never commit it, never put it in the React Native app.
const supabaseAdmin = SUPABASE_SERVICE_ROLE_KEY
  ? createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    })
  : null;

if (!supabaseAdmin) {
  console.error(
    '[markir-mcp-server] WARNING: SUPABASE_SERVICE_ROLE_KEY not set. All tools will run ' +
      'against the anon key, which Row Level Security will silently reduce to empty results ' +
      '(no error) for profiles/motorcycles/transactions. Add SUPABASE_SERVICE_ROLE_KEY to ' +
      'markir-mcp-server/.env for accurate results — see README-MCP.md.'
  );
}

// Every tool queries through `db` — the service-role client when available
// (accurate, bypasses RLS as intended for this trusted dev-only tool),
// falling back to the anon client with the caveat above.
const db = supabaseAdmin ?? supabaseAnon;

const server = new Server(
  { name: 'markir-db-inspector', version: '1.0.0' },
  { capabilities: { tools: {} } }
);

// ---------------------------------------------------------------------------
// Phase 3 & 4: Input schemas + Supabase query handlers
// ---------------------------------------------------------------------------

const inspectWalletSchema = z.object({
  nfc_uid: z.string().min(1, 'nfc_uid is required'),
});

const auditTransactionsSchema = z.object({
  limit: z.number().int().min(1).max(100).optional().default(5),
});

const verifyNfcRegistrySchema = z.object({
  nfc_uid: z.string().min(1, 'nfc_uid is required'),
});

function mcpTextPayload(payload, isError = false) {
  return {
    content: [
      {
        type: 'text',
        text: typeof payload === 'string' ? payload : JSON.stringify(payload, null, 2),
      },
    ],
    ...(isError ? { isError: true } : {}),
  };
}

function mcpError(message, details) {
  return mcpTextPayload(
    {
      success: false,
      error: message,
      ...(details ? { details } : {}),
    },
    true
  );
}

async function inspectWallet(nfcUid) {
  // Deliberately two separate queries instead of PostgREST's embedded
  // `.select('...profiles(...)')` syntax: that embed depends on
  // PostgREST's schema-relationship cache recognizing the
  // motorcycles.user_id -> profiles.id foreign key, which can fall out
  // of sync after DDL changes until a manual "reload schema cache" (or
  // NOTIFY pgrst, 'reload schema') runs. It failed with "Could not find
  // a relationship between 'motorcycles' and 'profiles'" against this
  // project even though the FK exists. Two plain queries have no such
  // dependency and can't go stale.
  const { data: motorcycle, error: motorcycleError } = await db
    .from('motorcycles')
    .select('motorcycle_id, plat_nomor, nfc_uid, jenis_kendaraan, merk, warna, is_active, user_id')
    .eq('nfc_uid', nfcUid.trim())
    .maybeSingle();

  if (motorcycleError) {
    throw new Error(`Supabase inspect_wallet failed (motorcycles): ${motorcycleError.message}`);
  }

  if (!motorcycle) {
    return {
      found: false,
      nfc_uid: nfcUid,
      message: 'NFC UID not registered in motorcycles table',
    };
  }

  const { data: profile, error: profileError } = await db
    .from('profiles')
    .select('full_name, saldo_ewallet, email, membership_status')
    .eq('id', motorcycle.user_id)
    .maybeSingle();

  if (profileError) {
    throw new Error(`Supabase inspect_wallet failed (profiles): ${profileError.message}`);
  }

  return {
    found: true,
    nfc_uid: motorcycle.nfc_uid,
    full_name: profile?.full_name ?? null,
    plat_nomor: motorcycle.plat_nomor,
    saldo_ewallet: profile?.saldo_ewallet ?? null,
    membership_status: profile?.membership_status ?? null,
    vehicle: {
      merk: motorcycle.merk,
      warna: motorcycle.warna,
      jenis_kendaraan: motorcycle.jenis_kendaraan,
      is_active: motorcycle.is_active,
    },
  };
}

async function auditLatestTransactions(limit) {
  const { data, error } = await db
    .from('transactions')
    .select('nfc_uid, amount_charged, status_bayar, final_balance, timestamp')
    .order('timestamp', { ascending: false })
    .limit(limit);

  if (error) {
    throw new Error(`Supabase audit_latest_transactions failed: ${error.message}`);
  }

  return {
    count: data?.length ?? 0,
    limit,
    transactions: data ?? [],
  };
}

async function verifyNfcRegistry(nfcUid) {
  const { data, error } = await db
    .from('motorcycles')
    .select('*')
    .eq('nfc_uid', nfcUid.trim())
    .maybeSingle();

  if (error) {
    throw new Error(`Supabase verify_nfc_registry failed: ${error.message}`);
  }

  if (!data) {
    return {
      registered: false,
      nfc_uid: nfcUid,
      message: 'Tag is not registered in the motorcycles table',
    };
  }

  return {
    registered: true,
    nfc_uid: data.nfc_uid,
    vehicle: data,
  };
}

async function runIntegrityCheck() {
  if (!supabaseAdmin) {
    throw new Error(
      'run_integrity_check requires SUPABASE_SERVICE_ROLE_KEY — the underlying RPC ' +
        '(public.run_integrity_check) has EXECUTE revoked from anon/authenticated on purpose ' +
        '(see scripts/verify_integrity.sql), since it exposes cross-user financial data. ' +
        'Add SUPABASE_SERVICE_ROLE_KEY to markir-mcp-server/.env.'
    );
  }

  const { data, error } = await supabaseAdmin.rpc('run_integrity_check');

  if (error) {
    throw new Error(
      `Supabase run_integrity_check failed: ${error.message}. Has scripts/verify_integrity.sql ` +
        'been run against this Supabase project yet?'
    );
  }

  return data;
}

async function getSystemStatus() {
  const [motorcycles, profiles, lunas, tertunggak] = await Promise.all([
    db.from('motorcycles').select('*', { count: 'exact', head: true }),
    db.from('profiles').select('*', { count: 'exact', head: true }),
    db.from('transactions').select('*', { count: 'exact', head: true }).eq('status_bayar', 'LUNAS'),
    db.from('transactions').select('*', { count: 'exact', head: true }).eq('status_bayar', 'TERTUNGGAK'),
  ]);

  const firstError = [motorcycles, profiles, lunas, tertunggak].find((r) => r.error)?.error;
  if (firstError) {
    throw new Error(`Supabase get_system_status failed: ${firstError.message}`);
  }

  return {
    checked_at: new Date().toISOString(),
    using_service_role: Boolean(supabaseAdmin),
    motorcycles_registered: motorcycles.count ?? 0,
    users_registered: profiles.count ?? 0,
    successful_transactions: lunas.count ?? 0,
    pending_transactions: tertunggak.count ?? 0,
  };
}

// ---------------------------------------------------------------------------
// Phase 3: ListToolsRequestSchema — register tools
// ---------------------------------------------------------------------------

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: 'inspect_wallet',
      description:
        'Join motorcycles + profiles by nfc_uid. Returns owner full name, plat_nomor, and saldo_ewallet.',
      inputSchema: {
        type: 'object',
        properties: {
          nfc_uid: {
            type: 'string',
            description: 'NFC tag UID to inspect (e.g. from hardware scan)',
          },
        },
        required: ['nfc_uid'],
      },
    },
    {
      name: 'audit_latest_transactions',
      description:
        'Returns the latest parking transactions ordered by timestamp descending.',
      inputSchema: {
        type: 'object',
        properties: {
          limit: {
            type: 'number',
            description: 'Number of rows to return (default 5, max 100)',
            minimum: 1,
            maximum: 100,
          },
        },
      },
    },
    {
      name: 'verify_nfc_registry',
      description:
        'Checks whether an NFC UID exists in motorcycles and returns full vehicle registration details.',
      inputSchema: {
        type: 'object',
        properties: {
          nfc_uid: {
            type: 'string',
            description: 'NFC tag UID to verify against the registry',
          },
        },
        required: ['nfc_uid'],
      },
    },
    {
      name: 'run_integrity_check',
      description:
        'Runs the public.run_integrity_check() RPC (defined in scripts/verify_integrity.sql) and ' +
        'returns a consolidated report: negative wallet balances, nfc_uid rows bound to more than ' +
        'one owner, whether the nfc_uid UNIQUE constraint still exists, and transactions with ' +
        'impossible/inconsistent amounts. Includes an overall is_healthy boolean. Requires ' +
        'SUPABASE_SERVICE_ROLE_KEY to be set (this RPC has EXECUTE revoked from anon/authenticated).',
      inputSchema: { type: 'object', properties: {} },
    },
    {
      name: 'get_system_status',
      description:
        'Returns current row counts for motorcycles, registered users (profiles), and successful ' +
        '(LUNAS) vs pending (TERTUNGGAK) transactions — a quick "is the database alive and populated" ' +
        'sanity check before a live demo.',
      inputSchema: { type: 'object', properties: {} },
    },
  ],
}));

// ---------------------------------------------------------------------------
// Phase 4: CallToolRequestSchema — route tool calls
// ---------------------------------------------------------------------------

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const toolName = request.params.name;
  const rawArgs = request.params.arguments ?? {};

  try {
    switch (toolName) {
      case 'inspect_wallet': {
        const args = inspectWalletSchema.parse(rawArgs);
        const result = await inspectWallet(args.nfc_uid);
        return mcpTextPayload({ success: true, tool: toolName, data: result });
      }

      case 'audit_latest_transactions': {
        const args = auditTransactionsSchema.parse(rawArgs);
        const result = await auditLatestTransactions(args.limit);
        return mcpTextPayload({ success: true, tool: toolName, data: result });
      }

      case 'verify_nfc_registry': {
        const args = verifyNfcRegistrySchema.parse(rawArgs);
        const result = await verifyNfcRegistry(args.nfc_uid);
        return mcpTextPayload({ success: true, tool: toolName, data: result });
      }

      case 'run_integrity_check': {
        const result = await runIntegrityCheck();
        return mcpTextPayload({ success: true, tool: toolName, data: result });
      }

      case 'get_system_status': {
        const result = await getSystemStatus();
        return mcpTextPayload({ success: true, tool: toolName, data: result });
      }

      default:
        return mcpError(`Unknown tool: ${toolName}`);
    }
  } catch (err) {
    if (err instanceof z.ZodError) {
      return mcpError('Invalid tool arguments', err.flatten());
    }

    const message = err instanceof Error ? err.message : String(err);
    return mcpError(message);
  }
});

// ---------------------------------------------------------------------------
// Phase 5: StdioServerTransport activation
// ---------------------------------------------------------------------------

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error('[markir-mcp-server] Fatal error:', err);
  process.exit(1);
});
