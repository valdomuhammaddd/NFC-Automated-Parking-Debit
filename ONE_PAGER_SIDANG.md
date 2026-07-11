# MARKIR — Grand Master Pitch (One-Pager for Sidang)

*Three things to say, in this order, if you say nothing else. Each answers one question an examiner will almost certainly ask.*

---

## 1. "Why NFC, and not just a QR code or an RFID card?"

**The short answer:** because the security lives in physics, not in a database row.

- Every NFC chip MARKIR supports (NTAG213/215/216, ISO/IEC 14443 Type A, 13.56 MHz) has a **UID burned into silicon at the factory**. It is read-only hardware — the app can *read* it, but there is no command in the NFC standard that lets a phone *rewrite* another chip's factory UID. A QR code, by contrast, is just printed pixels: photograph it, print a copy, paste it on any vehicle, and you have a perfect forgery for free.
- Standard building-access RFID (125 kHz, EM4100-style) has **no authentication and no encryption at all** — it broadcasts a static ID to anything listening. 13.56 MHz NFC's superior range control (a few centimeters, requires deliberate physical tap) and richer protocol stack make casual cloning meaningfully harder, and it's the same technology tier used in EMV/e-money cards.
- Most importantly: **MARKIR never trusts the UID as an identity claim by itself.** The UID is just a lookup key into `motorcycles.nfc_uid`, which is server-side `UNIQUE`. The actual authorization decision — "does this UID map to a real registered vehicle, and does that vehicle's owner have funds" — happens entirely in PostgreSQL, not on the tag, not on the phone.

**One sentence to recite:** *"NFC gives us a UID that's physically read-only and impossible to clone with consumer tools, and we never trust that UID alone anyway — it's just a key the server looks up before making any financial decision."*

---

## 2. "How do you stop two simultaneous taps from double-spending or corrupting the balance?"

**The short answer:** `SELECT ... FOR UPDATE` inside the same transaction as the deduction.

Walk through what happens if two petugas devices tap the *same* vehicle's tag at the *exact same millisecond* (this is not hypothetical — `scripts/stress_test.ts` fires two concurrent `debit_parking_retribution()` calls on purpose to prove it):

1. Call A reaches `SELECT saldo_ewallet FROM profiles WHERE id = v_user_id FOR UPDATE` first. Postgres takes a **row-level write lock** on that one profile row.
2. Call B runs the identical `SELECT ... FOR UPDATE` a microsecond later. Postgres does not let it read the row — it **blocks and waits**, because the row is locked.
3. Call A finishes: deducts the tariff, writes the new balance, inserts the audit row, commits. The lock releases.
4. **Only now** does Call B's `SELECT ... FOR UPDATE` return — and it returns the *already-debited* balance, not the stale one it would have seen without the lock.
5. Call B deducts its own tariff from that already-updated number, commits its own audit row.

Without `FOR UPDATE`, both calls would read the same starting balance, both compute `balance - tariff` independently, and the second `UPDATE` would silently overwrite the first — a classic **lost update**: the vehicle owner is charged once instead of twice, and the debt vanishes. With `FOR UPDATE`, Postgres serializes the two transactions for you; the database, not application code, is the thing guaranteeing correctness.

**Live proof, run minutes before this document was written:** two concurrent calls against the same NFC UID returned balances of `96660` then `93660` — differing by exactly one tariff (Rp 3.000), in the exact order Postgres serialized them, even though the client fired them at the same instant.

**One sentence to recite:** *"`FOR UPDATE` makes the second transaction physically wait for the first to commit before it's even allowed to read the balance — so there's no window where two transactions can both see the same stale number, which is exactly how double-spending and lost updates happen in naive implementations."*

---

## 3. "How do you know a regular user could never make themselves an admin, or see someone else's balance?"

**The short answer:** three independent layers, and the two that matter are in the database, not the app.

| Layer | Enforcement | Can a clever attacker bypass it? |
| :--- | :--- | :--- |
| **Navigation (UX only)** | `RootNavigator` renders a different screen stack based on `role_id`. | Yes, trivially — this is just UI convenience, never treated as a security boundary. |
| **Signup path** | `handle_new_user()` **hardcodes** `role_id = 2` (USER) for every new signup, server-side, in a trigger. Client-supplied `raw_user_meta_data.role` is read by nothing. | No — the client never gets to choose its own role, at any point, even by tampering with the signup request payload. |
| **Post-signup mutation** | `protect_role_id()` trigger rejects any `UPDATE` to `role_id` unless the caller already has admin privileges. | No — even a user who somehow got write access to their own `profiles` row cannot promote themselves. |
| **Row Level Security** | Every table (`profiles`, `motorcycles`, `transactions`) has RLS policies keyed off `auth.uid()`. A normal user's policies only match `WHERE id = auth.uid()`. | No — RLS is enforced by Postgres itself on every query, including ones made directly against the Supabase REST API, completely outside the mobile app. |
| **RPC identity check** | `debit_parking_retribution` rejects the call unless `p_petugas_id = auth.uid()` **and** `is_admin()` is true for that session. | No — even a valid admin JWT can't process a payment "as" a different petugas; and a non-admin JWT can't call it at all. |

The key architectural point: **the only layer a client fully controls (navigation) is also the only layer that's optional.** Every layer that actually matters for security — role assignment, role escalation, data visibility, and financial authorization — is enforced inside PostgreSQL itself, where the mobile app has zero ability to intervene, even if it were compromised, rooted, or reverse-engineered.

**One sentence to recite:** *"Admin/User isolation isn't a UI feature — role assignment is hardcoded server-side at signup, role changes are blocked by a trigger, and every table's Row Level Security is enforced by Postgres regardless of which client is asking, so there's no code path — app or otherwise — that lets a user grant themselves admin."*

---

## Bonus: if asked "what's NOT production-ready yet"

Answer honestly and immediately — it reads as engineering maturity, not weakness:

- **Booking, Membership purchase, and automatic promo discounts are UI-only** — no backing table/RPC wires money to them yet. They're hidden behind `__DEV__` in production builds specifically so the app never *claims* a feature works when it doesn't (see `README.md` → "Status Implementasi Fitur").
- **Formal performance benchmarks** (p95 latency, cold start time) haven't been measured on physical hardware yet — the README documents *target* numbers, not invented ones.
- **`run_integrity_check`/`get_system_status` MCP diagnostics require a Supabase `service_role` key** to be configured locally — without it they fail loudly (by design) rather than silently returning misleading empty results.

This kind of transparency is itself part of the "Zero-Trust" philosophy the whole system is built on: don't claim something is true (a feature works, a database is healthy, a benchmark was met) unless it was actually verified.
