-- =====================================================
-- MARKIR — Row Level Security Policies
-- =====================================================
-- Reconstructed from actual query patterns in src/services/*.
-- RLS was enabled (supabase_schema.sql) but shipped with ZERO
-- policies, which means deny-all for anon/authenticated roles
-- under PostgREST. This file is the source-of-truth migration —
-- run it in the Supabase SQL Editor and keep it in sync with
-- whatever is live.
--
-- Design principles:
--   1. Users can only read/write their OWN rows.
--   2. Admins (profiles.role = 'admin') get elevated read/write
--      access needed for petugas workflows (billing, registration).
--   3. Wallet balance (profiles.saldo_ewallet) is NEVER writable
--      directly by clients — only via SECURITY DEFINER RPCs
--      (see 05_rpc_financial_functions.sql). Enforced by trigger,
--      not just policy, because column-level RLS doesn't exist in
--      Postgres — UPDATE policies are row-level only.
-- =====================================================

-- ---------------------------------------------------------------
-- Helper: is_admin() — avoids recursive RLS lookups on profiles
-- ---------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE SET search_path = public;

-- =====================================================
-- PROFILES
-- =====================================================
DROP POLICY IF EXISTS profiles_select_own ON public.profiles;
DROP POLICY IF EXISTS profiles_select_admin ON public.profiles;
DROP POLICY IF EXISTS profiles_update_own ON public.profiles;
DROP POLICY IF EXISTS profiles_update_admin ON public.profiles;

-- A user can read their own profile row.
CREATE POLICY profiles_select_own ON public.profiles
  FOR SELECT
  USING (id = auth.uid());

-- Admins can read every profile — required by:
--   motorcycleService.findProfileByName() during vehicle registration,
--   PenagihanScreen owner lookups.
CREATE POLICY profiles_select_admin ON public.profiles
  FOR SELECT
  USING (public.is_admin());

-- A user can update their own non-financial fields (name, phone).
-- saldo_ewallet mutation is blocked at the trigger level below,
-- so this policy intentionally does NOT need to special-case it.
CREATE POLICY profiles_update_own ON public.profiles
  FOR UPDATE
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

-- Admins may update any profile (e.g. deactivating an account).
CREATE POLICY profiles_update_admin ON public.profiles
  FOR UPDATE
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- No INSERT/DELETE policy: profile rows are created exclusively by
-- the handle_new_user() trigger (SECURITY DEFINER, bypasses RLS)
-- and are never deleted from the client.

-- ---------------------------------------------------------------
-- Trigger guard: block direct writes to saldo_ewallet.
-- RPCs (process_topup, debit_parking_retribution) set a session
-- GUC flag before touching the balance; this trigger allows the
-- change ONLY when that flag is set, closing the "user can top up
-- their own wallet via a raw PATCH request" fraud vector.
-- ---------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.protect_wallet_balance()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.saldo_ewallet IS DISTINCT FROM OLD.saldo_ewallet
     AND coalesce(current_setting('markir.wallet_rpc_context', true), 'false') <> 'true' THEN
    RAISE EXCEPTION 'saldo_ewallet can only be modified via an authorized MARKIR RPC (process_topup / debit_parking_retribution)';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

DROP TRIGGER IF EXISTS trg_protect_wallet_balance ON public.profiles;
CREATE TRIGGER trg_protect_wallet_balance
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.protect_wallet_balance();

-- =====================================================
-- MOTORCYCLES
-- =====================================================
DROP POLICY IF EXISTS motorcycles_select_own ON public.motorcycles;
DROP POLICY IF EXISTS motorcycles_select_admin ON public.motorcycles;
DROP POLICY IF EXISTS motorcycles_insert_admin ON public.motorcycles;
DROP POLICY IF EXISTS motorcycles_update_admin ON public.motorcycles;

-- A user can see their own registered vehicles (KendaraanSayaScreen, VehiclesScreen).
CREATE POLICY motorcycles_select_own ON public.motorcycles
  FOR SELECT
  USING (user_id = auth.uid());

-- Admins/petugas need to read ANY vehicle to:
--   - verify duplicate nfc_uid / plat_nomor during registration,
--   - resolve owner + balance at the NFC billing terminal.
CREATE POLICY motorcycles_select_admin ON public.motorcycles
  FOR SELECT
  USING (public.is_admin());

-- Only admins register vehicles (RegistrasiMotorScreen / WriteNFCScreen).
CREATE POLICY motorcycles_insert_admin ON public.motorcycles
  FOR INSERT
  WITH CHECK (public.is_admin());

CREATE POLICY motorcycles_update_admin ON public.motorcycles
  FOR UPDATE
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- =====================================================
-- TRANSACTIONS
-- =====================================================
DROP POLICY IF EXISTS transactions_select_own ON public.transactions;
DROP POLICY IF EXISTS transactions_select_admin ON public.transactions;

-- A user can read their own transaction history (HistoryScreen).
CREATE POLICY transactions_select_own ON public.transactions
  FOR SELECT
  USING (user_id = auth.uid());

-- Admins/petugas can read all transactions (AdminHomeScreen dashboard,
-- fetchPetugasTodayTransactions filters by petugas_id but still needs
-- broad SELECT to compute daily totals).
CREATE POLICY transactions_select_admin ON public.transactions
  FOR SELECT
  USING (public.is_admin());

-- No client-side INSERT/UPDATE/DELETE policy: every transaction row is
-- written exclusively by the debit_parking_retribution() RPC
-- (SECURITY DEFINER, bypasses RLS). This guarantees the ledger can
-- never be forged or edited from the app.

-- =====================================================
-- PROMOTIONS
-- =====================================================
DROP POLICY IF EXISTS promotions_select_all ON public.promotions;
DROP POLICY IF EXISTS promotions_write_admin ON public.promotions;

-- Any authenticated user can browse active/inactive promos
-- (PromotionScreen shows current promos; admin ManagePromotionsScreen
-- shows all including inactive ones for management).
CREATE POLICY promotions_select_all ON public.promotions
  FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY promotions_write_admin ON public.promotions
  FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- =====================================================
-- APP_CONFIG
-- =====================================================
DROP POLICY IF EXISTS app_config_select_all ON public.app_config;
DROP POLICY IF EXISTS app_config_write_admin ON public.app_config;

-- Must be readable by anon too: useAppConfigQuery() runs BEFORE login
-- to decide whether to show the MaintenanceScreen gate.
CREATE POLICY app_config_select_all ON public.app_config
  FOR SELECT
  USING (true);

CREATE POLICY app_config_write_admin ON public.app_config
  FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());
