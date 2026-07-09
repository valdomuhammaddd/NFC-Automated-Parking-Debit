-- =====================================================
-- MARKIR — Atomic Financial RPCs
-- =====================================================
-- These are the ONLY code paths allowed to mutate
-- profiles.saldo_ewallet (enforced by the trigger in
-- 04_rls_policies.sql). Both functions:
--   1. Lock the profile row (SELECT ... FOR UPDATE) to
--      serialize concurrent debits/top-ups per user and
--      prevent lost-update race conditions.
--   2. Set the markir.wallet_rpc_context GUC for the
--      duration of the transaction so the protective
--      trigger permits the balance write.
--   3. Run as SECURITY DEFINER so callers only need EXECUTE
--      grants, not table-level UPDATE/INSERT on profiles or
--      transactions.
-- =====================================================

-- =====================================================
-- 1. debit_parking_retribution
-- =====================================================
-- Contract (see src/services/parkingService.ts):
--   in:  p_nfc_uid text, p_tariff numeric, p_petugas_id uuid
--   out: jsonb { success, status: 'LUNAS' | 'TERTUNGGAK', balance, message? }
--
-- Business rules:
--   - Only an authenticated admin may call this, and only as themself
--     (p_petugas_id must equal auth.uid()) — the app always passes the
--     logged-in petugas's own id (PenagihanScreen.tsx).
--   - Active members (membership_status <> 'Free') are charged Rp 0
--     per the billing workflow (README "Apply Membership Logic: Rate=0").
--   - If balance is insufficient, the transaction is still logged as
--     TERTUNGGAK (unpaid) with amount_charged = tariff attempted and
--     the balance is left untouched — mirrors 03_seed_data.sql sample.
-- =====================================================
CREATE OR REPLACE FUNCTION public.debit_parking_retribution(
  p_nfc_uid TEXT,
  p_tariff NUMERIC,
  p_petugas_id UUID
)
RETURNS JSONB AS $$
DECLARE
  v_motorcycle RECORD;
  v_profile RECORD;
  v_effective_tariff NUMERIC;
  v_status TEXT;
  v_final_balance NUMERIC;
BEGIN
  IF auth.uid() IS DISTINCT FROM p_petugas_id THEN
    RAISE EXCEPTION 'p_petugas_id must match the authenticated caller';
  END IF;

  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Only admin/petugas accounts may process parking payments';
  END IF;

  IF p_tariff < 0 THEN
    RAISE EXCEPTION 'p_tariff must be >= 0';
  END IF;

  SELECT motorcycle_id, user_id, plat_nomor, is_active
    INTO v_motorcycle
    FROM public.motorcycles
    WHERE nfc_uid = TRIM(p_nfc_uid);

  IF v_motorcycle IS NULL THEN
    RETURN jsonb_build_object(
      'success', false,
      'status', 'TERTUNGGAK',
      'balance', 0,
      'message', 'Tag Belum Terdaftar'
    );
  END IF;

  IF NOT v_motorcycle.is_active THEN
    RETURN jsonb_build_object(
      'success', false,
      'status', 'TERTUNGGAK',
      'balance', 0,
      'message', 'Kendaraan tidak aktif / diblokir'
    );
  END IF;

  -- Row lock: serializes concurrent scans of the same tag/wallet.
  SELECT id, saldo_ewallet, membership_status
    INTO v_profile
    FROM public.profiles
    WHERE id = v_motorcycle.user_id
    FOR UPDATE;

  IF v_profile IS NULL THEN
    RETURN jsonb_build_object(
      'success', false,
      'status', 'TERTUNGGAK',
      'balance', 0,
      'message', 'Profil pemilik kendaraan tidak ditemukan'
    );
  END IF;

  v_effective_tariff := CASE
    WHEN v_profile.membership_status <> 'Free' THEN 0
    ELSE p_tariff
  END;

  IF v_profile.saldo_ewallet >= v_effective_tariff THEN
    v_status := 'LUNAS';
    v_final_balance := v_profile.saldo_ewallet - v_effective_tariff;

    PERFORM set_config('markir.wallet_rpc_context', 'true', true);

    UPDATE public.profiles
      SET saldo_ewallet = v_final_balance
      WHERE id = v_profile.id;
  ELSE
    v_status := 'TERTUNGGAK';
    v_final_balance := v_profile.saldo_ewallet;
  END IF;

  INSERT INTO public.transactions (
    nfc_uid, user_id, petugas_id, plat_nomor,
    amount_charged, status_bayar, initial_balance, final_balance, location
  ) VALUES (
    TRIM(p_nfc_uid), v_profile.id, p_petugas_id, v_motorcycle.plat_nomor,
    v_effective_tariff, v_status, v_profile.saldo_ewallet, v_final_balance, 'Gate MARKIR'
  );

  RETURN jsonb_build_object(
    'success', true,
    'status', v_status,
    'balance', v_final_balance,
    'message', CASE WHEN v_status = 'TERTUNGGAK' THEN 'Saldo tidak cukup' ELSE NULL END
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

REVOKE ALL ON FUNCTION public.debit_parking_retribution(TEXT, NUMERIC, UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.debit_parking_retribution(TEXT, NUMERIC, UUID) TO authenticated;

-- =====================================================
-- 2. process_topup
-- =====================================================
-- Replaces the client-side "newBalance = currentBalance + amount"
-- anti-pattern previously in src/services/walletService.ts. The
-- server is now the sole source of truth for the resulting balance;
-- the client only sends the delta (amount) and reads back the result.
--
-- Contract:
--   in:  p_user_id uuid, p_amount numeric
--   out: jsonb { success, previous_balance, new_balance, amount }
-- =====================================================
CREATE OR REPLACE FUNCTION public.process_topup(
  p_user_id UUID,
  p_amount NUMERIC
)
RETURNS JSONB AS $$
DECLARE
  v_profile RECORD;
  v_min_topup NUMERIC;
  v_new_balance NUMERIC;
BEGIN
  IF auth.uid() IS DISTINCT FROM p_user_id AND NOT public.is_admin() THEN
    RAISE EXCEPTION 'You may only top up your own wallet';
  END IF;

  IF p_amount IS NULL OR p_amount <= 0 THEN
    RAISE EXCEPTION 'Nominal top up tidak valid';
  END IF;

  SELECT value::NUMERIC INTO v_min_topup
    FROM public.app_config WHERE key = 'min_topup_amount';

  IF v_min_topup IS NOT NULL AND p_amount < v_min_topup THEN
    RAISE EXCEPTION 'Nominal top up di bawah minimum (Rp %)', v_min_topup;
  END IF;

  SELECT id, saldo_ewallet
    INTO v_profile
    FROM public.profiles
    WHERE id = p_user_id
    FOR UPDATE;

  IF v_profile IS NULL THEN
    RAISE EXCEPTION 'Profil pengguna tidak ditemukan';
  END IF;

  v_new_balance := v_profile.saldo_ewallet + p_amount;

  PERFORM set_config('markir.wallet_rpc_context', 'true', true);

  UPDATE public.profiles
    SET saldo_ewallet = v_new_balance
    WHERE id = p_user_id;

  RETURN jsonb_build_object(
    'success', true,
    'previous_balance', v_profile.saldo_ewallet,
    'new_balance', v_new_balance,
    'amount', p_amount
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

REVOKE ALL ON FUNCTION public.process_topup(UUID, NUMERIC) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.process_topup(UUID, NUMERIC) TO authenticated;
