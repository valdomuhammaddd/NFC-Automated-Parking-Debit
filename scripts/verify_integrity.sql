-- =====================================================
-- MARKIR — Data Integrity Verification ("Sidang" Diagnostic)
-- =====================================================
-- Checks the three "Fatal Thesis Errors":
--   1. Any wallet with saldo_ewallet < 0.
--   2. Any nfc_uid bound to more than one owner (should be impossible
--      -- motorcycles.nfc_uid has a UNIQUE constraint -- this is a
--      defense-in-depth check in case that constraint is ever dropped).
--   3. Any transaction whose amount_charged is negative, or whose
--      initial/final balance math doesn't add up for its status.
--
-- IMPORTANT — "inconsistent" vs "incomplete" transactions (found while
-- running this live against a seeded project: 50/54 transactions had
-- initial_balance/final_balance = NULL, because they were bulk-seeded
-- directly into the table rather than produced by
-- debit_parking_retribution(), which is the only code path that ever
-- populates those two columns). A transaction with NULL balances is
-- NOT the same bug class as one with a wrong computed balance -- the
-- first is a data-completeness gap in seed/demo data (unknowable,
-- harmless), the second is a genuine ledger-math bug (fatal). This
-- function reports them as two separate buckets so a legitimately
-- healthy database with seeded demo data doesn't get flagged as
-- "unhealthy". Only `inconsistent_transactions` affects `is_healthy`;
-- `incomplete_transactions` is informational.
--
-- Two ways to use this file:
--
--   A) Ad-hoc / manual: uncomment and run the individual SELECT
--      statements in the "STANDALONE QUERIES" section directly in the
--      Supabase SQL Editor.
--
--   B) Programmatic: run this whole file once (idempotent — uses
--      CREATE OR REPLACE) to install public.run_integrity_check(), a
--      single RPC that returns one consolidated JSON report. This is
--      what markir-mcp-server's `run_integrity_check` tool calls.
--
-- SECURITY: this function is SECURITY DEFINER so it can see every
-- user's data (it must, to audit it) regardless of RLS. EXECUTE is
-- revoked from anon/authenticated below and granted ONLY to
-- service_role — the mobile app's public anon key can NEVER call
-- this, only a trusted backend/dev context with the service role key
-- (i.e. markir-mcp-server, or the SQL Editor itself) can.
-- =====================================================

-- ---------------------------------------------------------------
-- STANDALONE QUERIES — uncomment individually for ad-hoc inspection.
-- The RPC function below runs the exact same logic in one call.
-- ---------------------------------------------------------------

-- 1. Negative wallet balances (should NEVER happen; protect_wallet_balance
--    only guards WHO can write saldo_ewallet, not that it stays >= 0)
-- SELECT id, email, full_name, saldo_ewallet
-- FROM public.profiles
-- WHERE saldo_ewallet < 0;

-- 2a. nfc_uid rows bound to more than one distinct owner
-- SELECT nfc_uid, COUNT(DISTINCT user_id) AS distinct_owners, COUNT(*) AS row_count
-- FROM public.motorcycles
-- GROUP BY nfc_uid
-- HAVING COUNT(DISTINCT user_id) > 1 OR COUNT(*) > 1;

-- 2b. Confirm the UNIQUE constraint on nfc_uid still exists at all
-- SELECT tc.constraint_name, tc.constraint_type
-- FROM information_schema.table_constraints tc
-- JOIN information_schema.key_column_usage kcu
--   ON tc.constraint_name = kcu.constraint_name AND tc.table_schema = kcu.table_schema
-- WHERE tc.table_schema = 'public' AND tc.table_name = 'motorcycles'
--   AND kcu.column_name = 'nfc_uid' AND tc.constraint_type = 'UNIQUE';

-- 3a. Transactions with a NEGATIVE amount, or a computed balance mismatch
--     (real bugs -- only evaluated when both balances are actually present)
-- SELECT transaction_id, nfc_uid, status_bayar, amount_charged, initial_balance, final_balance
-- FROM public.transactions
-- WHERE amount_charged < 0
--    OR (status_bayar = 'LUNAS' AND initial_balance IS NOT NULL AND final_balance IS NOT NULL
--        AND round(initial_balance - amount_charged, 2) <> round(final_balance, 2))
--    OR (status_bayar = 'TERTUNGGAK' AND initial_balance IS NOT NULL AND final_balance IS NOT NULL
--        AND round(initial_balance, 2) <> round(final_balance, 2));

-- 3b. Transactions missing a balance snapshot entirely (informational —
--     typically seed/demo data inserted outside debit_parking_retribution())
-- SELECT transaction_id, nfc_uid, status_bayar, amount_charged
-- FROM public.transactions
-- WHERE initial_balance IS NULL OR final_balance IS NULL;

