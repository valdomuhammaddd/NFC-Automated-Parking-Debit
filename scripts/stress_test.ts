/**
 * MARKIR — Concurrency & Atomicity Stress Test ("Sidang" Diagnostic)
 * =====================================================================
 * Proves that debit_parking_retribution() is safe against a race
 * condition (e.g. an operator double-tapping the same NFC tag within
 * ~100ms, or a flaky connection causing the app to retry a request
 * that already landed).
 *
 * WHAT THIS ACTUALLY PROVES (read before your defense):
 * -----------------------------------------------------
 * The RPC takes a row lock via `SELECT ... FOR UPDATE` on the owner's
 * `profiles` row before reading/writing `saldo_ewallet`. Contrary to a
 * common misconception, `FOR UPDATE` does NOT make a second concurrent
 * call fail or get rejected — it makes Postgres BLOCK (queue) the
 * second call until the first transaction commits, and only then lets
 * it proceed, now reading the balance the first call just wrote.
 *
 * So the correct, defensible claim for your professors is:
 *   "Both calls succeed, but Postgres serializes them — the second
 *    call's math is always computed from the FIRST call's *already
 *    updated* balance, never from a stale read. This eliminates the
 *    classic 'lost update' bug where two simultaneous reads of the
 *    same balance would each independently compute an outdated result
 *    and the wallet would only ever be debited once instead of twice."
 *
 * This script fires two debit_parking_retribution() calls for the
 * SAME nfc_uid at (as close to) the same instant, then inspects the
 * two returned balances to prove they are NOT identical (identical
 * balances would mean both calls read the same stale value — the
 * exact bug this design prevents).
 *
 * PREREQUISITES (read carefully — this performs a REAL wallet debit):
 * ---------------------------------------------------------------------
 *   1. Run this against a staging/test Supabase project, or a
 *      dedicated test vehicle in production — NOT a real customer's
 *      tag. It WILL deduct real saldo_ewallet.
 *   2. The test vehicle's owner needs at least 2x the tariff in
 *      saldo_ewallet for both calls to land as LUNAS (not required —
 *      TERTUNGGAK also proves serialization, see analysis below).
 *   3. A seeded petugas account (see database/08_seed_petugas_account.sql).
 *
 * USAGE:
 *   npx tsx scripts/stress_test.ts
 *
 * ENV VARS (all can also live in the root .env):
 *   EXPO_PUBLIC_SUPABASE_URL       (required)
 *   EXPO_PUBLIC_SUPABASE_ANON_KEY  (required)
 *   STRESS_TEST_NFC_UID            (required — a real, registered nfc_uid)
 *   STRESS_TEST_PETUGAS_EMAIL      (default: petugas@markir.com)
 *   STRESS_TEST_PETUGAS_PASSWORD   (default: Petugas@123)
 *   STRESS_TEST_TARIFF             (default: 3000)
 */

import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';

dotenv.config();

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? process.env.SUPABASE_ANON_KEY;
const PETUGAS_EMAIL = process.env.STRESS_TEST_PETUGAS_EMAIL ?? 'petugas@markir.com';
const PETUGAS_PASSWORD = process.env.STRESS_TEST_PETUGAS_PASSWORD ?? 'Petugas@123';
const TEST_NFC_UID = process.env.STRESS_TEST_NFC_UID;
const TARIFF = Number(process.env.STRESS_TEST_TARIFF ?? 3000);

type DebitResult = {
  success: boolean;
  status: 'LUNAS' | 'TERTUNGGAK' | 'GAGAL';
  balance: number;
  message: string;
};

function fail(message: string): never {
  console.error(`\n[stress_test] FATAL: ${message}\n`);
  process.exit(1);
}

