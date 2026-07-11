# MARKIR MCP Server — Cursor Integration Guide

Standalone **Model Context Protocol (MCP)** server that bridges Cursor AI with the MARKIR Supabase production database for autonomous inspection and validation.

## Tools Exposed

| Tool | Input | Action |
|---|---|---|
| `inspect_wallet` | `nfc_uid` (required) | Joins `motorcycles` + `profiles` → name, plat_nomor, saldo_ewallet |
| `audit_latest_transactions` | `limit` (optional, default 5) | Latest rows from `transactions` ordered by `timestamp` DESC |
| `verify_nfc_registry` | `nfc_uid` (required) | Checks `motorcycles` registry and returns vehicle details |
| `run_integrity_check` | none | Calls `public.run_integrity_check()` (see `../scripts/verify_integrity.sql`) — negative balances, duplicate NFC ownership, broken transaction math, plus an overall `is_healthy` flag. **Requires `SUPABASE_SERVICE_ROLE_KEY`** (EXECUTE on this RPC is revoked from anon/authenticated on purpose). |
| `get_system_status` | none | Row counts: motorcycles, users, successful (`LUNAS`) vs pending (`TERTUNGGAK`) transactions. A quick "is the DB alive and populated" check before a live demo. |

> ⚠️ **Row Level Security caveat:** every table these tools query (`profiles`, `motorcycles`, `transactions`) has RLS policies keyed off `auth.uid()`. The anon key has no logged-in session, so **without a service role key, all five tools above silently return empty/zero results instead of an error** — RLS doesn't fail loudly, it just filters everything out. See "Service Role Key" below.

---

## 0. Service Role Key (do this first)

Add `SUPABASE_SERVICE_ROLE_KEY` to `markir-mcp-server/.env` (copy `.env.example` as a starting point):

```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
```

Get the service role key from **Supabase Dashboard → Project Settings → API → `service_role` secret**. This key bypasses Row Level Security entirely, which is exactly what a trusted local dev/diagnostic tool like this needs — but it must **never** leave this file: never commit it, never put it in the React Native app, never share it outside your own machine. `.env` is already gitignored.

If this key is absent, the server still starts (falls back to the anon key with a stderr warning), but `run_integrity_check` will throw an explicit error (its underlying RPC has EXECUTE revoked from everyone except `service_role`), and the other four tools will quietly return nothing found.

---

## 1. Prerequisites

- **Node.js 18+**
- MARKIR Supabase project URL and anon key
- Cursor IDE with MCP support

---

## 2. One-Time Setup

```bash
cd markir-mcp-server
npm install
```

### Configure credentials

Edit `markir-mcp-server/.env` (never commit this file) — see [Service Role Key](#0-service-role-key-do-this-first) above for why `SUPABASE_SERVICE_ROLE_KEY` is included:

```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
```

> **Security note:** `.env` is listed in the root `.gitignore`. The service role key bypasses RLS by design — that's correct for this local dev-only tool, but treat it like a root password: never commit it, never bundle it into the mobile app, never paste it anywhere outside this `.env` file.

### Make the entrypoint executable (Unix / macOS)

```bash
chmod +x /Users/user/Documents/NFC-Automated-Parking-Debit/markir-mcp-server/index.js
```

---

## 3. Cursor MCP Configuration

Open **Cursor Settings → MCP → Add New Server** (or edit your MCP config JSON directly).

### Option A — UI fields

| Field | Value |
|---|---|
| **Name** | `markir-db-inspector` |
| **Type** | `stdio` |
| **Command** | `node` |
| **Args** | `/Users/user/Documents/NFC-Automated-Parking-Debit/markir-mcp-server/index.js` |

Add environment variables in the MCP server config (recommended so Cursor does not rely on `.env` alone):

| Variable | Value |
|---|---|
| `SUPABASE_URL` | Your Supabase project URL |
| `SUPABASE_ANON_KEY` | Your Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase service role key (recommended — see above) |

### Option B — JSON config snippet

Add to your Cursor MCP config (path varies by OS; often `~/.cursor/mcp.json` or project `.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "markir-db-inspector": {
      "command": "node",
      "args": [
        "/Users/user/Documents/NFC-Automated-Parking-Debit/markir-mcp-server/index.js"
      ],
      "env": {
        "SUPABASE_URL": "https://your-project-id.supabase.co",
        "SUPABASE_ANON_KEY": "your-supabase-anon-key",
        "SUPABASE_SERVICE_ROLE_KEY": "your-supabase-service-role-key"
      }
    }
  }
}
```

**Replace the absolute path** if your workspace lives elsewhere:

```
/Users/<your-username>/Documents/NFC-Automated-Parking-Debit/markir-mcp-server/index.js
```

### Option C — Executable shebang (after `chmod +x`)

```json
{
  "mcpServers": {
    "markir-db-inspector": {
      "command": "/Users/user/Documents/NFC-Automated-Parking-Debit/markir-mcp-server/index.js",
      "args": [],
      "env": {
        "SUPABASE_URL": "https://your-project-id.supabase.co",
        "SUPABASE_ANON_KEY": "your-supabase-anon-key",
        "SUPABASE_SERVICE_ROLE_KEY": "your-supabase-service-role-key"
      }
    }
  }
}
```

---

## 4. Verify the Server

### Local smoke test (manual)

The server speaks MCP over stdio — do **not** run it interactively in a terminal for daily use. Cursor launches it automatically.

To confirm Node can load the file:

```bash
node --check index.js
```

### In Cursor

1. Restart Cursor or reload MCP servers after saving config.
2. Open a chat and confirm `markir-db-inspector` appears under available MCP tools.
3. Try: *"Use inspect_wallet for NFC UID ABC123"*, *"Run audit_latest_transactions with limit 10"*, *"Run run_integrity_check"*, or *"Run get_system_status"*.

---

## 5. Error Handling

All Supabase failures are returned as structured JSON in the MCP text response with `isError: true`, for example:

```json
{
  "success": false,
  "error": "Supabase inspect_wallet failed: permission denied for table motorcycles"
}
```

This lets the AI diagnose RLS, missing tables, or bad credentials without crashing the server.

---

## 6. Project Structure

```
markir-mcp-server/
├── .env                 # Real secrets (gitignored)
├── .env.example         # Template — copy to .env and fill in
├── index.js             # MCP server entrypoint (stdio)
├── package.json
├── package-lock.json
└── README-MCP.md        # This file
```

---

## 7. Troubleshooting

| Symptom | Fix |
|---|---|
| MCP server shows red / disconnected | Check absolute path to `index.js` and Node 18+ |
| `Missing SUPABASE_URL` on start | Fill `.env` or pass `env` in Cursor MCP config |
| Tools return empty results with no error | Missing `SUPABASE_SERVICE_ROLE_KEY` — RLS is filtering everything out silently. Add it to `.env`. |
| `run_integrity_check` errors with "requires SUPABASE_SERVICE_ROLE_KEY" | Add the service role key — this RPC has `EXECUTE` revoked from every other role on purpose (see `scripts/verify_integrity.sql`) |
| `run_integrity_check` errors that the function doesn't exist | Run `scripts/verify_integrity.sql` against your Supabase project first — it installs the RPC |
| `permission denied` from Supabase | Confirm the service role key is set correctly, or that RLS policies allow the query for your current role |
| No tools listed | Restart Cursor; confirm server name is `markir-db-inspector` |

---

**Server identity:** `markir-db-inspector` v1.0.0  
**Transport:** `StdioServerTransport` (Cursor standard)
