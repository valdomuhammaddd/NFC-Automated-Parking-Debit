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

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error(
    '[markir-mcp-server] Missing SUPABASE_URL or SUPABASE_ANON_KEY. Copy .env placeholders and fill in real values.'
  );
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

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
  const { data, error } = await supabase
    .from('motorcycles')
    .select(
      `
      motorcycle_id,
      plat_nomor,
      nfc_uid,
      jenis_kendaraan,
      merk,
      warna,
      is_active,
      profiles (
        full_name,
        saldo_ewallet,
        email,
        membership_status
      )
    `
    )
    .eq('nfc_uid', nfcUid.trim())
    .maybeSingle();

  if (error) {
    throw new Error(`Supabase inspect_wallet failed: ${error.message}`);
  }

  if (!data) {
    return {
      found: false,
      nfc_uid: nfcUid,
      message: 'NFC UID not registered in motorcycles table',
    };
  }

  const profile = Array.isArray(data.profiles) ? data.profiles[0] : data.profiles;

  return {
    found: true,
    nfc_uid: data.nfc_uid,
    full_name: profile?.full_name ?? null,
    plat_nomor: data.plat_nomor,
    saldo_ewallet: profile?.saldo_ewallet ?? null,
    membership_status: profile?.membership_status ?? null,
    vehicle: {
      merk: data.merk,
      warna: data.warna,
      jenis_kendaraan: data.jenis_kendaraan,
      is_active: data.is_active,
    },
  };
}

async function auditLatestTransactions(limit) {
  const { data, error } = await supabase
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
  const { data, error } = await supabase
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