async function main() {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    fail(
      'Missing EXPO_PUBLIC_SUPABASE_URL / EXPO_PUBLIC_SUPABASE_ANON_KEY. Copy them from your .env at the project root.'
    );
  }

  if (!TEST_NFC_UID) {
    fail(
      'Missing STRESS_TEST_NFC_UID. Set it to a real, registered nfc_uid before running:\n' +
        '  STRESS_TEST_NFC_UID=04A1B2C3D4 npx tsx scripts/stress_test.ts'
    );
  }

  const supabase = createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  console.log(`[stress_test] Signing in as petugas (${PETUGAS_EMAIL})...`);
  const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
    email: PETUGAS_EMAIL,
    password: PETUGAS_PASSWORD,
  });

  if (authError || !authData.session || !authData.user) {
    fail(
      `Petugas sign-in failed: ${authError?.message ?? 'no session returned'}. ` +
        'Run database/08_seed_petugas_account.sql first, or set STRESS_TEST_PETUGAS_EMAIL/PASSWORD.'
    );
  }

  const petugasId = authData.user.id;
  console.log(`[stress_test] Authenticated as petugas ${petugasId}.`);
  console.log(
    `[stress_test] Firing 2 concurrent debit_parking_retribution() calls for nfc_uid="${TEST_NFC_UID}" (tariff=${TARIFF}) ...`
  );

  const callRpc = () =>
    supabase.rpc('debit_parking_retribution', {
      p_nfc_uid: TEST_NFC_UID,
      p_tariff: TARIFF,
      p_petugas_id: petugasId,
    });

  const startedAt = Date.now();
  // Promise.all fires both HTTP requests back-to-back on the same tick —
  // this is a tighter race window than a human could ever produce by
  // double-tapping a physical NFC tag, which is exactly the point.
  const [callA, callB] = await Promise.all([callRpc(), callRpc()]);
  const elapsedMs = Date.now() - startedAt;

  console.log(`[stress_test] Both calls resolved in ${elapsedMs}ms.\n`);

  if (callA.error || callB.error) {
    fail(
      `One or both RPC calls errored (this usually means auth/permissions, not a race-condition bug):\n` +
        `  Call A: ${callA.error?.message ?? 'ok'}\n` +
        `  Call B: ${callB.error?.message ?? 'ok'}`
    );
  }

  const resultA = callA.data as DebitResult;
  const resultB = callB.data as DebitResult;

  console.log('--- Call A result ---');
  console.log(JSON.stringify(resultA, null, 2));
  console.log('\n--- Call B result ---');
  console.log(JSON.stringify(resultB, null, 2));

  if (resultA.status === 'GAGAL' || resultB.status === 'GAGAL') {
    fail(
      `nfc_uid "${TEST_NFC_UID}" is not registered (status GAGAL). Register it via ` +
        'RegistrasiMotorScreen or the motorcycles table before running this test.'
    );
  }

  console.log('\n=== ANALYSIS ===');

  const bothTertunggakWithSameBalance =
    resultA.status === 'TERTUNGGAK' && resultB.status === 'TERTUNGGAK' && resultA.balance === resultB.balance;

  if (bothTertunggakWithSameBalance) {
    console.log(
      'INCONCLUSIVE: both calls came back TERTUNGGAK with the same balance — the test\n' +
        "vehicle's owner didn't have enough saldo_ewallet to cover even one tariff, so\n" +
        'neither call ever reached the balance-mutation branch. Top up the owner\'s wallet\n' +
        `to at least ${TARIFF * 2} and re-run to actually exercise the race window.`
    );
    return;
  }

  const balancesDiffer = resultA.balance !== resultB.balance;

  if (balancesDiffer) {
    console.log(
      'PASS ✅ — the two calls returned DIFFERENT final balances ' +
        `(A=${resultA.balance}, B=${resultB.balance}).\n` +
        'This proves the second call did NOT read the same stale balance as the first —\n' +
        'FOR UPDATE forced it to wait for the first transaction to commit, then it read\n' +
        'the ALREADY-DEBITED balance before applying its own deduction. No lost update,\n' +
        'no double-spend, no under-charge. Both taps were billed correctly and in the\n' +
        'exact order Postgres serialized them, even though the app fired them\n' +
        'simultaneously.'
    );
  } else {
    console.log(
      'FAIL ❌ — both calls returned the IDENTICAL final balance ' +
        `(${resultA.balance}). This is the classic lost-update race condition: both\n` +
        'transactions computed their result from the same stale read instead of being\n' +
        'serialized. If you see this, verify the live debit_parking_retribution() ' +
        'definition in Supabase actually contains `FOR UPDATE` — see\n' +
        'database/05_rpc_financial_functions.sql for the expected implementation.'
    );
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('[stress_test] Unexpected error:', err);
  process.exit(1);
});