-- ---------------------------------------------------------------
-- RPC FUNCTION — consolidates all checks into one JSON report.
-- ---------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.run_integrity_check()
RETURNS jsonb AS $$
DECLARE
  v_negative_balances jsonb;
  v_duplicate_nfc jsonb;
  v_bad_transactions jsonb;
  v_incomplete_transactions jsonb;
  v_nfc_unique_constraint_exists boolean;
BEGIN
  -- Check 1: negative wallet balances
  SELECT COALESCE(jsonb_agg(jsonb_build_object(
           'id', id,
           'email', email,
           'full_name', full_name,
           'saldo_ewallet', saldo_ewallet
         )), '[]'::jsonb)
  INTO v_negative_balances
  FROM public.profiles
  WHERE saldo_ewallet < 0;

  -- Check 2: nfc_uid bound to more than one owner
  SELECT COALESCE(jsonb_agg(jsonb_build_object(
           'nfc_uid', nfc_uid,
           'distinct_owners', distinct_owners,
           'row_count', row_count
         )), '[]'::jsonb)
  INTO v_duplicate_nfc
  FROM (
    SELECT nfc_uid, COUNT(DISTINCT user_id) AS distinct_owners, COUNT(*) AS row_count
    FROM public.motorcycles
    GROUP BY nfc_uid
    HAVING COUNT(DISTINCT user_id) > 1 OR COUNT(*) > 1
  ) dup;

  SELECT EXISTS (
    SELECT 1
    FROM information_schema.table_constraints tc
    JOIN information_schema.key_column_usage kcu
      ON tc.constraint_name = kcu.constraint_name AND tc.table_schema = kcu.table_schema
    WHERE tc.table_schema = 'public' AND tc.table_name = 'motorcycles'
      AND kcu.column_name = 'nfc_uid' AND tc.constraint_type = 'UNIQUE'
  ) INTO v_nfc_unique_constraint_exists;

  -- Check 3a: NEGATIVE amounts, or a computed balance mismatch (real bugs).
  -- Only evaluated when both balances are actually present -- a NULL
  -- balance is a data-completeness gap (check 3b), not a math error.
  SELECT COALESCE(jsonb_agg(jsonb_build_object(
           'transaction_id', transaction_id,
           'nfc_uid', nfc_uid,
           'status_bayar', status_bayar,
           'amount_charged', amount_charged,
           'initial_balance', initial_balance,
           'final_balance', final_balance
         )), '[]'::jsonb)
  INTO v_bad_transactions
  FROM public.transactions
  WHERE amount_charged < 0
     OR (status_bayar = 'LUNAS' AND initial_balance IS NOT NULL AND final_balance IS NOT NULL
         AND round(initial_balance - amount_charged, 2) <> round(final_balance, 2))
     OR (status_bayar = 'TERTUNGGAK' AND initial_balance IS NOT NULL AND final_balance IS NOT NULL
         AND round(initial_balance, 2) <> round(final_balance, 2));

  -- Check 3b: transactions with NO balance snapshot at all (informational
  -- only -- typically seed/demo rows inserted outside
  -- debit_parking_retribution(), which is the only path that populates
  -- these columns). Does NOT affect is_healthy.
  SELECT COALESCE(jsonb_agg(jsonb_build_object(
           'transaction_id', transaction_id,
           'nfc_uid', nfc_uid,
           'status_bayar', status_bayar,
           'amount_charged', amount_charged
         )), '[]'::jsonb)
  INTO v_incomplete_transactions
  FROM public.transactions
  WHERE initial_balance IS NULL OR final_balance IS NULL;

  RETURN jsonb_build_object(
    'checked_at', NOW(),
    'negative_balances', v_negative_balances,
    'negative_balances_count', jsonb_array_length(v_negative_balances),
    'duplicate_nfc_owners', v_duplicate_nfc,
    'duplicate_nfc_owners_count', jsonb_array_length(v_duplicate_nfc),
    'nfc_uid_unique_constraint_present', v_nfc_unique_constraint_exists,
    'inconsistent_transactions', v_bad_transactions,
    'inconsistent_transactions_count', jsonb_array_length(v_bad_transactions),
    'incomplete_transactions_count', jsonb_array_length(v_incomplete_transactions),
    'incomplete_transactions_note', 'Transactions missing initial_balance/final_balance -- informational only, does not affect is_healthy. Typically seed/demo data inserted outside debit_parking_retribution().',
    'is_healthy', (
      jsonb_array_length(v_negative_balances) = 0
      AND jsonb_array_length(v_duplicate_nfc) = 0
      AND jsonb_array_length(v_bad_transactions) = 0
      AND v_nfc_unique_constraint_exists
    )
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE SET search_path = public;

REVOKE ALL ON FUNCTION public.run_integrity_check() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.run_integrity_check() TO service_role;

-- ---------------------------------------------------------------
-- Run it right now:
-- ---------------------------------------------------------------
-- SELECT public.run_integrity_check();
