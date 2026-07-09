-- =====================================================
-- MARKIR — Atomic Financial RPCs
-- =====================================================
-- Run AFTER 06_schema_alignment.sql and 04_rls_policies.sql.
--
-- debit_parking_retribution() already exists in production and is
-- REPLACED here (CREATE OR REPLACE, same signature/return type —
-- `json`, not `jsonb` — so this does NOT require DROP FUNCTION).
-- The original logic (row-lock via FOR UPDATE, LUNAS/TERTUNGGAK
-- branching, audit insert) is preserved as-is; this revision only:
--   1. Adds an authorization check — the original had NONE, meaning
--      any authenticated client could call it with an arbitrary
--      p_petugas_id. Now the caller must be logged in as an admin AND
--      pass their own uid as p_petugas_id (matches how
--      PenagihanScreen.tsx already calls it: petugasId: user.id).
--   2. Always includes `balance` in the response (was missing entirely
--      in the "tag not registered" branch, which broke the client's
--      isParkingPaymentResult() validation — see parkingService.ts).
--   3. Records plat_nomor/location on the transaction row now that
--      06_schema_alignment.sql has added those columns.
--   4. Uses the wallet_rpc_context GUC so the balance write passes the
--      protect_wallet_balance() trigger from 04_rls_policies.sql.
-- The 'GAGAL' status value is preserved for backward compatibility —
-- src/services/parkingService.ts has been updated to recognize it.
-- =====================================================
CREATE OR REPLACE FUNCTION public.debit_parking_retribution(
  p_nfc_uid TEXT,
  p_tariff NUMERIC,
  p_petugas_id UUID
)
RETURNS json AS $$
DECLARE
    v_user_id UUID;
    v_plat_nomor TEXT;
    v_initial_balance NUMERIC;
    v_final_balance NUMERIC;
    v_status_bayar TEXT;
    v_message TEXT;
    v_success BOOLEAN;
BEGIN
    IF auth.uid() IS DISTINCT FROM p_petugas_id THEN
        RAISE EXCEPTION 'p_petugas_id must match the authenticated caller';
    END IF;

    IF NOT public.is_admin() THEN
        RAISE EXCEPTION 'Only admin/petugas accounts may process parking payments';
    END IF;

    -- 1. Cari data sepeda motor berdasarkan nfc_uid
    SELECT user_id, plat_nomor INTO v_user_id, v_plat_nomor
    FROM public.motorcycles
    WHERE nfc_uid = p_nfc_uid;

    IF NOT FOUND THEN
        RETURN json_build_object(
            'success', false,
            'status', 'GAGAL',
            'balance', 0,
            'message', 'Tag NFC Belum Terdaftar'
        );
    END IF;

    -- 2. Kunci baris profil untuk mengamankan saldo (Atomic Transaction)
    SELECT saldo_ewallet INTO v_initial_balance
    FROM public.profiles
    WHERE id = v_user_id
    FOR UPDATE;

    -- 3. Percabangan Logika Saldo
    IF v_initial_balance >= p_tariff THEN
        v_final_balance := v_initial_balance - p_tariff;
        v_status_bayar := 'LUNAS';
        v_success := true;
        v_message := 'Pembayaran Berhasil';

        PERFORM set_config('markir.wallet_rpc_context', 'true', true);

        -- Update Saldo Pengguna
        UPDATE public.profiles
        SET saldo_ewallet = v_final_balance,
            updated_at = NOW()
        WHERE id = v_user_id;
    ELSE
        v_final_balance := v_initial_balance;
        v_status_bayar := 'TERTUNGGAK';
        v_success := true; -- Tetap bernilai true karena transaksi berhasil dicatat sistem keuangan sebagai utang
        v_message := 'Saldo Tidak Cukup, Status Tertunggak';
    END IF;

    -- 4. Catat riwayat ke Audit Trail (Transactions)
    INSERT INTO public.transactions (
        user_id,
        petugas_id,
        nfc_uid,
        plat_nomor,
        amount_charged,
        status_bayar,
        initial_balance,
        final_balance,
        location,
        timestamp
    ) VALUES (
        v_user_id,
        p_petugas_id,
        p_nfc_uid,
        v_plat_nomor,
        p_tariff,
        v_status_bayar,
        v_initial_balance,
        v_final_balance,
        'Gate MARKIR',
        NOW()
    );

    -- 5. Kembalikan Response terstruktur ke Client App (React Native)
    RETURN json_build_object(
        'success', v_success,
        'status', v_status_bayar,
        'balance', v_final_balance,
        'message', v_message
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

REVOKE ALL ON FUNCTION public.debit_parking_retribution(TEXT, NUMERIC, UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.debit_parking_retribution(TEXT, NUMERIC, UUID) TO authenticated;

-- =====================================================
-- process_topup — brand new RPC, no existing production equivalent.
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
    SET saldo_ewallet = v_new_balance,
        updated_at = NOW()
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
