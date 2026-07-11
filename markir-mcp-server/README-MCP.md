# MARKIR MCP Server — Cursor Integration Guide

Standalone **Model Context Protocol (MCP)** server that bridges Cursor AI with the MARKIR Supabase production database for autonomous inspection and validation.

## Tools Exposed

| Tool | Input | Action |
|---|---|---|
| `inspect_wallet` | `nfc_uid` (required) | Joins `motorcycles` + `profiles` → name, plat_nomor, saldo_ewallet |
| `audit_latest_transactions` | `limit` (optional, default 5) | Latest rows from `transactions` ordered by `timestamp` DESC |
| `verify_nfc_registry` | `nfc_uid` (required) | Checks `motorcycles` registry and returns vehicle details |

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

Edit `markir-mcp-server/.env` (never commit this file):

```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-supabase-anon-key
```

> **Security note:** `.env` is listed in the root `.gitignore`. Use the **anon key** only. For read-only inspection behind RLS, ensure Supabase policies allow the queries these tools run.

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
        "SUPABASE_ANON_KEY": "your-supabase-anon-key"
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
        "SUPABASE_ANON_KEY": "your-supabase-anon-key"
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
3. Try: *"Use inspect_wallet for NFC UID ABC123"* or *"Run audit_latest_transactions with limit 10"*.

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
├── .env                 # Placeholder secrets (gitignored)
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
| `permission denied` from Supabase | Add RLS policies for `authenticated` / anon reads, or use service role via env (not recommended in client-facing setups) |
| No tools listed | Restart Cursor; confirm server name is `markir-db-inspector` |

---

**Server identity:** `markir-db-inspector` v1.0.0  
**Transport:** `StdioServerTransport` (Cursor standard)
